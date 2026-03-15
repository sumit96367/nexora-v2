import { NextResponse } from "next/server";
import { askOpenRouter } from "@/lib/interviewiq/openrouter";
import { db } from "@/lib/prisma";
import { requireDbUser } from "@/lib/interviewiq/auth";

export async function POST(req) {
  try {
    const user = await requireDbUser();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { interviewId, questionIndex, answer, timeTaken } = await req.json();

    const interview = await db.interviewIQInterview.findUnique({
      where: { id: interviewId },
    });

    if (!interview || interview.userId !== user.id) {
      return NextResponse.json({ message: "Interview not found" }, { status: 404 });
    }

    const questions = Array.isArray(interview.questions) ? interview.questions : interview.questions ?? [];
    const idx = Number(questionIndex);
    if (!Number.isInteger(idx) || idx < 0 || idx >= questions.length) {
      return NextResponse.json({ message: "Invalid questionIndex" }, { status: 400 });
    }

    const question = questions[idx] ?? {};
    const timeLimit = Number(question.timeLimit ?? 0);

    if (!answer) {
      questions[idx] = {
        ...question,
        score: 0,
        feedback: "You did not submit an answer.",
        answer: "",
      };
      await db.interviewIQInterview.update({ where: { id: interviewId }, data: { questions } });
      return NextResponse.json({ feedback: questions[idx].feedback });
    }

    if (Number(timeTaken ?? 0) > timeLimit) {
      questions[idx] = {
        ...question,
        score: 0,
        feedback: "Time limit exceeded. Answer not evaluated.",
        answer,
      };
      await db.interviewIQInterview.update({ where: { id: interviewId }, data: { questions } });
      return NextResponse.json({ feedback: questions[idx].feedback });
    }

    const messages = [
      {
        role: "system",
        content: `
You are a professional human interviewer evaluating a candidate's answer in a real interview.

Evaluate naturally and fairly, like a real person would.

Score the answer in these areas (0 to 10):
1. Confidence
2. Communication
3. Correctness

Calculate:
finalScore = average of confidence, communication, and correctness (rounded to nearest whole number).

Feedback Rules:
- 10 to 15 words only.
- Sound like real interview feedback.
- Keep tone professional and honest.

Return ONLY valid JSON:
{
  "confidence": number,
  "communication": number,
  "correctness": number,
  "finalScore": number,
  "feedback": "short human feedback"
}
`,
      },
      {
        role: "user",
        content: `Question: ${question.question}\nAnswer: ${answer}\n`,
      },
    ];

    const aiResponse = await askOpenRouter(messages);
    const parsed = JSON.parse(aiResponse);

    questions[idx] = {
      ...question,
      answer,
      confidence: parsed.confidence,
      communication: parsed.communication,
      correctness: parsed.correctness,
      score: parsed.finalScore,
      feedback: parsed.feedback,
    };

    await db.interviewIQInterview.update({ where: { id: interviewId }, data: { questions } });

    return NextResponse.json({ feedback: parsed.feedback });
  } catch (error) {
    return NextResponse.json(
      { message: `failed to submit answer: ${error?.message ?? String(error)}` },
      { status: 500 }
    );
  }
}

