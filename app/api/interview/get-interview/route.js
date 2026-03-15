import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { requireDbUser } from "@/lib/interviewiq/auth";

export async function GET() {
  try {
    const user = await requireDbUser();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const interviews = await db.interviewIQInterview.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        role: true,
        experience: true,
        mode: true,
        finalScore: true,
        status: true,
        createdAt: true,
      },
    });

    return NextResponse.json(interviews);
  } catch (error) {
    return NextResponse.json(
      { message: `failed to find currentUser Interview: ${error?.message ?? String(error)}` },
      { status: 500 }
    );
  }
}

