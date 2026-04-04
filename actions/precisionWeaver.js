"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { generateWithAI } from "@/lib/ai";
import { revalidatePath } from "next/cache";

// ── Helper: compute naive ATS score ─────────────────────────────────────────
function computeATSScore(resumeText, keywords) {
  if (!keywords || keywords.length === 0) return 0;
  const lower = resumeText.toLowerCase();
  const matched = keywords.filter((kw) =>
    lower.includes(kw.toLowerCase())
  );
  return Math.round((matched.length / keywords.length) * 100);
}

// ── Main weave action ────────────────────────────────────────────────────────
export async function weaveResume({ jobDescription, resume }) {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return { error: "Unauthorized" };

  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return { error: "User not found" };

  if (!jobDescription?.trim() || !resume?.trim()) {
    return { error: "Both job description and resume are required." };
  }

  try {
    // 1. Extract keywords + metadata from JD
    const jdPrompt = `You are an expert ATS analyst. Analyze this job description and extract:
1. Top 20 must-have keywords (hard skills, tools, technologies)
2. Top 10 soft skill keywords
3. The tone of the role (technical/managerial/creative)
4. Seniority level (Junior/Mid/Senior/Lead/Executive)
5. The exact job title and company name if present

Return ONLY a JSON object (no markdown, no explanation) with keys:
hardKeywords, softKeywords, tone, seniority, jobTitle, companyName

Job Description:
${jobDescription}`;

    const jdRes = await generateWithAI(jdPrompt);
    const jdText = jdRes.result.response.text().replace(/```(?:json)?\n?/g, "").trim();
    let jdAnalysis = {};
    try { jdAnalysis = JSON.parse(jdText); } catch { jdAnalysis = { hardKeywords: [], softKeywords: [], tone: "professional", seniority: "Mid", jobTitle: "Position", companyName: "Company" }; }

    const allKeywords = [...(jdAnalysis.hardKeywords || []), ...(jdAnalysis.softKeywords || [])];

    // 2. Score original resume
    const beforeScore = computeATSScore(resume, allKeywords);

    // 3. Rewrite resume with AI
    const rewritePrompt = `You are an expert resume writer and ATS optimization specialist.

TASK: Rewrite the work experience bullet points in this resume to maximally align with the provided job description.

RULES:
- Keep all facts, companies, dates, and achievements 100% accurate
- Do NOT invent achievements or numbers that are not present
- DO inject exact keywords from the JD naturally into bullet points
- Match the tone: ${jdAnalysis.tone || "professional"}
- Prioritize these keywords: ${(jdAnalysis.hardKeywords || []).slice(0, 15).join(", ")}
- Keep the same resume structure (only rewrite bullet content)
- Output the FULL revised resume in the same format as input

JOB DESCRIPTION:
${jobDescription}

CURRENT RESUME:
${resume}

OUTPUT: Return ONLY the rewritten resume, no explanations or markdown.`;

    const rewriteRes = await generateWithAI(rewritePrompt);
    const refinedResume = rewriteRes.result.response.text().replace(/```(?:json|markdown)?\n?/g, "").trim();

    // 4. Score refined resume
    const afterScore = computeATSScore(refinedResume, allKeywords);

    // 5. Compute matched / missing keywords
    const refinedLower = refinedResume.toLowerCase();
    const matchedKeywords = allKeywords.filter((kw) => refinedLower.includes(kw.toLowerCase()));
    const missingKeywords = allKeywords.filter((kw) => !refinedLower.includes(kw.toLowerCase()));

    // 6. Generate change explanations
    const changesPrompt = `Compare these two resumes and list the 5 most important changes made. For each change, explain briefly WHY the change was made (to match the JD).

Return ONLY a JSON array of objects with keys: original, rewritten, reason
Original resume: ${resume.substring(0, 2000)}
New resume: ${refinedResume.substring(0, 2000)}`;

    let changes = [];
    try {
      const changesRes = await generateWithAI(changesPrompt);
      const changesText = changesRes.result.response.text().replace(/```(?:json)?\n?/g, "").trim();
      changes = JSON.parse(changesText);
    } catch { changes = []; }

    // 7. Save to DB
    const saved = await db.precisionWeave.create({
      data: {
        userId: user.id,
        jobTitle: jdAnalysis.jobTitle || "Position",
        companyName: jdAnalysis.companyName || "Company",
        jobDescription,
        originalResume: resume,
        refinedResume,
        atsScoreBefore: beforeScore,
        atsScoreAfter: afterScore,
        matchedKeywords,
        missingKeywords,
      },
    });

    revalidatePath("/precision-weaver");

    return {
      id: saved.id,
      refinedResume,
      atsScoreBefore: beforeScore,
      atsScoreAfter: afterScore,
      matchedKeywords,
      missingKeywords,
      changes,
      jobTitle: jdAnalysis.jobTitle,
      companyName: jdAnalysis.companyName,
    };
  } catch (err) {
    console.error("[weaveResume] Error:", err.message);
    return { error: "Failed to analyze and rewrite your resume. Please try again." };
  }
}

// ── Get past weaves ──────────────────────────────────────────────────────────
export async function getPrecisionWeaves() {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return [];
  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return [];

  return db.precisionWeave.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 10,
    select: {
      id: true, jobTitle: true, companyName: true,
      atsScoreBefore: true, atsScoreAfter: true, createdAt: true,
    },
  });
}
