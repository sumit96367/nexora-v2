"use client";

import { useState, useTransition } from "react";
import { optimizeLinkedIn } from "@/actions/linkedinOptimizer";
import { toast } from "sonner";
import { Loader2, Linkedin, Zap, Check, Upload, Award, Target, MessageSquare } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldButton } from "@/components/ui/gold-button";
import { motion, AnimatePresence } from "motion/react";

export default function LinkedInOptimizerPage() {
  const [targetRole, setTargetRole] = useState("");
  const [headline, setHeadline] = useState("");
  const [about, setAbout] = useState("");
  const [experience, setExperience] = useState("");
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState("optimized");
  const [isPending, startTransition] = useTransition();

  const handleOptimize = () => {
    if (!targetRole) {
      toast.error("Target role is required");
      return;
    }
    startTransition(async () => {
      const res = await optimizeLinkedIn({ headline, about, experience, targetRole });
      if (res.error) {
        toast.error(res.error);
        return;
      }
      setResult(res.result);
      setActiveTab("optimized");
      toast.success("Profile optimized!");
    });
  };

  const copySection = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-[#09090E] text-[#F0EFE9] pt-24 pb-32">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={<><Linkedin className="w-4 h-4 inline mr-1" /> Profile Optimizer</>}
          title="LinkedIn Optimizer"
          subtitle="Transform your LinkedIn profile to attract recruiters and land interviews."
        />

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Form */}
          <GlassCard className="p-6 md:p-8 space-y-6">
            <div>
              <label className="text-sm font-semibold uppercase tracking-wider text-[#7A7A8C] mb-2 block">
                Target Role
              </label>
              <div className="relative">
                <Target className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C9A84C]" />
                <input
                  value={targetRole}
                  onChange={e => setTargetRole(e.target.value)}
                  placeholder="e.g. Senior Product Manager"
                  className="w-full bg-[#0A0A0F] border border-[rgba(255,255,255,0.06)] rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-[rgba(201,168,76,0.5)]"
                />
              </div>
            </div>
            
            <div>
              <label className="text-sm font-semibold uppercase tracking-wider text-[#7A7A8C] mb-2 block">
                Current Headline
              </label>
              <textarea
                value={headline}
                onChange={e => setHeadline(e.target.value)}
                placeholder="Paste your current headline..."
                className="w-full h-20 bg-[#0A0A0F] border border-[rgba(255,255,255,0.06)] rounded-xl p-4 text-sm resize-none focus:outline-none focus:border-[rgba(201,168,76,0.5)]"
              />
            </div>

            <div>
              <label className="text-sm font-semibold uppercase tracking-wider text-[#7A7A8C] mb-2 block">
                About / Summary
              </label>
              <textarea
                value={about}
                onChange={e => setAbout(e.target.value)}
                placeholder="Paste your 'About' section..."
                className="w-full h-32 bg-[#0A0A0F] border border-[rgba(255,255,255,0.06)] rounded-xl p-4 text-sm resize-none focus:outline-none focus:border-[rgba(201,168,76,0.5)]"
              />
            </div>

            <div>
              <label className="text-sm font-semibold uppercase tracking-wider text-[#7A7A8C] mb-2 block">
                Experience Bullets
              </label>
              <textarea
                value={experience}
                onChange={e => setExperience(e.target.value)}
                placeholder="Paste 1-2 recent roles..."
                className="w-full h-32 bg-[#0A0A0F] border border-[rgba(255,255,255,0.06)] rounded-xl p-4 text-sm resize-none focus:outline-none focus:border-[rgba(201,168,76,0.5)]"
              />
            </div>

            <GoldButton onClick={handleOptimize} disabled={isPending || !targetRole} className="w-full py-4 text-lg">
              {isPending ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : <><Zap className="w-5 h-5 mr-2" /> Optimize Profile</>}
            </GoldButton>
          </GlassCard>

          {/* Results */}
          <div>
            {!result ? (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-[rgba(255,255,255,0.05)] bg-[#111118]/50">
                <div className="w-16 h-16 rounded-full bg-[rgba(201,168,76,0.1)] flex items-center justify-center mb-4 text-[#C9A84C]">
                  <Linkedin className="w-8 h-8" />
                </div>
                <h3 className="font-display font-medium text-[#F0EFE9] text-xl mb-2">Recruiter Magnet</h3>
                <p className="text-sm text-[#7A7A8C] max-w-xs mx-auto">Fill out your details and let AI rebuild your profile to rank higher in recruiter searches.</p>
              </div>
            ) : (
              <GlassCard className="h-full flex flex-col">
                <div className="flex gap-2 p-4 border-b border-[rgba(255,255,255,0.06)]">
                  {["optimized", "score", "tips"].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-all ${activeTab === tab ? 'bg-[rgba(201,168,76,0.15)] text-[#C9A84C] border border-[rgba(201,168,76,0.3)]' : 'text-[#7A7A8C] hover:text-[#C8C7C0]'}`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="p-6 flex-1 overflow-y-auto max-h-[600px]">
                  {activeTab === "optimized" && (
                    <div className="space-y-6">
                      {["headline", "about", "experience"].map(sec => {
                        const data = result[sec];
                        if (!data?.optimized) return null;
                        return (
                          <div key={sec} className="border border-[rgba(201,168,76,0.3)] bg-[#0A0A0F] rounded-xl p-5 relative group">
                            <div className="flex justify-between items-center mb-3">
                              <h4 className="capitalize font-display font-bold text-[#C9A84C]">{sec}</h4>
                              <button onClick={() => copySection(data.optimized)} className="text-xs text-[#7A7A8C] hover:text-[#C8C7C0] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Check className="w-3 h-3" /> Copy
                              </button>
                            </div>
                            <pre className="whitespace-pre-wrap font-sans text-sm text-[#F0EFE9]">{data.optimized}</pre>
                            {data.improvements?.length > 0 && (
                              <div className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.05)]">
                                <p className="text-[10px] uppercase font-bold text-[#7A7A8C] mb-2">Why this works</p>
                                <ul className="text-xs text-[#C8C7C0] space-y-1">
                                  {data.improvements.map((imp, i) => <li key={i}>• {imp}</li>)}
                                </ul>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {activeTab === "score" && (
                    <div className="space-y-8 text-center pt-8">
                      <div>
                        <span className="font-display text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#C9A84C] to-[#E8C96A]">{result.overallScore}</span>
                        <p className="text-sm font-bold uppercase tracking-widest text-[#7A7A8C] mt-2">Profile Strength</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-left">
                        {Object.entries(result.scoreBreakdown || {}).map(([key, val]) => (
                          <div key={key} className="bg-[#0A0A0F] p-4 rounded-xl border border-[rgba(255,255,255,0.06)]">
                            <span className="block text-xs text-[#7A7A8C] uppercase font-bold tracking-wider mb-1">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                            <div className="flex justify-between items-end">
                              <span className="text-lg font-bold text-[#F0EFE9]">{val}/20</span>
                              <div className="w-1/2 h-1 bg-[#1A1A26] rounded-full overflow-hidden mb-1.5">
                                <motion.div initial={{ width: 0 }} animate={{ width: `${(val/20)*100}%` }} className="h-full bg-[#C9A84C]" />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "tips" && result.recruiterTips && (
                    <div className="space-y-4">
                      {result.recruiterTips.map((tip, i) => (
                        <div key={i} className="flex gap-4 items-start bg-[#0A0A0F] p-4 rounded-xl border border-[rgba(255,255,255,0.06)]">
                          <div className="shrink-0 w-8 h-8 rounded-full bg-[rgba(201,168,76,0.1)] flex items-center justify-center text-[#C9A84C]">
                            <Award className="w-4 h-4" />
                          </div>
                          <div>
                            <h5 className="font-bold text-[#F0EFE9] mb-1">{tip.title}</h5>
                            <p className="text-sm text-[#7A7A8C] mb-2">{tip.tip}</p>
                            <p className="text-xs text-[#C8C7C0] bg-[#111118] p-2 rounded italic border-l-2 border-[#C9A84C]">"Ex: {tip.example}"</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </GlassCard>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
