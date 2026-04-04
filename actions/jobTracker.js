"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// ── Get all applications ─────────────────────────────────────────────────────
export async function getJobApplications() {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return [];
  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return [];

  return db.jobApplication.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
  });
}

// ── Create application ───────────────────────────────────────────────────────
export async function createJobApplication(data) {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return { error: "Unauthorized" };
  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return { error: "User not found" };

  const app = await db.jobApplication.create({
    data: {
      userId: user.id,
      companyName: data.companyName,
      jobTitle: data.jobTitle,
      jobUrl: data.jobUrl || null,
      salary: data.salary || null,
      location: data.location || null,
      workType: data.workType || null,
      status: data.status || "SAVED",
      priority: data.priority || "Medium",
      appliedDate: data.appliedDate ? new Date(data.appliedDate) : null,
      deadlineDate: data.deadlineDate ? new Date(data.deadlineDate) : null,
      followUpDate: data.followUpDate ? new Date(data.followUpDate) : null,
      notes: data.notes || null,
      jobDescription: data.jobDescription || null,
    },
  });

  revalidatePath("/job-tracker");
  return { success: true, app };
}

// ── Update application ───────────────────────────────────────────────────────
export async function updateJobApplication(id, data) {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return { error: "Unauthorized" };
  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return { error: "User not found" };

  const existing = await db.jobApplication.findUnique({ where: { id } });
  if (!existing || existing.userId !== user.id) {
    return { error: "Application not found" };
  }

  const updated = await db.jobApplication.update({
    where: { id },
    data: {
      ...(data.companyName !== undefined && { companyName: data.companyName }),
      ...(data.jobTitle !== undefined && { jobTitle: data.jobTitle }),
      ...(data.jobUrl !== undefined && { jobUrl: data.jobUrl }),
      ...(data.salary !== undefined && { salary: data.salary }),
      ...(data.location !== undefined && { location: data.location }),
      ...(data.workType !== undefined && { workType: data.workType }),
      ...(data.status !== undefined && { status: data.status }),
      ...(data.priority !== undefined && { priority: data.priority }),
      ...(data.appliedDate !== undefined && { appliedDate: data.appliedDate ? new Date(data.appliedDate) : null }),
      ...(data.deadlineDate !== undefined && { deadlineDate: data.deadlineDate ? new Date(data.deadlineDate) : null }),
      ...(data.followUpDate !== undefined && { followUpDate: data.followUpDate ? new Date(data.followUpDate) : null }),
      ...(data.notes !== undefined && { notes: data.notes }),
      ...(data.jobDescription !== undefined && { jobDescription: data.jobDescription }),
    },
  });

  revalidatePath("/job-tracker");
  return { success: true, app: updated };
}

// ── Delete application ───────────────────────────────────────────────────────
export async function deleteJobApplication(id) {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return { error: "Unauthorized" };
  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return { error: "User not found" };

  const existing = await db.jobApplication.findUnique({ where: { id } });
  if (!existing || existing.userId !== user.id) {
    return { error: "Application not found" };
  }

  await db.jobApplication.delete({ where: { id } });
  revalidatePath("/job-tracker");
  return { success: true };
}

// ── Pipeline summary (for dashboard widget) ──────────────────────────────────
export async function getJobPipelineSummary() {
  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) return null;
  const user = await db.user.findUnique({ where: { clerkUserId } });
  if (!user) return null;

  const apps = await db.jobApplication.findMany({
    where: { userId: user.id },
    select: { status: true, followUpDate: true, updatedAt: true },
    orderBy: { updatedAt: "desc" },
  });

  const counts = apps.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, {});

  const nextFollowUp = apps
    .filter((a) => a.followUpDate && new Date(a.followUpDate) > new Date())
    .sort((a, b) => new Date(a.followUpDate) - new Date(b.followUpDate))[0]?.followUpDate;

  const applied = counts.APPLIED || 0;
  const interviews = counts.INTERVIEW || 0;
  const responseRate = applied > 0 ? Math.round(((interviews + (counts.PHONE_SCREEN || 0)) / applied) * 100) : 0;

  return {
    total: apps.length,
    counts,
    nextFollowUp,
    responseRate,
    recent: apps.slice(0, 5),
  };
}
