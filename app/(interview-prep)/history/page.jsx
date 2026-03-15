"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import { motion } from "motion/react";

export default function InterviewHistoryPage() {
  const [interviews, setInterviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const getMyInterviews = async () => {
      try {
        const result = await axios.get("/api/interview/get-interview");
        setInterviews(result.data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    void getMyInterviews();
  }, []);

  return (
    <div className="min-h-screen bg-background relative pt-32 pb-20">
      <div className="grid-background" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-12 flex items-start gap-6 max-w-4xl">
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => router.push("/agent")}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 shadow-2xl transition"
          >
            <FaArrowLeft className="text-white" />
          </motion.button>
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-tight">
              Interview <span className="text-emerald-500">History</span>
            </h1>
            <p className="text-slate-500 mt-2 font-medium">
              A comprehensive record of your technical evolution and AI feedback.
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Syncing history...</p>
          </div>
        ) : interviews.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card/40 backdrop-blur-3xl p-16 rounded-[48px] border border-white/5 text-center shadow-2xl"
          >
            <p className="text-slate-400 text-lg font-medium">
              No tactical simulations found in vault. Start your first session to begin tracking.
            </p>
            <button 
              onClick={() => router.push("/agent")}
              className="mt-8 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-2xl font-black transition shadow-xl shadow-emerald-900/10"
            >
              Start Practice Session
            </button>
          </motion.div>
        ) : (
          <div className="grid gap-6 max-w-4xl">
            {interviews.map((item, index) => (
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                key={item.id}
                type="button"
                onClick={() => router.push(`/report/${item.id}`)}
                className="group bg-card/20 backdrop-blur-xl p-8 rounded-[40px] border border-white/5 shadow-xl hover:shadow-emerald-500/5 hover:-translate-y-1 transition-all duration-500 cursor-pointer text-left relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700" />
                
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 relative z-10">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3 text-emerald-500">
                       <div className="bg-emerald-500/20 h-0.5 w-6 rounded-full" />
                       <span className="text-[10px] font-black uppercase tracking-[3px]">{item.mode} SESSION</span>
                    </div>
                    <h3 className="text-2xl font-black text-white tracking-tight group-hover:text-emerald-400 transition-colors">
                      {item.role}
                    </h3>
                    <div className="flex items-center gap-4 mt-4">
                        <p className="text-slate-500 text-sm font-bold bg-white/5 px-3 py-1 rounded-lg border border-white/5">
                          {item.experience}
                        </p>
                        <p className="text-xs text-slate-600 font-bold uppercase tracking-widest">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-8 border-l border-white/5 pl-8 md:min-w-[180px] justify-between md:justify-end">
                    <div className="text-right">
                      <p className="text-3xl font-black text-emerald-500 tracking-tighter">
                        {item.finalScore || 0}<span className="text-xs text-slate-600 ml-0.5"> / 10</span>
                      </p>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Composite Score</p>
                    </div>
                    <span
                      className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-inner ${
                        item.status === "completed"
                          ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                          : "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

