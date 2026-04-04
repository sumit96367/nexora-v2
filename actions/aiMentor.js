"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { generateWithAI } from "@/lib/ai";
import { revalidatePath } from "next/cache";

// ── Get all AI mentor sessions for the current user ───────────────────────
export async function getAiMentorSessions() {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return [];
  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return [];

  return db.aiMentorSession.findMany({
    where: { userId: user.id, isArchived: false },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      title: true,
      category: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}

// ── Get a single session with messages ──────────────────────────────────────
export async function getAiMentorSession(sessionId) {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return null;
  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return null;

  const session = await db.aiMentorSession.findUnique({
    where: { id: sessionId },
  });
  if (!session || session.userId !== user.id) return null;
  return session;
}

// ── Create a new session ─────────────────────────────────────────────────────
export async function createAiMentorSession(firstMessage) {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return { error: "Unauthorized" };
  const user = await db.user.findUnique({
    where: { clerkUserId },
    include: { careerRoadmap: true, resume: true },
  });
  if (!user) return { error: "User not found" };

  // Build context-aware system prompt
  const systemPrompt = buildSystemPrompt(user);

  // Generate AI response to the first message
  const prompt = `${systemPrompt}

User's first message: "${firstMessage}"

Respond naturally as the mentor. Be specific to their situation. Keep response to 3-5 sentences unless more detail is clearly needed. Do NOT use markdown headers — just conversational paragraphs.`;

  let aiResponse = "Welcome! I'm your Nexora AI Career Mentor. I'm here to give you specific, honest guidance tailored to your situation. What's on your mind today?";
  let category = "General";

  try {
    const res = await generateWithAI(prompt);
    aiResponse = res.result.response.text().trim();

    // Auto-detect category
    const cats = ["Career Switch", "Salary", "Interview", "Skills", "Resume", "Networking", "General"];
    const lower = firstMessage.toLowerCase();
    category = cats.find((c) =>
      lower.includes(c.toLowerCase().split(" ")[0])
    ) || "General";
  } catch (err) {
    console.error("[createAiMentorSession] AI error:", err.message);
  }

  // Auto-generate title from first message
  let title = firstMessage.slice(0, 60);
  if (firstMessage.length > 60) title += "…";

  const messages = [
    { role: "user", content: firstMessage, timestamp: new Date().toISOString() },
    { role: "mentor", content: aiResponse, timestamp: new Date().toISOString() },
  ];

  const session = await db.aiMentorSession.create({
    data: {
      userId: user.id,
      title,
      messages,
      category,
    },
  });

  revalidatePath("/ai-mentor");
  return { success: true, session: { ...session, messages } };
}

// ── Send a message in an existing session ────────────────────────────────────
export async function sendAiMentorMessage(sessionId, userMessage) {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return { error: "Unauthorized" };
  const user = await db.user.findUnique({
    where: { clerkUserId },
    include: { careerRoadmap: true, resume: true },
  });
  if (!user) return { error: "User not found" };

  const session = await db.aiMentorSession.findUnique({ where: { id: sessionId } });
  if (!session || session.userId !== user.id) return { error: "Session not found" };

  const existingMessages = (session.messages || []);

  // Build system prompt with context
  const systemPrompt = buildSystemPrompt(user, session.context);

  // Build conversation history for the AI
  const historyText = existingMessages
    .slice(-6) // last 3 exchanges
    .map((m) => `${m.role === "user" ? "User" : "Mentor"}: ${m.content}`)
    .join("\n");

  const prompt = `${systemPrompt}

Recent conversation:
${historyText}

User: ${userMessage}

Mentor:`;

  let aiResponse = "I understand. Let me think about this for you…";

  try {
    const res = await generateWithAI(prompt);
    aiResponse = res.result.response.text().trim();
  } catch (err) {
    console.error("[sendAiMentorMessage] AI error:", err.message);
  }

  const now = new Date().toISOString();
  const updatedMessages = [
    ...existingMessages,
    { role: "user", content: userMessage, timestamp: now },
    { role: "mentor", content: aiResponse, timestamp: now },
  ];

  // Every 5 exchanges, update context summary
  let contextUpdate = {};
  if (updatedMessages.length % 10 === 0) {
    try {
      const summarizePrompt = `Summarize the key career facts, goals, and concerns discussed in 3-5 bullet points. This will be used as context in future sessions.
Messages: ${JSON.stringify(updatedMessages.slice(-10))}`;
      const sumRes = await generateWithAI(summarizePrompt);
      contextUpdate = { context: sumRes.result.response.text().trim() };
    } catch (_) {}
  }

  const updated = await db.aiMentorSession.update({
    where: { id: sessionId },
    data: {
      messages: updatedMessages,
      ...contextUpdate,
    },
  });

  revalidatePath("/ai-mentor");
  return {
    success: true,
    aiResponse,
    messages: updated.messages,
  };
}

// ── Archive a session ────────────────────────────────────────────────────────
export async function archiveAiMentorSession(sessionId) {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return { error: "Unauthorized" };
  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return { error: "User not found" };

  const session = await db.aiMentorSession.findUnique({ where: { id: sessionId } });
  if (!session || session.userId !== user.id) return { error: "Session not found" };

  await db.aiMentorSession.update({
    where: { id: sessionId },
    data: { isArchived: true },
  });

  revalidatePath("/ai-mentor");
  return { success: true };
}

// ── Helper: build persona system prompt ──────────────────────────────────────
function buildSystemPrompt(user, priorContext = null) {
  return `You are Nexora's AI Career Mentor — a knowledgeable, warm, and direct career coach.

About this user:
- Name: ${user.name || "there"}
- Industry: ${user.industry || "Not specified"}
- Experience: ${user.experience ? `${user.experience} years` : "Not specified"}
- Current skills: ${user.skills?.join(", ") || "Not specified"}
- Career goal: ${user.careerRoadmap?.targetRole || "Not set"}
- Resume ATS score: ${user.resume?.atsScore ? `${user.resume.atsScore}%` : "Not assessed"}
${priorContext ? `\nPrevious session context:\n${priorContext}` : ""}

TONE: Honest, encouraging, specific. Never generic.
STYLE: Concise (3-5 sentences) unless explicitly asked for more detail.
IMPORTANT: Give advice SPECIFIC to this user's actual profile. Reference their skills, industry, and goals when relevant.`;
}
