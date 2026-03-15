import Link from "next/link";
import { Suspense } from "react";
import { listMentors } from "@/actions/mentor";
import { Sparkles, Users, Search, ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldButton } from "@/components/ui/gold-button";
import { OutlineButton } from "@/components/ui/outline-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { GoldBadge } from "@/components/ui/gold-badge";
import { GoldOrb } from "@/components/ui/gold-orb";

const MentorList = async () => {
  const mentors = await listMentors();

  if (!mentors || mentors.length === 0) {
    return (
      <GlassCard hover={false} className="p-16 text-center max-w-4xl mx-auto flex flex-col items-center">
        <p className="text-[#C8C7C0] text-lg font-medium">
          The mentorship network is currently expanding. Our elite team of advisors will be active shortly.
        </p>
      </GlassCard>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {mentors.map((mentor) => {
        const hourlyRate =
          mentor.hourlyRate === null || mentor.hourlyRate === undefined
            ? null
            : Number(mentor.hourlyRate);

        return (
          <GlassCard
            key={mentor.id}
            className="p-8 flex flex-col relative overflow-hidden group"
          >
            <GoldOrb className="top-0 right-0 -mr-10 -mt-10 blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-700" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6">
                {mentor.user?.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={mentor.user.imageUrl}
                    alt={mentor.user?.name ?? "Mentor avatar"}
                    className="h-14 w-14 rounded-2xl object-cover border border-[rgba(255,255,255,0.1)] group-hover:border-[#C9A84C] transition-colors duration-500"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] text-xl font-bold text-[#C9A84C]">
                    {mentor.user?.name
                      ?.split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2) || "M"}
                  </div>
                )}
                <div>
                   <div className="flex items-center gap-2 mb-1">
                      <div className="bg-[#C9A84C] h-1.5 w-1.5 rounded-full" />
                      <span className="text-label-caps text-[#C9A84C] mb-0">Verified Mentor</span>
                   </div>
                   <h3 className="font-display text-xl font-bold text-[#F0EFE9] tracking-tight group-hover:text-[#C9A84C] transition-colors">
                    {mentor.user?.name || "Mentor"}
                  </h3>
                </div>
              </div>

              <p className="text-[#C8C7C0] text-sm leading-relaxed line-clamp-2 mb-6 min-h-[40px] font-serif italic">
                {mentor.headline || mentor.bio?.slice(0, 80) || "Strategic Advisor & Career Coach"}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {mentor.industries?.slice(0, 2).map((industry) => (
                  <span key={industry} className="bg-[#1A1A26] border border-[rgba(255,255,255,0.06)] text-[#7A7A8C] rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                    {industry}
                  </span>
                ))}
                {mentor.yearsExperience ? (
                  <span className="bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] text-[#C9A84C] rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                    {mentor.yearsExperience}+ YR EXP
                  </span>
                ) : null}
              </div>

              <div className="mt-auto pt-6 border-t border-[rgba(255,255,255,0.06)] space-y-6">
                 <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-label-caps text-[#7A7A8C]">Rate</span>
                        {hourlyRate ? (
                           <span className="font-display text-lg font-bold text-[#F0EFE9] tracking-tight">
                             {new Intl.NumberFormat("en-US", {
                               style: "currency",
                               currency: mentor.currency || "USD",
                               maximumFractionDigits: 0,
                             }).format(hourlyRate)}
                             <span className="text-[#7A7A8C] text-sm font-sans ml-1">/sim</span>
                           </span>
                         ) : <span className="font-display text-lg font-bold text-[#C9A84C] tracking-tight">Complimentary</span>}
                    </div>
                    
                    <div className="text-right">
                        <span className="text-label-caps text-[#7A7A8C] block">Stats</span>
                        <div className="flex items-center gap-2 text-[#C8C7C0] text-xs font-semibold mt-1">
                           <span>{mentor.sessionsCount ?? 0} SESS.</span>
                           <div className="w-1 h-1 bg-[#474752] rounded-full" />
                           <span>{mentor.recommendationsCount ?? 0} RTGS</span>
                        </div>
                    </div>
                 </div>

                 <Link href={`/mentors/${mentor.id}`} className="block w-full">
                   <GoldButton className="w-full justify-center gap-2 font-display">
                     Initiate Connection <ArrowRight className="w-4 h-4" />
                   </GoldButton>
                 </Link>
              </div>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
};

export default function MentorsPage() {
  return (
    <div className="space-y-16 pb-20 pt-10 px-4">
      <header className="flex flex-col xl:flex-row gap-8 items-start xl:items-end justify-between">
        <div className="max-w-3xl">
           <SectionHeading 
             badge="Elite Network" 
             title="Find Your Mentor" 
             subtitle="Connect with industry-leading experts to accelerate your technical trajectory and master specific domains."
             center={false}
           />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto shrink-0 pb-2">
          <Link href="/mentors/apply">
             <GoldButton className="w-full sm:w-auto px-8 h-12">
               Register as Mentor
             </GoldButton>
          </Link>
          <Link href="/dashboard">
             <OutlineButton className="w-full sm:w-auto px-8 h-12">
               Return to Hub
             </OutlineButton>
          </Link>
        </div>
      </header>

      <div className="relative">
         <Suspense
           fallback={
             <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
               {Array.from({ length: 3 }).map((_, index) => (
                 <div key={index} className="animate-pulse bg-[#1A1A26] border border-[rgba(255,255,255,0.05)] rounded-3xl h-[380px]" />
               ))}
             </div>
           }
         >
           {/* @ts-expect-error Async Server Component */}
           <MentorList />
         </Suspense>
      </div>
    </div>
  );
}
