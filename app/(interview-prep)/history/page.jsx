"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import { motion } from "motion/react";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldBadge } from "@/components/ui/gold-badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { GoldButton } from "@/components/ui/gold-button";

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
    <div className="min-h-screen bg-[#09090E] relative pt-24 pb-20">
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="mb-12 flex flex-col md:flex-row items-start md:items-center gap-6 max-w-5xl">
          <button
            onClick={() => router.push("/agent")}
            className="w-12 h-12 flex items-center justify-center rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)] text-[#7A7A8C] hover:text-[#C9A84C] hover:border-[#C9A84C] hover:bg-[rgba(201,168,76,0.1)] transition-all shrink-0"
          >
            <FaArrowLeft />
          </button>
          <SectionHeading 
            title="Interview History" 
            subtitle="A comprehensive record of your technical evolution and AI feedback."
            center={false}
          />
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-6 max-w-5xl">
            <div className="w-12 h-12 border-2 border-[rgba(201,168,76,0.3)] border-t-[#C9A84C] rounded-full animate-spin" />
            <p className="text-label-caps text-[#7A7A8C]">Syncing history...</p>
          </div>
        ) : interviews.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl"
          >
            <GlassCard hover={false} className="p-16 text-center flex flex-col items-center">
              <p className="text-[#C8C7C0] text-lg font-medium mb-8">
                No tactical simulations found in vault. Start your first session to begin tracking.
              </p>
              <GoldButton onClick={() => router.push("/agent")}>
                Start Practice Session
              </GoldButton>
            </GlassCard>
          </motion.div>
        ) : (
          <div className="grid gap-6 max-w-5xl">
            {interviews.map((item, index) => (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                key={item.id}
                type="button"
                onClick={() => router.push(`/report/${item.id}`)}
                className="w-full text-left"
              >
                <GlassCard className="p-8 group relative overflow-hidden">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 relative z-10">
                    <div className="flex-1">
                      <GoldBadge className="mb-4">{item.mode} SESSION</GoldBadge>
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F0EFE9] group-hover:text-[#C9A84C] transition-colors leading-tight">
                        {item.role}
                      </h3>
                      <div className="flex items-center gap-4 mt-4">
                          <p className="text-[#C8C7C0] text-sm font-medium bg-[rgba(255,255,255,0.03)] px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.06)]">
                            {item.experience}
                          </p>
                          <p className="text-label-caps text-[#7A7A8C]">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-8 md:border-l border-[rgba(255,255,255,0.06)] md:pl-8 justify-between md:justify-end shrink-0">
                      <div className="text-right">
                        <p className="font-display text-4xl font-bold text-[#C9A84C]">
                          {item.finalScore || 0}<span className="text-xl text-[#7A7A8C] ml-1 font-normal">/ 10</span>
                        </p>
                        <p className="text-label-caps text-[#7A7A8C] mt-2">Composite Score</p>
                      </div>
                      <span
                        className={`px-4 py-2 rounded-full text-[0.65rem] font-bold uppercase tracking-widest ${
                          item.status === "completed"
                            ? "bg-[rgba(201,168,76,0.1)] text-[#C9A84C] border border-[rgba(201,168,76,0.3)]"
                            : "bg-[rgba(255,255,255,0.05)] text-[#C8C7C0] border border-[rgba(255,255,255,0.1)]"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
