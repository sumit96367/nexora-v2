import { notFound, redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { getMentorProfile } from "@/actions/mentor";
import MentorSessionDialog from "../_components/mentor-session-dialog";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldBadge } from "@/components/ui/gold-badge";
import { GoldButton } from "@/components/ui/gold-button";
import { OutlineButton } from "@/components/ui/outline-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { GoldOrb } from "@/components/ui/gold-orb";

export default async function MentorProfilePage({ params }) {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }

  const mentorId = params?.mentorId;

  if (!mentorId) {
    notFound();
  }

  let mentorProfile;

  try {
    mentorProfile = await getMentorProfile(mentorId);
  } catch (error) {
    console.error(error);
    notFound();
  }

  const {
    user,
    headline,
    bio,
    industries,
    skills,
    yearsExperience,
    hourlyRate,
    currency,
    availability,
    recommendations,
    ratingAverage,
    status,
  } = mentorProfile;

  const formattedRate =
    hourlyRate !== null && hourlyRate !== undefined
      ? Number(typeof hourlyRate === "number" ? hourlyRate : Number(hourlyRate))
      : null;

  return (
    <section className="space-y-12 pb-20 pt-10 min-h-screen relative">
      <GoldOrb className="top-0 right-1/4 opacity-20 blur-[150px] pointer-events-none" />

      <header className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between relative z-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center">
          <div className="relative group shrink-0">
             <div className="absolute inset-0 bg-[#C9A84C] blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-full" />
            {user?.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.imageUrl}
                alt={user?.name ?? "Mentor avatar"}
                className="h-32 w-32 rounded-full object-cover border-2 border-[rgba(255,255,255,0.1)] group-hover:border-[#C9A84C] relative z-10 bg-[#111119] transition-all duration-500"
              />
            ) : (
              <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[rgba(201,168,76,0.1)] border-2 border-[rgba(201,168,76,0.2)] text-4xl font-bold text-[#C9A84C] relative z-10 transition-all duration-500 group-hover:border-[#C9A84C]">
                {user?.name
                  ?.split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2) || "M"}
              </div>
            )}
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              <h1 className="font-display text-4xl md:text-5xl font-bold text-[#F0EFE9] tracking-tight">
                {user?.name || "Mentor"}
              </h1>
              <GoldBadge className="bg-[rgba(201,168,76,0.1)] text-[#C9A84C] border border-[rgba(201,168,76,0.3)]">
                {status.toUpperCase()}
              </GoldBadge>
            </div>
            <p className="text-xl text-[#C8C7C0] font-serif italic">{headline}</p>
            <div className="flex flex-wrap gap-4 text-sm font-semibold text-[#7A7A8C]">
              {yearsExperience ? (
                <span className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full" />
                   {yearsExperience}+ years experience
                </span>
              ) : null}
              {ratingAverage ? (
                <span className="flex items-center gap-2 text-[#C9A84C]">
                   ⭐ {ratingAverage.toFixed(1)} <span className="text-[#7A7A8C]">rating</span>
                </span>
              ) : null}
            </div>
            {formattedRate ? (
              <p className="font-display text-xl font-bold text-[#F0EFE9] mt-2 tracking-tight">
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: currency || "USD",
                }).format(formattedRate)}{" "}
                <span className="text-[#7A7A8C] text-sm font-sans font-normal ml-1">/ hour</span>
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full sm:w-80 shrink-0">
          <MentorSessionDialog
            mentor={{
              id: mentorProfile.id,
              userId: mentorProfile.userId,
              name: user?.name ?? "Mentor",
              hourlyRate: formattedRate,
              currency: currency || "USD",
            }}
          />
          <OutlineButton className="w-full h-14">Send a message</OutlineButton>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        <div className="lg:col-span-2 space-y-8">
           <GlassCard className="p-8 md:p-12 h-full">
             <SectionHeading badge="About" title="Professional Bio" className="mb-8" center={false} />
             <p className="whitespace-pre-wrap text-[#C8C7C0] text-lg leading-relaxed font-medium mb-10">
                {bio}
             </p>
             
             {Array.isArray(industries) && industries.length > 0 ? (
               <div className="space-y-4 mb-8">
                 <h3 className="text-label-caps text-[#7A7A8C]">
                   Industries
                 </h3>
                 <div className="flex flex-wrap gap-3">
                   {industries.map((industry) => (
                     <span key={industry} className="bg-[#1A1A26] border border-[rgba(255,255,255,0.06)] text-[#F0EFE9] rounded-xl px-4 py-2 text-sm font-semibold tracking-wide">
                       {industry}
                     </span>
                   ))}
                 </div>
               </div>
             ) : null}

             {Array.isArray(skills) && skills.length > 0 ? (
               <div className="space-y-4">
                 <h3 className="text-label-caps text-[#7A7A8C]">
                   Mentorship Topics
                 </h3>
                 <div className="flex flex-wrap gap-3">
                   {skills.map((skill) => (
                     <span key={skill} className="bg-[rgba(201,168,76,0.05)] border border-[rgba(201,168,76,0.15)] text-[#C9A84C] rounded-xl px-4 py-2 text-sm font-semibold tracking-wide">
                       {skill}
                     </span>
                   ))}
                 </div>
               </div>
             ) : null}
           </GlassCard>
        </div>

        <div className="space-y-8">
           <GlassCard className="p-8">
             <SectionHeading badge="Logistics" title="Availability & Notes" center={false} />
             <div className="mt-6">
                {availability ? (
                    <p className="text-sm md:text-base text-[#C8C7C0] leading-relaxed">
                       {availability}
                    </p>
                ) : (
                    <p className="text-sm md:text-base text-[#7A7A8C] italic">No specific availability notes provided by mentor.</p>
                )}
             </div>
           </GlassCard>

           <GlassCard className="p-8">
             <SectionHeading badge="Testimonials" title="Recent Endorsements" center={false} />
             <div className="space-y-6 mt-8">
               {recommendations?.length ? (
                 recommendations.map((recommendation) => (
                   <div
                     key={recommendation.id}
                     className="rounded-2xl border border-[rgba(255,255,255,0.06)] p-6 bg-[#1A1A26]/50 shadow-inner group"
                   >
                     <div className="flex flex-col gap-4">
                       <div>
                         <div className="flex justify-between items-start mb-2">
                             <h3 className="font-bold text-[#F0EFE9] group-hover:text-[#C9A84C] transition-colors">{recommendation.title}</h3>
                             <p className="text-[10px] font-bold uppercase tracking-widest text-[#7A7A8C] bg-[rgba(255,255,255,0.03)] px-2 py-1 rounded-md">
                               {recommendation.visibility}
                             </p>
                         </div>
                         <p className="mt-3 text-sm text-[#C8C7C0] leading-relaxed italic border-l-2 border-[#C9A84C]/30 pl-4">
                           &ldquo;{recommendation.body}&rdquo;
                         </p>
                       </div>
                       <div className="flex items-center gap-3 text-sm text-[#7A7A8C] font-medium pt-4 border-t border-[rgba(255,255,255,0.04)]">
                         {recommendation.mentee?.imageUrl ? (
                           // eslint-disable-next-line @next/next/no-img-element
                           <img
                             src={recommendation.mentee.imageUrl}
                             alt={recommendation.mentee?.name ?? "Mentee"}
                             className="h-8 w-8 rounded-full object-cover border border-[rgba(255,255,255,0.1)]"
                           />
                         ) : (
                           <div className="h-8 w-8 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]" />
                         )}
                         <span className="text-[#F0EFE9]">{recommendation.mentee?.name ?? "Mentee"}</span>
                       </div>
                     </div>
                   </div>
                 ))
               ) : (
                 <p className="text-sm md:text-base text-[#7A7A8C] italic">
                   No public recommendations yet.
                 </p>
               )}
             </div>
           </GlassCard>
        </div>
      </div>
    </section>
  );
}
