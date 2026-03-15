import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { requireDbUser } from "@/lib/interviewiq/auth";

export async function GET(_req, { params }) {
  try {
    const user = await requireDbUser();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const interview = await db.interviewIQInterview.findUnique({
      where: { id: params.id },
      select: { id: true, userId: true, finalScore: true, questions: true },
    });

    if (!interview || interview.userId !== user.id) {
      return NextResponse.json({ message: "Interview not found" }, { status: 404 });
    }

    const questions = Array.isArray(interview.questions) ? interview.questions : interview.questions ?? [];
    const totalQuestions = questions.length || 0;

    let totalConfidence = 0;
    let totalCommunication = 0;
    let totalCorrectness = 0;

    for (const q of questions) {
      totalConfidence += Number(q?.confidence ?? 0);
      totalCommunication += Number(q?.communication ?? 0);
      totalCorrectness += Number(q?.correctness ?? 0);
    }

    const avgConfidence = totalQuestions ? totalConfidence / totalQuestions : 0;
    const avgCommunication = totalQuestions ? totalCommunication / totalQuestions : 0;
    const avgCorrectness = totalQuestions ? totalCorrectness / totalQuestions : 0;

    return NextResponse.json({
      finalScore: interview.finalScore,
      confidence: Number(avgConfidence.toFixed(1)),
      communication: Number(avgCommunication.toFixed(1)),
      correctness: Number(avgCorrectness.toFixed(1)),
      questionWiseScore: questions,
    });
  } catch (error) {
    return NextResponse.json(
      { message: `failed to find currentUser Interview report: ${error?.message ?? String(error)}` },
      { status: 500 }
    );
  }
}

