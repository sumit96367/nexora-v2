import { getAiMentorSessions } from "@/actions/aiMentor";
import { getUserOnboardingStatus } from "@/actions/user";
import { redirect } from "next/navigation";
import AiMentorClient from "./_components/AiMentorClient";

export const metadata = { title: "AI Mentor — Nexora" };

export default async function AiMentorPage() {
  const { isOnboarded } = await getUserOnboardingStatus();
  if (!isOnboarded) redirect("/onboarding");

  const initialSessions = await getAiMentorSessions();

  return (
    <div className="min-h-screen bg-[#09090E] text-[#F0EFE9] pt-24 pb-32">
      <AiMentorClient initialSessions={initialSessions} />
    </div>
  );
}
