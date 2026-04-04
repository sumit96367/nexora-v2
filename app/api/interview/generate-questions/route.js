import { NextResponse } from "next/server";
import { askOpenRouter } from "@/lib/interviewiq/openrouter";
import { db } from "@/lib/prisma";
import { requireDbUser } from "@/lib/interviewiq/auth";
import { spendCredits } from "@/actions/credits";

const CREDIT_COSTS = { MOCK_INTERVIEW: 5 };
export async function POST(req) {
  try {
    const user = await requireDbUser();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    let { role, experience, mode, resumeText, projects, skills } = await req.json();

    role = role?.trim();
    experience = experience?.trim();
    mode = mode?.trim();

    if (!role || !experience || !mode) {
      return NextResponse.json(
        { message: "Role, Experience and Mode are required." },
        { status: 400 }
      );
    }

    const creditResult = await spendCredits("mock_interview", CREDIT_COSTS.MOCK_INTERVIEW);
    if (!creditResult.success) {
      return NextResponse.json(
        { message: creditResult.error || "Not enough credits." },
        { status: 400 }
      );
    }

    const projectText = Array.isArray(projects) && projects.length ? projects.join(", ") : "None";
    const skillsText = Array.isArray(skills) && skills.length ? skills.join(", ") : "None";
    const safeResume = resumeText?.trim() || "None";

    const userPrompt = `
Role:${role}
Experience:${experience}
InterviewMode:${mode}
Projects:${projectText}
Skills:${skillsText}
Resume:${safeResume}
`;

    const messages = [
      {
        role: "system",
        content: `
You are a real human interviewer conducting a professional interview.

Speak in simple, natural English as if you are directly talking to the candidate.

Generate exactly 5 interview questions.

Strict Rules:
- Each question must contain between 15 and 25 words.
- Each question must be a single complete sentence.
- Do NOT number them.
- Do NOT add explanations.
- Do NOT add extra text before or after.
- One question per line only.
- Keep language simple and conversational.
- Questions must feel practical and realistic.

Difficulty progression:
Question 1 → easy
Question 2 → easy
Question 3 → medium
Question 4 → medium
Question 5 → hard

Make questions based on the candidate’s role, experience, interviewMode, projects, skills, and resume details.
`,
      },
      { role: "user", content: userPrompt },
    ];

    const aiResponse = await askOpenRouter(messages);
    const questionsArray = aiResponse
      .split("\n")
      .map((q) => q.trim())
      .filter((q) => q.length > 0)
      .slice(0, 5);

    if (questionsArray.length === 0) {
      return NextResponse.json({ message: "AI failed to generate questions." }, { status: 500 });
    }

    const difficulties = ["easy", "easy", "medium", "medium", "hard"];
    const timeLimits = [60, 60, 90, 90, 120];
    const questions = questionsArray.map((question, index) => ({
      question,
      difficulty: difficulties[index],
      timeLimit: timeLimits[index],
      answer: "",
      feedback: "",
      score: 0,
      confidence: 0,
      communication: 0,
      correctness: 0,
    }));

    const interview = await db.interviewIQInterview.create({
      data: {
        userId: user.id,
        role,
        experience,
        mode,
        resumeText: safeResume === "None" ? null : safeResume,
        questions,
        status: "Incompleted",
      },
    });

    return NextResponse.json({
      interviewId: interview.id,
      creditsLeft: creditResult.remaining,
      userName: user.name,
      questions,
    });
  } catch (error) {
    return NextResponse.json(
      { message: `failed to create interview: ${error?.message ?? String(error)}` },
      { status: 500 }
    );
  }
}

