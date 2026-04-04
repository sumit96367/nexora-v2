"use client";

import { useState, useTransition } from "react";
import { generateCareerRoadmap, toggleSkillCompletion } from "@/actions/careerRoadmap";
import { toast } from "sonner";
import { motion } from "motion/react";
import { Loader2, MapPin, Target, Calendar, CheckCircle2, Circle, TrendingUp, AlertTriangle, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldButton } from "@/components/ui/gold-button";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip
} from "recharts";

const PRIORITY_COLORS = {
  Critical: "text-red-400 bg-red-500/10 border-red-500/20",
  Important: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  "Nice-to-have": "text-blue-400 bg-blue-500/10 border-blue-500/20",
};

export default function CareerRoadmapClient({ initialRoadmap }) {
  const [isPending, startTransition] = useTransition();
  const [currentRole, setCurrentRole] = useState(initialRoadmap?.currentRole || "");
  const [targetRole, setTargetRole] = useState(initialRoadmap?.targetRole || "");
  const [timelineMonths, setTimelineMonths] = useState(initialRoadmap?.timelineMonths || 6);

  const [roadmap, setRoadmap] = useState(initialRoadmap);

  const handleGenerate = () => {
    if (!currentRole || !targetRole) {
      toast.error("Please enter both current and target roles.");
      return;
    }
    startTransition(async () => {
      const result = await generateCareerRoadmap({ currentRole, targetRole, timelineMonths });
      if (result.error) {
        toast.error(result.error);
        return;
      }
      setRoadmap(result.roadmap);
      toast.success("Career roadmap generated!");
    });
  };

  const handleToggleSkill = async (skill) => {
    const res = await toggleSkillCompletion(skill);
    if (res.success) {
      setRoadmap(prev => ({
        ...prev,
        completedSkills: res.completedSkills,
        overallProgress: res.overallProgress
      }));
    } else {
      toast.error(res.error || "Failed to toggle skill");
    }
  };

  const completedSkills = roadmap?.completedSkills || [];
  const skillGaps = roadmap?.skillGaps || [];
  const roadmapSteps = roadmap?.roadmapSteps || [];

  const radarDataList = roadmap?.radarData?.labels?.map((label, idx) => ({
    subject: label,
    A: roadmap.radarData.currentScores[idx] || 0,
    B: roadmap.radarData.targetScores[idx] || 0,
    fullMark: 100
  })) || [];

  return (
    <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        badge="Path to Success"
        title="Career Roadmap"
        subtitle="AI-driven actionable plan to transition to your dream role."
      />

      {/* Setup Section */}
      <GlassCard className="p-6 md:p-8 mb-12">
        <div className="flex flex-col md:flex-row items-end gap-6">
          <div className="flex-1 w-full space-y-2">
            <label className="text-sm text-[#7A7A8C] uppercase tracking-wider font-semibold">Current Role</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C9A84C]" />
              <input
                type="text"
                value={currentRole}
                onChange={e => setCurrentRole(e.target.value)}
                placeholder="e.g. Frontend Developer"
                className="w-full bg-[#0A0A0F] border border-[rgba(255,255,255,0.06)] rounded-xl py-4 pl-12 pr-4 text-[#F0EFE9] focus:outline-none focus:border-[rgba(201,168,76,0.5)]"
              />
            </div>
          </div>

          <div className="flex-1 w-full space-y-2">
            <label className="text-sm text-[#7A7A8C] uppercase tracking-wider font-semibold">Target Role</label>
            <div className="relative">
              <Target className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C9A84C]" />
              <input
                type="text"
                value={targetRole}
                onChange={e => setTargetRole(e.target.value)}
                placeholder="e.g. Full Stack Engineer"
                className="w-full bg-[#0A0A0F] border border-[rgba(255,255,255,0.06)] rounded-xl py-4 pl-12 pr-4 text-[#F0EFE9] focus:outline-none focus:border-[rgba(201,168,76,0.5)]"
              />
            </div>
          </div>

          <div className="w-full md:w-48 space-y-2">
            <label className="text-sm text-[#7A7A8C] uppercase tracking-wider font-semibold">Timeline</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C9A84C]" />
              <select
                value={timelineMonths}
                onChange={e => setTimelineMonths(parseInt(e.target.value))}
                className="w-full bg-[#0A0A0F] border border-[rgba(255,255,255,0.06)] rounded-xl py-4 pl-12 pr-4 text-[#F0EFE9] focus:outline-none focus:border-[rgba(201,168,76,0.5)] appearance-none"
              >
                <option value={3}>3 Months</option>
                <option value={6}>6 Months</option>
                <option value={12}>12 Months</option>
                <option value={18}>18 Months</option>
                <option value={24}>24 Months</option>
              </select>
            </div>
          </div>

          <GoldButton onClick={handleGenerate} disabled={isPending} className="py-4 px-8 w-full md:w-auto mt-4 md:mt-0">
            {isPending ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : "Generate Plan"}
          </GoldButton>
        </div>
      </GlassCard>

      {roadmap && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
          
          {/* Progress Header */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-[#111118] border border-[rgba(255,255,255,0.06)] rounded-2xl p-6">
            <div className="flex-1 w-full">
              <div className="flex justify-between mb-2">
                <span className="text-[#F0EFE9] font-semibold">Overall Progress</span>
                <span className="text-[#C9A84C] font-bold">{Math.round(roadmap.overallProgress || 0)}%</span>
              </div>
              <div className="w-full h-3 bg-[#0A0A0F] rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: `${roadmap.overallProgress || 0}%` }} 
                  className="h-full bg-gradient-to-r from-[#C9A84C] to-[#E8C96A]" 
                />
              </div>
            </div>
            {roadmap.successPrediction && (
              <div className="md:w-1/3 text-sm text-[#7A7A8C] italic px-4 border-l border-[rgba(255,255,255,0.06)]">
                "{roadmap.successPrediction}"
              </div>
            )}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Left Col: Skill Radar & Focus */}
            <div className="lg:col-span-1 space-y-8">
              {radarDataList.length > 0 && (
                <GlassCard className="p-6">
                  <h3 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#C9A84C]" /> Skill Gap Radar
                  </h3>
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarDataList}>
                        <PolarGrid stroke="rgba(255,255,255,0.1)" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: "#7A7A8C", fontSize: 10 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: "#111118", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }} />
                        <Radar name="Current Skills" dataKey="A" stroke="#C9A84C" fill="#C9A84C" fillOpacity={0.5} />
                        <Radar name="Target Skills" dataKey="B" stroke="#4a4a5c" fill="#4a4a5c" fillOpacity={0.3} />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </GlassCard>
              )}

              {roadmap.weeklyFocusNow && roadmap.weeklyFocusNow.length > 0 && (
                <GlassCard className="p-6 bg-gradient-to-b from-[#111118] to-[rgba(201,168,76,0.05)] border-[rgba(201,168,76,0.2)]">
                  <h3 className="font-display text-xl font-bold mb-4 text-[#F0EFE9]">This Week's Focus</h3>
                  <ul className="space-y-3 text-sm">
                    {roadmap.weeklyFocusNow.map((focus, i) => (
                      <li key={i} className="flex gap-3 text-[#C8C7C0]">
                        <span className="text-[#C9A84C] shrink-0 font-bold">{i + 1}.</span> {focus}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              )}
            </div>

            {/* Right Col: Timeline & Gaps */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Phases */}
              <GlassCard className="p-6 md:p-8">
                <h3 className="font-display text-2xl font-bold mb-8">Roadmap Timeline</h3>
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[rgba(201,168,76,0.3)] before:to-transparent">
                  {roadmapSteps.map((step, idx) => (
                    <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#C9A84C] bg-[#111118] text-[#C9A84C] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(201,168,76,0.2)] z-10">
                        {step.phase}
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl bg-[#0A0A0F] border border-[rgba(255,255,255,0.06)] group-hover:border-[rgba(201,168,76,0.4)] transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-[#F0EFE9] text-lg">{step.title}</h4>
                          <span className="text-xs font-semibold text-[#7A7A8C] bg-[#111118] py-1 px-2 rounded-md">{step.durationWeeks} Weeks</span>
                        </div>
                        <p className="text-sm text-[#C8C7C0] mb-3 italic">{step.milestone}</p>
                        <div className="flex flex-wrap gap-2">
                          {step.skills?.map(skill => (
                            <span key={skill} className="text-xs bg-[rgba(255,255,255,0.05)] text-[#7a7a8c] py-1 px-2 rounded-md">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              {/* Skills Detail */}
              <GlassCard className="p-6 md:p-8">
                <h3 className="font-display text-2xl font-bold mb-6">Skill Gaps Detail</h3>
                <div className="grid gap-4">
                  {skillGaps.map((gap, i) => {
                    const isDone = completedSkills.includes(gap.skill);
                    const pColor = PRIORITY_COLORS[gap.priority] || "text-gray-400 bg-gray-500/10 border-gray-500/20";
                    return (
                      <div key={i} className={`p-5 rounded-xl border transition-all duration-300 ${isDone ? 'bg-emerald-500/5 border-emerald-500/20 opacity-70' : 'bg-[#0A0A0F] border-[rgba(255,255,255,0.06)]'}`}>
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <h4 className={`font-bold text-lg ${isDone ? 'text-emerald-400 line-through' : 'text-[#F0EFE9]'}`}>
                                {gap.skill}
                              </h4>
                              {!isDone && (
                                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${pColor}`}>
                                  {gap.priority}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-[#7A7A8C]">{gap.whyNeeded}</p>
                          </div>
                          
                          <button
                            onClick={() => handleToggleSkill(gap.skill)}
                            className={`shrink-0 p-2 rounded-full border transition-colors ${isDone ? 'text-emerald-400 border-emerald-400 bg-emerald-400/10' : 'text-[#7A7A8C] border-[rgba(255,255,255,0.2)] hover:text-[#C9A84C] hover:border-[#C9A84C]'}`}
                            title={isDone ? "Mark as incomplete" : "Mark as completed"}
                          >
                            {isDone ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                          </button>
                        </div>
                        
                        {!isDone && (
                          <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-[rgba(255,255,255,0.04)] text-sm">
                            <div className="text-[#7A7A8C]">
                              <span className="font-semibold text-[#8a8a9c]">{gap.currentLevel}</span> → <span className="font-semibold text-[#C8C7C0]">{gap.targetLevel}</span>
                            </div>
                            <div className="text-[#7A7A8C] flex items-center gap-1 before:content-['•'] before:mr-3 before:text-[#4A4A5C]">
                              <Calendar className="w-4 h-4" /> ~{gap.estimatedWeeks} weeks
                            </div>
                            {gap.freeResources?.length > 0 && (
                              <div className="flex items-center gap-2 before:content-['•'] before:mr-2 before:text-[#4A4A5C]">
                                {gap.freeResources.map((res, j) => (
                                  <a key={j} href={res.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[#C9A84C] hover:underline text-xs bg-[rgba(201,168,76,0.1)] px-2 py-1 rounded-md">
                                    {res.title} <ExternalLink className="w-3 h-3" />
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </GlassCard>

            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
