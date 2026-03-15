import { NextResponse } from "next/server";
import { requireDbUser } from "@/lib/interviewiq/auth";
import { askOpenRouter } from "@/lib/interviewiq/openrouter";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

export async function POST(req) {
  try {
    const user = await requireDbUser();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const form = await req.formData();
    const file = form.get("resume");
    if (!file || typeof file === "string") {
      return NextResponse.json({ message: "Resume required" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(buffer) }).promise;

    let resumeText = "";
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const content = await page.getTextContent();
      const pageText = content.items.map((item) => item.str).join(" ");
      resumeText += `${pageText}\n`;
    }

    resumeText = resumeText.replace(/\s+/g, " ").trim();

    const messages = [
      {
        role: "system",
        content: `
Extract structured data from resume.

Return strictly JSON:
{
  "role": "string",
  "experience": "string",
  "projects": ["project1", "project2"],
  "skills": ["skill1", "skill2"]
}
`,
      },
      { role: "user", content: resumeText },
    ];

    const aiResponse = await askOpenRouter(messages);
    const parsed = JSON.parse(aiResponse);

    return NextResponse.json({
      role: parsed.role,
      experience: parsed.experience,
      projects: parsed.projects,
      skills: parsed.skills,
      resumeText,
    });
  } catch (error) {
    return NextResponse.json(
      { message: error?.message ?? String(error) },
      { status: 500 }
    );
  }
}

