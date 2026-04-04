import { getIndustryInsights } from "@/actions/dashboard";
import DashboardView from "./_components/dashboard-view";
import { getUserOnboardingStatus } from "@/actions/user";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const [onboarding, insights] = await Promise.all([
    getUserOnboardingStatus(),
    getIndustryInsights(),
  ]);
  
  if (!onboarding?.isOnboarded) {
    redirect("/onboarding");
  }

  return (
    <div className="container mx-auto px-4">
      <DashboardView insights={insights} />
    </div>
  );
}