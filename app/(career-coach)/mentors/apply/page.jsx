import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import MentorApplicationForm from "../_components/mentor-application-form";
import { SectionHeading } from "@/components/ui/section-heading";

export default async function MentorApplyPage() {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
    include: {
      mentorProfile: {
        include: {
          proofDocuments: true,
        },
      },
    },
  });

  if (!user) {
    redirect("/onboarding");
  }

  const initialData = user.mentorProfile
    ? {
      headline: user.mentorProfile.headline ?? "",
      bio: user.mentorProfile.bio ?? "",
      yearsExperience: user.mentorProfile.yearsExperience ?? "",
      industries: user.mentorProfile.industries ?? [],
      skills: user.mentorProfile.skills ?? [],
      hourlyRate: user.mentorProfile.hourlyRate
        ? Number(user.mentorProfile.hourlyRate)
        : "",
      currency: user.mentorProfile.currency ?? "USD",
      availability: user.mentorProfile.availability ?? null,
      documents: user.mentorProfile.proofDocuments?.map((doc) => ({
        id: doc.id,
        type: doc.type,
        url: doc.url,
        description: doc.description ?? "",
      })) ?? [],
      status: user.mentorProfile.status,
      rejectionReason: user.mentorProfile.rejectionReason ?? "",
      submittedAt: user.mentorProfile.submittedAt,
      approvedAt: user.mentorProfile.approvedAt,
    }
    : null;

  return (
    <section className="mx-auto max-w-4xl space-y-12 py-10 pb-24 min-h-screen">
      <header className="space-y-6">
         <SectionHeading 
           badge="Mentor Registration"
           title="Become a Mentor"
           subtitle="Share your expertise with learners, host 1:1 sessions, and provide tailored recommendations. Tell us about your experience."
           center={false}
         />
      </header>
      
      <div className="bg-[#111119] border border-[rgba(255,255,255,0.06)] rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C9A84C]/5 blur-[120px] rounded-full pointer-events-none -mr-40 -mt-40" />
        <div className="relative z-10">
           <MentorApplicationForm initialData={initialData} />
        </div>
      </div>
    </section>
  );
}
