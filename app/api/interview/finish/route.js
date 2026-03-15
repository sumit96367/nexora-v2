import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { requireDbUser } from "@/lib/interviewiq/auth";

export async function POST(req) {
  try {
    const user = await requireDbUser();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { interviewId } = await req.json();
    const interview = await db.interviewIQInterview.findUnique({ where: { id: interviewId } });

    if (!interview || interview.userId !== user.id) {
      return NextResponse.json({ message: "failed to find Interview" }, { status: 400 });
    }

    const questions = Array.isArray(interview.questions) ? interview.questions : interview.questions ?? [];
    const totalQuestions = questions.length || 0;

    let totalScore = 0;
    let totalConfidence = 0;
    let totalCommunication = 0;
    let totalCorrectness = 0;

    for (const q of questions) {
      totalScore += Number(q?.score ?? 0);
      totalConfidence += Number(q?.confidence ?? 0);
      totalCommunication += Number(q?.communication ?? 0);
      totalCorrectness += Number(q?.correctness ?? 0);
    }

    const finalScore = totalQuestions ? totalScore / totalQuestions : 0;
    const avgConfidence = totalQuestions ? totalConfidence / totalQuestions : 0;
    const avgCommunication = totalQuestions ? totalCommunication / totalQuestions : 0;
    const avgCorrectness = totalQuestions ? totalCorrectness / totalQuestions : 0;

    await db.interviewIQInterview.update({
      where: { id: interviewId },
      data: { finalScore, status: "completed" },
    });

    return NextResponse.json({
      finalScore: Number(finalScore.toFixed(1)),
      confidence: Number(avgConfidence.toFixed(1)),
      communication: Number(avgCommunication.toFixed(1)),
      correctness: Number(avgCorrectness.toFixed(1)),
      questionWiseScore: questions.map((q) => ({
        question: q?.question,
        score: Number(q?.score ?? 0),
        feedback: q?.feedback ?? "",
        confidence: Number(q?.confidence ?? 0),
        communication: Number(q?.communication ?? 0),
        correctness: Number(q?.correctness ?? 0),
      })),
    });
  } catch (error) {
    return NextResponse.json(
      { message: `failed to finish Interview: ${error?.message ?? String(error)}` },
      { status: 500 }
    );
  }
}

