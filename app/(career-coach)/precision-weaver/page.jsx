"use client";

import { useState, useTransition } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, Copy, Check, ChevronRight, TrendingUp, AlertTriangle, Loader2, FileText, Briefcase } from "lucide-react";
import { toast } from "sonner";
import { weaveResume } from "@/actions/precisionWeaver";
import { getResume } from "@/actions/resume";

const PRIORITY_BADGE = {
  Critical: "bg-red-500/20 text-red-400 border-red-500/30",
  Important: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  "Nice-to-have": "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

export default function PrecisionWeaverPage() {
  const [jd, setJd] = useState("");
  const [resume, setResume] = useState("");
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState("refined");
  const [copied, setCopied] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [loadingResume, setLoadingResume] = useState(false);

  async function importResume() {
    setLoadingResume(true);
    try {
      const r = await getResume();
      if (r?.content) { setResume(r.content); toast.success("Resume imported!"); }
      else toast.error("No saved resume found.");
    } catch { toast.error("Could not import resume."); }
    finally { setLoadingResume(false); }
  }

  function handleWeave() {
    if (!jd.trim() || !resume.trim()) {
      toast.error("Please fill both the Job Description and Resume fields.");
      return;
    }
    startTransition(async () => {
      const data = await weaveResume({ jobDescription: jd, resume });
      if (data.error) { toast.error(data.error); return; }
      setResult(data);
      setActiveTab("refined");
      toast.success("Resume optimized successfully!");
    });
  }

  function copyRefined() {
    if (!result?.refinedResume) return;
    navigator.clipboard.writeText(result.refinedResume);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  }

  const scoreDiff = result ? (result.atsScoreAfter - result.atsScoreBefore) : 0;

  return (
    <div className="min-h-screen bg-[#09090E] text-[#F0EFE9] pt-24 pb-32">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(201,168,76,0.25)] bg-[rgba(201,168,76,0.08)] px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-[#C9A84C] mb-6">
            <Zap className="w-3.5 h-3.5" /> AI Resume Optimizer
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F0EFE9] mb-4">
            Precision <span className="gold-gradient-text italic">Weaver</span>
          </h1>
          <p className="text-[#C8C7C0] max-w-2xl mx-auto text-lg">
            Paste a job description and your resume — our AI rewrites your bullet points to match the exact keywords, tone, and ATS requirements of the role.
          </p>
        </div>

        {/* Input Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* JD Input */}
          <div className="rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#111118] p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#C9A84C]" />
                <h2 className="font-semibold text-[#F0EFE9]">Job Description</h2>
              </div>
              <span className="text-xs text-[#7A7A8C]">{jd.length}/4000</span>
            </div>
            <textarea
              value={jd}
              onChange={(e) => setJd(e.target.value.slice(0, 4000))}
              placeholder="Paste the full job description here…"
              className="w-full h-64 bg-[#0A0A0F] border border-[rgba(255,255,255,0.06)] rounded-xl p-4 text-sm text-[#C8C7C0] resize-none focus:outline-none focus:border-[rgba(201,168,76,0.4)] placeholder:text-[#4A4A5C] transition-colors"
            />
          </div>

          {/* Resume Input */}
          <div className="rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#111118] p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#C9A84C]" />
                <h2 className="font-semibold text-[#F0EFE9]">Your Resume</h2>
              </div>
              <button
                onClick={importResume}
                disabled={loadingResume}
                className="text-xs text-[#C9A84C] hover:opacity-80 border border-[rgba(201,168,76,0.3)] rounded-full px-3 py-1 transition-opacity"
              >
                {loadingResume ? "Importing…" : "Import from Nexora"}
              </button>
            </div>
            <textarea
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              placeholder="Paste your current resume here, or click 'Import from Nexora'…"
              className="w-full h-64 bg-[#0A0A0F] border border-[rgba(255,255,255,0.06)] rounded-xl p-4 text-sm text-[#C8C7C0] resize-none focus:outline-none focus:border-[rgba(201,168,76,0.4)] placeholder:text-[#4A4A5C] transition-colors"
            />
          </div>
        </div>

        {/* CTA */}
        <div className="flex justify-center mb-12">
          <button
            onClick={handleWeave}
            disabled={isPending || !jd.trim() || !resume.trim()}
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-[#C9A84C] to-[#E8C96A] text-[#09090E] font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_30px_rgba(201,168,76,0.3)]"
          >
            {isPending ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing & Rewriting…</>
            ) : (
              <><Zap className="w-5 h-5" /> Weave & Optimize</>
            )}
          </button>
        </div>

        {/* Results Panel */}
        <AnimatePresence>
          {result && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {/* ATS Score Banner */}
              <div className="rounded-2xl border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.05)] p-8 text-center">
                <p className="text-sm uppercase tracking-widest text-[#7A7A8C] mb-3">ATS Match Score</p>
                <div className="flex items-center justify-center gap-6">
                  <div>
                    <span className="font-display text-4xl sm:text-6xl font-bold text-[#7A7A8C]">{result.atsScoreBefore}%</span>
                    <p className="text-xs text-[#7A7A8C] mt-1">Before</p>
                  </div>
                  <ChevronRight className="w-8 h-8 text-[#C9A84C]" />
                  <div>
                    <span className="font-display text-4xl sm:text-6xl font-bold text-[#C9A84C]">{result.atsScoreAfter}%</span>
                    <p className="text-xs text-[#C9A84C] mt-1">After</p>
                  </div>
                  <div className="rounded-full bg-emerald-500/10 border border-emerald-500/30 px-4 py-2">
                    <span className="text-emerald-400 font-bold text-xl">+{scoreDiff}pts</span>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-2 bg-[#111118] rounded-2xl p-2 border border-[rgba(255,255,255,0.06)]">
                {[
                  { key: "refined", label: "Refined Resume" },
                  { key: "ats", label: "ATS Report" },
                  { key: "changes", label: "Key Changes" },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      activeTab === tab.key
                        ? "bg-[rgba(201,168,76,0.15)] text-[#C9A84C] border border-[rgba(201,168,76,0.3)]"
                        : "text-[#7A7A8C] hover:text-[#C8C7C0]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#111118] p-6 sm:p-8">
                {activeTab === "refined" && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-display text-xl font-bold">Optimized Resume</h3>
                      <button
                        onClick={copyRefined}
                        className="inline-flex items-center gap-2 rounded-full border border-[rgba(201,168,76,0.3)] px-4 py-2 text-sm text-[#C9A84C] hover:bg-[rgba(201,168,76,0.08)] transition-colors"
                      >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copied ? "Copied!" : "Copy"}
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap text-sm text-[#C8C7C0] font-mono leading-relaxed bg-[#0A0A0F] rounded-xl p-4 max-h-[500px] overflow-y-auto">
                      {result.refinedResume}
                    </pre>
                  </div>
                )}

                {activeTab === "ats" && (
                  <div className="space-y-6">
                    <h3 className="font-display text-xl font-bold mb-4">Keyword Coverage Report</h3>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <p className="text-sm font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                          <Check className="w-4 h-4" /> Matched Keywords ({result.matchedKeywords?.length || 0})
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {(result.matchedKeywords || []).map((kw) => (
                            <span key={kw} className="px-2.5 py-1 rounded-full text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">{kw}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-red-400 mb-3 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" /> Still Missing ({result.missingKeywords?.length || 0})
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {(result.missingKeywords || []).map((kw) => (
                            <span key={kw} className="px-2.5 py-1 rounded-full text-xs bg-red-500/10 border border-red-500/20 text-red-400">{kw}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "changes" && (
                  <div>
                    <h3 className="font-display text-xl font-bold mb-6">Key Changes Made</h3>
                    {(result.changes || []).length === 0 ? (
                      <p className="text-[#7A7A8C] text-sm">No detailed changes available for this refinement.</p>
                    ) : (
                      <div className="space-y-4">
                        {(result.changes || []).map((change, i) => (
                          <div key={i} className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#0A0A0F] p-5">
                            <p className="text-xs uppercase tracking-widest text-[#C9A84C] mb-2">Change {i + 1}</p>
                            {change.original && (
                              <p className="text-sm text-[#7A7A8C] line-through mb-1">{change.original}</p>
                            )}
                            {change.rewritten && (
                              <p className="text-sm text-[#C8C7C0] mb-3">{change.rewritten}</p>
                            )}
                            {change.reason && (
                              <p className="text-xs text-[#C9A84C] italic">Why: {change.reason}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
