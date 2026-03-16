"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  FaUserTie,
  FaBriefcase,
  FaFileUpload,
  FaMicrophoneAlt,
  FaChartLine,
} from "react-icons/fa";
import { BsArrowRight, BsStars } from "react-icons/bs";
import axios from "axios";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldButton } from "@/components/ui/gold-button";
import { toast } from "sonner";

function Step1Setup({ onStart }) {
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [mode, setMode] = useState("Technical");
  const [resumeFile, setResumeFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [resumeText, setResumeText] = useState("");
  const [analysisDone, setAnalysisDone] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const handleUploadResume = async () => {
    if (!resumeFile || analyzing) return;
    setAnalyzing(true);

    const formdata = new FormData();
    formdata.append("resume", resumeFile);

    try {
      const result = await axios.post("/api/interview/resume", formdata);
      setRole(result.data.role || "");
      setExperience(result.data.experience || "");
      setProjects(result.data.projects || []);
      setSkills(result.data.skills || []);
      setResumeText(result.data.resumeText || "");
      setAnalysisDone(true);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to parse resume.");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleStart = async () => {
    setLoading(true);
    try {
      const result = await axios.post("/api/interview/generate-questions", {
        role,
        experience,
        mode,
        resumeText,
        projects,
        skills,
      });
      onStart(result.data);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "An error occurred during setup.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex items-center justify-center p-4 relative z-10 min-h-[85vh] w-full"
    >
      <GlassCard hover={false} className="w-full max-w-6xl p-0 overflow-hidden flex flex-col md:flex-row shadow-2xl">
        <div className="relative bg-[#1A1A26]/50 p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-[rgba(255,255,255,0.06)] md:w-1/2">
          <div className="w-16 h-16 bg-[rgba(201,168,76,0.1)] rounded-2xl flex items-center justify-center mb-8 border border-[rgba(201,168,76,0.2)]">
            <BsStars className="text-[#C9A84C] text-3xl" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F0EFE9] mb-6 leading-tight tracking-tight">
            Prepare Your <br /> 
            <span className="gold-gradient-text italic">Global Edge</span>
          </h2>
          <p className="text-[#C8C7C0] text-lg mb-10 leading-relaxed">
            Practice real high-stakes interview scenarios powered by advanced AI. 
            Calibrate your presence, refine your technical answers.
          </p>
          <div className="space-y-4">
            {[
              {
                icon: <FaUserTie className="text-[#C9A84C] text-xl" />,
                text: "Context-Aware Questions",
              },
              {
                icon: <FaMicrophoneAlt className="text-[#C9A84C] text-xl" />,
                text: "Live Voice Interaction",
              },
              {
                icon: <FaChartLine className="text-[#C9A84C] text-xl" />,
                text: "Precision Analytics",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 bg-[rgba(255,255,255,0.02)] p-5 rounded-2xl border border-[rgba(255,255,255,0.04)]"
              >
                <div className="w-10 h-10 bg-[rgba(201,168,76,0.1)] rounded-xl flex items-center justify-center">
                   {item.icon}
                </div>
                <span className="text-[#F0EFE9] font-semibold">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-10 lg:p-14 bg-[#111119] md:w-1/2 flex flex-col justify-center">
          <h2 className="font-display text-3xl font-bold text-[#F0EFE9] mb-8 tracking-tight">
            Interview Setup
          </h2>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-label-caps text-[#7A7A8C] ml-1">Target Role</label>
              <div className="relative group">
                <FaUserTie className="absolute top-1/2 -translate-y-1/2 left-4 text-[#7A7A8C] group-focus-within:text-[#C9A84C] transition-colors" />
                <input
                  type="text"
                  placeholder="e.g. Senior Frontend Engineer"
                  className="w-full pl-12 pr-4 py-3.5 bg-[#1A1A26] border border-[rgba(255,255,255,0.07)] rounded-xl focus:ring-1 focus:ring-[#C9A84C] focus:border-[#C9A84C] outline-none text-[#F0EFE9] transition-all placeholder:text-[rgba(255,255,255,0.2)]"
                  onChange={(e) => setRole(e.target.value)}
                  value={role}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-label-caps text-[#7A7A8C] ml-1">Work Experience</label>
              <div className="relative group">
                <FaBriefcase className="absolute top-1/2 -translate-y-1/2 left-4 text-[#7A7A8C] group-focus-within:text-[#C9A84C] transition-colors" />
                <input
                  type="text"
                  placeholder="e.g. 5+ years"
                  className="w-full pl-12 pr-4 py-3.5 bg-[#1A1A26] border border-[rgba(255,255,255,0.07)] rounded-xl focus:ring-1 focus:ring-[#C9A84C] focus:border-[#C9A84C] outline-none text-[#F0EFE9] transition-all placeholder:text-[rgba(255,255,255,0.2)]"
                  onChange={(e) => setExperience(e.target.value)}
                  value={experience}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-label-caps text-[#7A7A8C] ml-1">Session Mode</label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="w-full py-3.5 px-4 bg-[#1A1A26] border border-[rgba(255,255,255,0.07)] rounded-xl focus:ring-1 focus:ring-[#C9A84C] focus:border-[#C9A84C] outline-none text-[#F0EFE9] transition-all appearance-none cursor-pointer"
              >
                <option value="Technical" className="bg-[#1A1A26]">Deep Technical Scan</option>
                <option value="HR" className="bg-[#1A1A26]">HR & Behavioral Fit</option>
              </select>
            </div>

            {!analysisDone && (
              <div
                onClick={() => document.getElementById("resumeUpload")?.click()}
                className="border-2 border-dashed border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.02)] hover:bg-[rgba(201,168,76,0.02)] rounded-3xl p-8 text-center cursor-pointer hover:border-[#C9A84C] transition-all group mt-2"
              >
                <div className="w-14 h-14 bg-[rgba(201,168,76,0.1)] rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[rgba(201,168,76,0.2)] shadow-sm group-hover:scale-105 transition-transform">
                   <FaFileUpload className="text-2xl text-[#C9A84C]" />
                </div>
                <input
                  type="file"
                  accept="application/pdf"
                  id="resumeUpload"
                  className="hidden"
                  onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                />
                <p className="text-[#F0EFE9] font-bold text-md">
                  {resumeFile ? resumeFile.name : "Upload Technical Resume"}
                </p>
                <p className="text-[#7A7A8C] text-xs mt-1 italic">Personalize the AI questions (Optional)</p>

                {resumeFile && (
                  <div className="mt-6 flex justify-center">
                    <GoldButton
                      onClick={(e) => {
                        e.stopPropagation();
                        void handleUploadResume();
                      }}
                      className="py-2.5 px-6 rounded-xl"
                    >
                      {analyzing ? (
                          <div className="flex items-center gap-2">
                             <div className="w-4 h-4 border-2 border-[#09090E]/30 border-t-[#09090E] rounded-full animate-spin" />
                             Analyzing...
                          </div>
                      ) : "Process Resume"}
                    </GoldButton>
                  </div>
                )}
              </div>
            )}

            {analysisDone && (
              <div className="bg-[rgba(201,168,76,0.05)] border border-[rgba(201,168,76,0.2)] rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-2 mb-2">
                   <div className="w-2 h-2 bg-[#C9A84C] rounded-full animate-pulse" />
                   <h3 className="text-label-caps text-[#C9A84C] mb-0">
                    AI Context Synced
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {projects.length > 0 && (
                      <div className="bg-[#1A1A26] p-4 rounded-xl border border-[rgba(255,255,255,0.05)]">
                        <p className="text-label-caps text-[#7A7A8C] mb-1">Projects</p>
                        <p className="text-xs text-[#C8C7C0] font-semibold line-clamp-2">{projects.join(", ")}</p>
                      </div>
                    )}
                    {skills.length > 0 && (
                      <div className="bg-[#1A1A26] p-4 rounded-xl border border-[rgba(255,255,255,0.05)]">
                         <p className="text-label-caps text-[#7A7A8C] mb-1">Core Stack</p>
                         <p className="text-xs text-[#C8C7C0] font-semibold line-clamp-2">{skills.join(", ")}</p>
                      </div>
                    )}
                </div>
              </div>
            )}

            <div className="pt-4">
              <GoldButton
                onClick={() => void handleStart()}
                disabled={!role || !experience || loading}
                className="w-full py-4 text-base tracking-wide flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center gap-3">
                     <div className="w-5 h-5 border-2 border-[#09090E]/30 border-t-[#09090E] rounded-full animate-spin" />
                     Initializing AI Agent...
                  </div>
                ) : (
                  <>
                    Initialize Session <BsArrowRight size={20} />
                  </>
                )}
              </GoldButton>
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export default Step1Setup;
