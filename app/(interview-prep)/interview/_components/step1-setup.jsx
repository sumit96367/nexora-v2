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
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex items-center justify-center bg-transparent px-4 relative z-10"
    >
      <div className="w-full max-w-6xl bg-card/40 backdrop-blur-2xl rounded-[40px] border border-white/5 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] grid md:grid-cols-2 overflow-hidden">
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="relative bg-gradient-to-br from-emerald-500/5 to-teal-500/5 p-12 flex flex-col justify-center border-r border-white/5"
        >
          <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-8 border border-emerald-500/20 shadow-inner">
            <BsStars className="text-emerald-500 text-3xl" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight tracking-tighter">
            Prepare Your <br /> 
            <span className="text-emerald-500">Global Edge</span>
          </h2>
          <p className="text-slate-400 text-lg mb-10 font-medium">
            Practice real high-stakes interview scenarios powered by advanced AI. 
            Calibrate your presence, refine your technical answers.
          </p>
          <div className="space-y-4">
            {[
              {
                icon: <FaUserTie className="text-emerald-500 text-xl" />,
                text: "Context-Aware Questions",
              },
              {
                icon: <FaMicrophoneAlt className="text-emerald-500 text-xl" />,
                text: "Live Voice Interaction",
              },
              {
                icon: <FaChartLine className="text-emerald-500 text-xl" />,
                text: "Precision Analytics",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ x: 10, backgroundColor: "rgba(16,185,129,0.05)" }}
                className="flex items-center space-x-4 bg-white/5 p-5 rounded-2xl border border-white/5 transition-all cursor-default"
              >
                <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                   {item.icon}
                </div>
                <span className="text-slate-200 font-bold tracking-tight">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="p-12 lg:p-16 bg-transparent"
        >
          <h2 className="text-3xl font-black text-white mb-10 tracking-tight">
            Interview Setup
          </h2>

          <div className="space-y-8">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Target Role</label>
              <div className="relative group">
                <FaUserTie className="absolute top-1/2 -translate-y-1/2 left-5 text-slate-500 group-focus-within:text-emerald-500 transition-colors" />
                <input
                  type="text"
                  placeholder="e.g. Senior Frontend Engineer"
                  className="w-full pl-14 pr-4 py-4 bg-slate-900/50 border border-white/10 rounded-2xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none text-white transition-all font-medium"
                  onChange={(e) => setRole(e.target.value)}
                  value={role}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Work Experience</label>
              <div className="relative group">
                <FaBriefcase className="absolute top-1/2 -translate-y-1/2 left-5 text-slate-500 group-focus-within:text-emerald-500 transition-colors" />
                <input
                  type="text"
                  placeholder="e.g. 5+ years"
                  className="w-full pl-14 pr-4 py-4 bg-slate-900/50 border border-white/10 rounded-2xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none text-white transition-all font-medium"
                  onChange={(e) => setExperience(e.target.value)}
                  value={experience}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Session Mode</label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="w-full py-4 px-6 bg-slate-900/50 border border-white/10 rounded-2xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none text-white transition-all font-bold appearance-none relative cursor-pointer"
              >
                <option value="Technical" className="bg-slate-900">Deep Technical Scan</option>
                <option value="HR" className="bg-slate-900">HR & Behavioral Fit</option>
              </select>
            </div>

            {!analysisDone && (
              <motion.div
                whileHover={{ scale: 1.01, backgroundColor: "rgba(16,185,129,0.05)", borderColor: "rgba(16,185,129,0.3)" }}
                onClick={() => document.getElementById("resumeUpload")?.click()}
                className="border-2 border-dashed border-white/10 bg-white/5 rounded-[32px] p-10 text-center cursor-pointer hover:border-emerald-500 transition-all group"
              >
                <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-500/20 group-hover:scale-110 transition-transform shadow-inner">
                   <FaFileUpload className="text-3xl text-emerald-500" />
                </div>
                <input
                  type="file"
                  accept="application/pdf"
                  id="resumeUpload"
                  className="hidden"
                  onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                />
                <p className="text-white font-black text-lg">
                  {resumeFile
                    ? resumeFile.name
                    : "Upload Technical Resume"}
                </p>
                <p className="text-slate-500 text-sm mt-1 font-medium italic">Personalize the AI questions (Optional)</p>

                {resumeFile && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      void handleUploadResume();
                    }}
                    className="mt-6 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-xl shadow-emerald-900/20"
                  >
                    {analyzing ? (
                        <div className="flex items-center gap-2">
                           <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                           Analyzing...
                        </div>
                    ) : "Process Resume"}
                  </motion.button>
                )}
              </motion.div>
            )}

            {analysisDone && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-500/5 border border-emerald-500/20 rounded-3xl p-6 space-y-4 shadow-inner backdrop-blur-sm"
              >
                <div className="flex items-center gap-2 mb-2">
                   <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                   <h3 className="text-sm font-black uppercase tracking-widest text-emerald-500">
                    AI Context Synced
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {projects.length > 0 && (
                      <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5">
                        <p className="text-[10px] font-black uppercase text-slate-500 mb-2">Projects</p>
                        <p className="text-xs text-slate-300 font-bold line-clamp-2">{projects.join(", ")}</p>
                      </div>
                    )}
                    {skills.length > 0 && (
                      <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5">
                         <p className="text-[10px] font-black uppercase text-slate-500 mb-2">Core Stack</p>
                         <p className="text-xs text-slate-300 font-bold line-clamp-2">{skills.join(", ")}</p>
                      </div>
                    )}
                </div>
              </motion.div>
            )}

            <motion.button
              onClick={() => void handleStart()}
              disabled={!role || !experience || loading}
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px -10px rgba(16,185,129,0.3)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full disabled:bg-slate-800 disabled:text-slate-500 bg-emerald-600 hover:bg-emerald-500 text-white h-16 rounded-[24px] text-xl font-black transition-all duration-300 flex items-center justify-center gap-3 active:scale-95"
            >
              {loading ? (
                <div className="flex items-center gap-3">
                   <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                   Initializing AI Agent...
                </div>
              ) : (
                <>
                  Generate Interview <BsArrowRight size={24} />
                </>
              )}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Step1Setup;

