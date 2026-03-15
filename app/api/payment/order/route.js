import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { requireDbUser } from "@/lib/interviewiq/auth";
import { getRazorpayClient } from "@/lib/interviewiq/razorpay";

export async function POST(req) {
  try {
    const user = await requireDbUser();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { planId, amount, credits } = await req.json();
    if (!amount || !credits) {
      return NextResponse.json({ message: "Invalid plan data" }, { status: 400 });
    }

    const razorpay = getRazorpayClient();
    const order = await razorpay.orders.create({
      amount: Number(amount) * 100,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    await db.interviewIQPayment.create({
      data: {
        userId: user.id,
        planId: planId ?? null,
        amount: Number(amount),
        credits: Number(credits),
        razorpayOrderId: order.id,
        status: "created",
      },
    });

    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json(
      { message: `failed to create Razorpay order: ${error?.message ?? String(error)}` },
      { status: 500 }
    );
  }
}

