import { getCareerRoadmap } from "@/actions/careerRoadmap";
import { getUserOnboardingStatus } from "@/actions/user";
import { redirect } from "next/navigation";
import CareerRoadmapClient from "./_components/CareerRoadmapClient";

export const metadata = { title: "Career Roadmap — Nexora" };

export default async function CareerRoadmapPage() {
  const { isOnboarded } = await getUserOnboardingStatus();
  if (!isOnboarded) redirect("/onboarding");

  const roadmap = await getCareerRoadmap();

  return (
    <div className="min-h-screen bg-[#09090E] text-[#F0EFE9] pt-24 pb-32">
      <CareerRoadmapClient initialRoadmap={roadmap} />
    </div>
  );
}
