import { NextResponse } from "next/server";
import { checkUser } from "@/lib/checkUser";

export async function GET() {
  try {
    const user = await checkUser();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json(
      { message: `Failed to load current user: ${error?.message ?? String(error)}` },
      { status: 500 }
    );
  }
}

