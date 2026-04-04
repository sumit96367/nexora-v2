"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { generateWithAI } from "@/lib/ai";
import { revalidatePath } from "next/cache";

// ── Generate career roadmap ──────────────────────────────────────────────────
export async function generateCareerRoadmap({ currentRole, targetRole, timelineMonths }) {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return { error: "Unauthorized" };

  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return { error: "User not found" };

  const prompt = `You are a senior career development coach and skills expert.

Create a detailed, actionable career transition roadmap for:
- Current Role: ${currentRole}
- Target Role: ${targetRole}
- Timeline: ${timelineMonths} months
- User's existing skills: ${user.skills?.join(", ") || "Not specified"}

Return ONLY a JSON object (no markdown) with this exact structure:
{
  "skillGaps": [
    {
      "skill": "string",
      "priority": "Critical" | "Important" | "Nice-to-have",
      "currentLevel": "None" | "Beginner" | "Intermediate",
      "targetLevel": "Intermediate" | "Advanced" | "Expert",
      "estimatedWeeks": number,
      "whyNeeded": "string (1 sentence)",
      "freeResources": [{ "title": "string", "url": "string" }]
    }
  ],
  "roadmapPhases": [
    {
      "phase": number,
      "title": "string",
      "durationWeeks": number,
      "skills": ["string"],
      "milestone": "string",
      "weeklyHours": number
    }
  ],
  "radarData": {
    "labels": ["string"],
    "currentScores": [number],
    "targetScores": [number]
  },
  "successPrediction": "string",
  "weeklyFocusNow": ["string", "string", "string"]
}`;

  try {
    const res = await generateWithAI(prompt);
    const text = res.result.response.text().replace(/```(?:json)?\n?/g, "").trim();
    const roadmap = JSON.parse(text);

    await db.careerRoadmap.upsert({
      where: { userId: user.id },
      update: {
        currentRole,
        targetRole,
        timelineMonths,
        skillGaps: roadmap.skillGaps || [],
        roadmapSteps: roadmap.roadmapPhases || [],
        radarData: roadmap.radarData || null,
        weeklyFocusNow: roadmap.weeklyFocusNow || [],
        successPrediction: roadmap.successPrediction || null,
        overallProgress: 0,
        completedSkills: [],
        lastUpdated: new Date(),
      },
      create: {
        userId: user.id,
        currentRole,
        targetRole,
        timelineMonths,
        skillGaps: roadmap.skillGaps || [],
        roadmapSteps: roadmap.roadmapPhases || [],
        radarData: roadmap.radarData || null,
        weeklyFocusNow: roadmap.weeklyFocusNow || [],
        successPrediction: roadmap.successPrediction || null,
        overallProgress: 0,
        completedSkills: [],
      },
    });

    revalidatePath("/career-roadmap");
    return { success: true, roadmap };
  } catch (err) {
    console.error("[generateCareerRoadmap] Error:", err.message);
    return { error: "Failed to generate career roadmap. Please try again." };
  }
}

// ── Get existing roadmap ─────────────────────────────────────────────────────
export async function getCareerRoadmap() {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return null;
  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return null;

  return db.careerRoadmap.findUnique({ where: { userId: user.id } });
}

// ── Toggle skill completion ──────────────────────────────────────────────────
export async function toggleSkillCompletion(skill) {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return { error: "Unauthorized" };
  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return { error: "User not found" };

  const roadmap = await db.careerRoadmap.findUnique({ where: { userId: user.id } });
  if (!roadmap) return { error: "No roadmap found" };

  const alreadyDone = roadmap.completedSkills.includes(skill);
  const completedSkills = alreadyDone
    ? roadmap.completedSkills.filter((s) => s !== skill)
    : [...roadmap.completedSkills, skill];

  const totalSkills = (roadmap.skillGaps || []).length;
  const overallProgress = totalSkills > 0 ? (completedSkills.length / totalSkills) * 100 : 0;

  await db.careerRoadmap.update({
    where: { userId: user.id },
    data: { completedSkills, overallProgress },
  });

  revalidatePath("/career-roadmap");
  return { success: true, completedSkills, overallProgress };
}
