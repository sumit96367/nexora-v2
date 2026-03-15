import Link from "next/link";
import { Suspense } from "react";
import { listMentors } from "@/actions/mentor";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, Users, Search, ArrowRight } from "lucide-react";

const MentorList = async () => {
  const mentors = await listMentors();

  if (!mentors || mentors.length === 0) {
    return (
      <div className="bg-card/40 backdrop-blur-3xl p-16 rounded-[48px] border border-white/5 text-center shadow-2xl">
        <p className="text-slate-400 text-lg font-medium">
          The mentorship network is currently expanding. Our elite team of mentors will be active shortly.
        </p>
      </div>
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
          <div
            key={mentor.id}
            className="group bg-card/20 backdrop-blur-xl p-8 rounded-[40px] border border-white/5 shadow-xl hover:shadow-emerald-500/5 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6">
                {mentor.user?.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={mentor.user.imageUrl}
                    alt={mentor.user?.name ?? "Mentor avatar"}
                    className="h-16 w-16 rounded-2xl object-cover border-2 border-white/10 group-hover:border-emerald-500/50 transition-colors duration-500"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-xl font-black text-emerald-500">
                    {mentor.user?.name
                      ?.split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2) || "M"}
                  </div>
                )}
                <div>
                   <div className="flex items-center gap-2 text-emerald-500 mb-1">
                      <div className="bg-emerald-500/20 h-px w-4 rounded-full" />
                      <span className="text-[10px] font-black uppercase tracking-[2px]">Verified Mentor</span>
                   </div>
                   <h3 className="text-xl font-black text-white tracking-tight group-hover:text-emerald-400 transition-colors">
                    {mentor.user?.name || "Mentor"}
                  </h3>
                </div>
              </div>

              <p className="text-slate-400 text-sm font-medium leading-relaxed line-clamp-2 mb-6 min-h-[40px]">
                {mentor.headline || mentor.bio?.slice(0, 80) || "Strategic Advisor & Career Coach"}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {mentor.industries?.slice(0, 2).map((industry) => (
                  <Badge key={industry} variant="outline" className="bg-white/5 border-white/5 text-slate-300 rounded-lg px-3 py-1 text-[10px] font-black uppercase tracking-wider">
                    {industry}
                  </Badge>
                ))}
                {mentor.yearsExperience ? (
                  <Badge variant="outline" className="bg-emerald-500/10 border-emerald-500/20 text-emerald-500 rounded-lg px-3 py-1 text-[10px] font-black uppercase tracking-wider">
                    {mentor.yearsExperience}+ YR EXP
                  </Badge>
                ) : null}
              </div>

              <div className="mt-auto pt-6 border-t border-white/5 space-y-6">
                 <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Rate</span>
                        {hourlyRate ? (
                           <span className="text-lg font-black text-white tracking-tighter">
                             {new Intl.NumberFormat("en-US", {
                               style: "currency",
                               currency: mentor.currency || "USD",
                               maximumFractionDigits: 0,
                             }).format(hourlyRate)}
                             <span className="text-slate-500 text-xs font-medium ml-1">/sim</span>
                           </span>
                         ) : <span className="text-lg font-black text-emerald-500 tracking-tighter">Complimentary</span>}
                    </div>
                    
                    <div className="text-right">
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest block">Stats</span>
                        <div className="flex items-center gap-3 text-slate-400 text-xs font-bold mt-1">
                           <span>{mentor.sessionsCount ?? 0} SESSIONS</span>
                           <div className="w-1 h-1 bg-slate-800 rounded-full" />
                           <span>{mentor.recommendationsCount ?? 0} RATING</span>
                        </div>
                    </div>
                 </div>

                 <Button asChild className="w-full bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl h-14 font-black transition-all shadow-xl shadow-emerald-900/10 border-none group/btn">
                  <Link href={`/mentors/${mentor.id}`} className="flex items-center justify-center gap-2">
                    Initiate Connection <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default function MentorsPage() {
  return (
    <div className="space-y-16 pb-20 pt-10 px-4">
      <header className="flex flex-col md:flex-row gap-8 items-start justify-between">
        <div className="max-w-3xl space-y-6">
           <div className="flex items-center gap-3 text-emerald-500 mb-2">
              <Sparkles className="w-5 h-5 animate-pulse" />
              <span className="text-xs font-black uppercase tracking-[4px]">Elite Network</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none">
             Find Your <span className="text-emerald-500">Mentor</span>
           </h1>
           <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-2xl">
             Connect with industry-leading experts to accelerate your technical trajectory and master specific domains.
           </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <Button asChild className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl h-16 px-10 font-black shadow-2xl shadow-emerald-900/20 transition-all border-none text-lg">
            <Link href="/mentors/apply">Register as Mentor</Link>
          </Button>
          <Button asChild variant="outline" className="bg-card/40 border-white/10 text-white hover:bg-white/5 rounded-2xl h-16 px-10 font-black transition-all">
            <Link href="/dashboard">Return to Hub</Link>
          </Button>
        </div>
      </header>

      <div className="relative">
         <div className="absolute inset-0 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
         <Suspense
           fallback={
             <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
               {Array.from({ length: 3 }).map((_, index) => (
                 <div key={index} className="animate-pulse bg-white/5 border border-white/5 rounded-[40px] h-[400px]" />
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
