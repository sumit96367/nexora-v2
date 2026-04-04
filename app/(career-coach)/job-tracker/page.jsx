import { getJobApplications, getJobPipelineSummary } from "@/actions/jobTracker";
import { getUserOnboardingStatus } from "@/actions/user";
import { redirect } from "next/navigation";
import JobTrackerClient from "./_components/JobTrackerClient";

export const metadata = { title: "Job Board — Nexora" };

export default async function JobTrackerPage() {
  const { isOnboarded } = await getUserOnboardingStatus();
  if (!isOnboarded) redirect("/onboarding");

  const [applications, summary] = await Promise.all([
    getJobApplications(),
    getJobPipelineSummary()
  ]);

  return (
    <div className="min-h-screen bg-[#09090E] text-[#F0EFE9] pt-24 pb-32">
      <JobTrackerClient initialApplications={applications} initialSummary={summary} />
    </div>
  );
}
