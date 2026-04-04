"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";

const CREDIT_COSTS = {
  MOCK_INTERVIEW: 5,
};

const CREDIT_BONUSES = {
  DAILY_RESET: 10,
  ONBOARDING_DONE: 20,
  PROFILE_COMPLETE: 15,
};

function getTotalCredits(credits) {
  return (credits?.dailyCredits ?? 0) + (credits?.bonusCredits ?? 0) + (credits?.paidCredits ?? 0);
}

export async function getUserCredits() {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId },
    include: { userCredits: true },
  });
  if (!user) throw new Error("User not found");

  if (!user.userCredits) {
    return db.userCredits.create({
      data: {
        userId: user.id,
        dailyCredits: CREDIT_BONUSES.DAILY_RESET,
        lastDailyReset: new Date(),
      },
    });
  }

  const now = new Date();
  const lastReset = new Date(user.userCredits.lastDailyReset);
  const hoursSinceReset = (now.getTime() - lastReset.getTime()) / (1000 * 60 * 60);

  if (hoursSinceReset >= 24) {
    await db.creditTransaction.create({
      data: {
        userId: user.id,
        amount: CREDIT_BONUSES.DAILY_RESET,
        type: "DAILY_RESET",
        description: "Daily free credits replenished",
      },
    });
    return db.userCredits.update({
      where: { userId: user.id },
      data: {
        dailyCredits: CREDIT_BONUSES.DAILY_RESET,
        lastDailyReset: now,
      },
    });
  }

  return user.userCredits;
}

export async function spendCredits(feature, cost) {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return { success: false, error: "Unauthorized" };

  const user = await db.user.findUnique({
    where: { clerkUserId },
    include: { userCredits: true },
  });
  if (!user?.userCredits) return { success: false, error: "No credits record" };

  const total = getTotalCredits(user.userCredits);
  if (total < cost) {
    return { success: false, error: `Not enough credits. Need ${cost}, have ${total}.`, remaining: total };
  }

  let remaining = cost;
  const updates = {
    dailyCredits: user.userCredits.dailyCredits,
    bonusCredits: user.userCredits.bonusCredits,
    paidCredits: user.userCredits.paidCredits,
  };

  if (updates.dailyCredits >= remaining) {
    updates.dailyCredits -= remaining;
    remaining = 0;
  } else {
    remaining -= updates.dailyCredits;
    updates.dailyCredits = 0;
  }
  if (remaining > 0 && updates.bonusCredits >= remaining) {
    updates.bonusCredits -= remaining;
    remaining = 0;
  } else if (remaining > 0) {
    remaining -= updates.bonusCredits;
    updates.bonusCredits = 0;
  }
  if (remaining > 0) updates.paidCredits -= remaining;

  await db.$transaction([
    db.userCredits.update({ where: { userId: user.id }, data: updates }),
    db.creditTransaction.create({
      data: {
        userId: user.id,
        amount: -cost,
        type: "MOCK_INTERVIEW",
        description: `Used ${cost} credits for ${feature}`,
        featureUsed: feature,
      },
    }),
  ]);

  return { success: true, remaining: getTotalCredits(updates) };
}

export async function awardBonusCredits(type, amount, description) {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return;

  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return;

  await db.$transaction([
    db.userCredits.upsert({
      where: { userId: user.id },
      update: { bonusCredits: { increment: amount } },
      create: { userId: user.id, bonusCredits: amount },
    }),
    db.creditTransaction.create({
      data: { userId: user.id, amount, type, description },
    }),
  ]);
}
