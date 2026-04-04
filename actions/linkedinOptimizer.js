"use server";

import { auth } from "@clerk/nextjs/server";
import { generateWithAI } from "@/lib/ai";

export async function optimizeLinkedIn({ headline, about, experience, targetRole }) {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return { error: "Unauthorized" };

  if (!targetRole?.trim()) {
    return { error: "Target role is required." };
  }

  const prompt = `You are a LinkedIn optimization expert and recruiter with 10 years of experience hiring for ${targetRole} roles.

Optimize each section of this LinkedIn profile to:
1. Maximize recruiter search visibility for "${targetRole}"
2. Lead with the most impressive achievements first
3. Use LinkedIn's algorithm-friendly keyword placement
4. Write in first person, active voice, professional but human
5. Respect character limits: headline=220 chars, about=2600 chars

Current Profile:
HEADLINE: ${headline || "Not provided"}
ABOUT: ${about || "Not provided"}
EXPERIENCE: ${experience || "Not provided"}
TARGET ROLE: ${targetRole}

Return ONLY a JSON object (no markdown, no explanation) with this structure:
{
  "headline": {
    "original": "string",
    "optimized": "string",
    "score": number (0-20),
    "improvements": ["string"]
  },
  "about": {
    "original": "string",
    "optimized": "string",
    "score": number (0-20),
    "improvements": ["string"]
  },
  "experience": {
    "original": "string",
    "optimized": "string",
    "score": number (0-20),
    "improvements": ["string"]
  },
  "overallScore": number (0-100),
  "scoreBreakdown": {
    "headlinePower": number (0-20),
    "summaryClarity": number (0-20),
    "keywordDensity": number (0-20),
    "achievementFocus": number (0-20),
    "callToAction": number (0-20)
  },
  "missingKeywords": ["string"],
  "quickWins": ["string"],
  "recruiterTips": [
    { "title": "string", "tip": "string", "example": "string" }
  ]
}`;

  try {
    const res = await generateWithAI(prompt);
    const text = res.result.response.text().replace(/```(?:json)?\n?/g, "").trim();
    const result = JSON.parse(text);
    return { success: true, result };
  } catch (err) {
    console.error("[optimizeLinkedIn] Error:", err.message);
    return { error: "Failed to optimize LinkedIn profile. Please try again." };
  }
}
