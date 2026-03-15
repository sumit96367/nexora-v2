import { NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "@/lib/prisma";
import { requireDbUser } from "@/lib/interviewiq/auth";

export async function POST(req) {
  try {
    const user = await requireDbUser();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ message: "Missing payment fields" }, { status: 400 });
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) return NextResponse.json({ message: "Missing Razorpay secret" }, { status: 500 });

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto.createHmac("sha256", secret).update(body).digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ message: "Invalid payment signature" }, { status: 400 });
    }

    const payment = await db.interviewIQPayment.findFirst({
      where: { razorpayOrderId: razorpay_order_id },
    });
    if (!payment) return NextResponse.json({ message: "Payment not found" }, { status: 404 });
    if (payment.status === "paid") return NextResponse.json({ message: "Already processed" });
    if (payment.userId !== user.id) return NextResponse.json({ message: "Forbidden" }, { status: 403 });

    const creditsToAdd = Number(payment.credits ?? 0);

    const [updatedPayment, updatedUser] = await db.$transaction([
      db.interviewIQPayment.update({
        where: { id: payment.id },
        data: { status: "paid", razorpayPaymentId: razorpay_payment_id },
      }),
      db.user.update({
        where: { id: user.id },
        data: { credits: { increment: creditsToAdd } },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: "Payment verified and credits added",
      payment: updatedPayment,
      user: updatedUser,
    });
  } catch (error) {
    return NextResponse.json(
      { message: `failed to verify Razorpay payment: ${error?.message ?? String(error)}` },
      { status: 500 }
    );
  }
}

