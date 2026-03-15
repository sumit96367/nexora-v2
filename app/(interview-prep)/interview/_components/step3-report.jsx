"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { FaArrowLeft, FaDownload } from "react-icons/fa";
import { BsCpu } from "react-icons/bs";
import { motion } from "motion/react";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Defs,
  LinearGradient,
} from "recharts";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldButton } from "@/components/ui/gold-button";
import { OutlineButton } from "@/components/ui/outline-button";
import { GoldBadge } from "@/components/ui/gold-badge";

function Step3Report({ report }) {
  const router = useRouter();

  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#09090E]">
        <div className="flex flex-col items-center gap-4">
           <div className="w-12 h-12 border-2 border-[rgba(201,168,76,0.3)] border-t-[#C9A84C] rounded-full animate-spin" />
           <p className="text-label-caps text-[#7A7A8C]">Generating AI Report...</p>
        </div>
      </div>
    );
  }

  const {
    finalScore = 0,
    confidence = 0,
    communication = 0,
    correctness = 0,
    questionWiseScore = [],
    userName = "Candidate",
  } = report;

  const questionScoreData = useMemo(
    () =>
      questionWiseScore.map((score, index) => ({
        name: `Q${index + 1}`,
        score: score.score || 0,
      })),
    [questionWiseScore]
  );

  const skills = [
    { label: "Confidence", value: confidence },
    { label: "Communication", value: communication },
    { label: "Technical Precision", value: correctness },
  ];

  let performanceText = "";
  let shortTagline = "";

  if (finalScore >= 8) {
    performanceText = "Professional Grade Result";
    shortTagline = "Exceptional clarity and structured responses.";
  } else if (finalScore >= 5) {
    performanceText = "Solid Candidate foundation";
    shortTagline = "Good technical grasp, refine articulation.";
  } else {
    performanceText = "Development Phase Required";
    shortTagline = "Focus on structured thinking and clarity.";
  }

  const score = finalScore;
  const percentage = (score / 10) * 100;

  const downloadPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;

    let currentY = 25;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(201, 168, 76); // Gold #C9A84C
    doc.text("AI Interview Performance Report", pageWidth / 2, currentY, {
      align: "center",
    });

    currentY += 5;

    doc.setDrawColor(201, 168, 76);
    doc.line(margin, currentY + 2, pageWidth - margin, currentY + 2);

    currentY += 15;

    doc.setFillColor(201, 168, 76, 0.1);
    doc.roundedRect(margin, currentY, contentWidth, 20, 2, 2, "F");

    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text(
      `Final Score: ${finalScore}/10`,
      pageWidth / 2,
      currentY + 12,
      { align: "center" }
    );

    currentY += 30;

    doc.setFillColor(249, 250, 251);
    doc.roundedRect(margin, currentY, contentWidth, 30, 2, 2, "F");

    doc.setFontSize(12);
    doc.text(`Confidence: ${confidence}`, margin + 10, currentY + 10);
    doc.text(`Communication: ${communication}`, margin + 10, currentY + 18);
    doc.text(`Precision: ${correctness}`, margin + 10, currentY + 26);

    currentY += 45;

    let advice = "";
    if (finalScore >= 8) {
      advice =
        "Excellent performance. Maintain confidence and structure. Continue refining clarity and supporting answers with strong real-world examples.";
    } else if (finalScore >= 5) {
      advice =
        "Good foundation shown. Improve clarity and structure. Practice delivering concise, confident answers with stronger supporting examples.";
    } else {
      advice =
        "Significant improvement required. Focus on structured thinking, clarity, and confident delivery. Practice answering aloud regularly.";
    }

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(220);
    doc.roundedRect(margin, currentY, contentWidth, 35, 2, 2);

    doc.setFont("helvetica", "bold");
    doc.text("Professional Advice", margin + 10, currentY + 10);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    const splitAdvice = doc.splitTextToSize(advice, contentWidth - 20);
    doc.text(splitAdvice, margin + 10, currentY + 20);

    currentY += 50;

    autoTable(doc, {
      startY: currentY,
      margin: { left: margin, right: margin },
      head: [["#", "Question", "Score", "Feedback"]],
      body: questionWiseScore.map((q, i) => [
        `${i + 1}`,
        q.question,
        `${q.score}/10`,
        q.feedback,
      ]),
      styles: {
        fontSize: 9,
        cellPadding: 5,
        valign: "top",
      },
      headStyles: {
        fillColor: [30, 30, 35],
        textColor: 255,
        halign: "center",
      },
      columnStyles: {
        0: { cellWidth: 10, halign: "center" },
        1: { cellWidth: 55 },
        2: { cellWidth: 20, halign: "center" },
        3: { cellWidth: "auto" },
      },
    });

    doc.save(`Nexora_Report_${userName}_${new Date().toLocaleDateString()}.pdf`);
  };

  return (
    <div className="bg-[#09090E] px-4 md:px-6 lg:px-10 py-12 relative z-10 max-w-7xl mx-auto min-h-screen">
      <div className="mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <button
            onClick={() => router.push("/history")}
            className="w-12 h-12 flex items-center justify-center rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)] text-[#7A7A8C] hover:text-[#C9A84C] hover:border-[#C9A84C] hover:bg-[rgba(201,168,76,0.1)] transition-all shrink-0"
          >
            <FaArrowLeft className="w-5 h-5"/>
          </button>
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-[#F0EFE9] tracking-tight">
              Interview Analytics
            </h1>
            <p className="text-[#7A7A8C] mt-1 text-sm">
              Deep-dive performance insights for <span className="text-[#C8C7C0]">{userName}</span>
            </p>
          </div>
        </div>

        <GoldButton onClick={downloadPDF} className="gap-2 px-6">
          <FaDownload /> Export PDF
        </GoldButton>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="space-y-8">
          <GlassCard className="p-10 text-center">
            <h3 className="text-label-caps text-[#7A7A8C] mb-8 relative z-10">
              Composite Score
            </h3>
            <div className="relative w-36 h-36 mx-auto mb-8">
              <CircularProgressbar
                value={percentage}
                text={`${score}`}
                styles={buildStyles({
                  textSize: "24px",
                  pathColor: "#C9A84C",
                  textColor: "#F0EFE9",
                  trailColor: "rgba(255,255,255,0.05)",
                  strokeLinecap: "round",
                })}
              />
            </div>
            <p className="font-display text-[#F0EFE9] text-xl font-bold leading-tight mb-2">
              {performanceText}
            </p>
            <p className="text-[#7A7A8C] text-sm">
              {shortTagline}
            </p>
          </GlassCard>

          <GlassCard className="p-8">
            <h3 className="text-label-caps text-[#7A7A8C] mb-8">
              Skill Evaluation
            </h3>
            <div className="space-y-6">
              {skills.map((s, i) => (
                <div key={i} className="group">
                  <div className="flex justify-between mb-2 items-end">
                    <span className="text-sm font-semibold text-[#C8C7C0] tracking-wide">{s.label}</span>
                    <span className="font-display font-bold text-[#C9A84C] text-[1.125rem] leading-none">
                      {s.value}<span className="text-xs text-[#7A7A8C] ml-1 font-sans">/ 10</span>
                    </span>
                  </div>
                  <div className="bg-[rgba(255,255,255,0.05)] h-1.5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${s.value * 10}%` }}
                      transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                      className="bg-gradient-to-r from-[#C9A84C] to-[#E8C96A] h-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-8">
          <GlassCard className="p-8 pb-4">
            <h3 className="text-label-caps text-[#7A7A8C] mb-8">
              Trajectory Graph
            </h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={questionScoreData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#C9A84C" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#7A7A8C" 
                    fontSize={11} 
                    axisLine={false} 
                    tickLine={false}
                    dy={10}
                  />
                  <YAxis 
                    domain={[0, 10]} 
                    stroke="#7A7A8C" 
                    fontSize={11} 
                    axisLine={false} 
                    tickLine={false} 
                  />
                  <Tooltip 
                    contentStyle={{ 
                        backgroundColor: '#111119', 
                        borderColor: 'rgba(255,255,255,0.08)', 
                        borderRadius: '0.75rem',
                        color: '#F0EFE9',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                        padding: '12px'
                    }} 
                    itemStyle={{ color: '#C9A84C' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#C9A84C"
                    fillOpacity={1}
                    fill="url(#colorScore)"
                    strokeWidth={3}
                    animationDuration={1500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <div className="space-y-6 pt-4">
            <h3 className="font-display text-2xl font-bold text-[#F0EFE9] tracking-tight">
              Question Breakdown
            </h3>
            
            <div className="grid gap-6">
              {questionWiseScore.map((q, i) => (
                <GlassCard key={i} hover={false} className="p-8">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 border-b border-[rgba(255,255,255,0.06)] pb-6 mb-6">
                    <div className="flex-1">
                      <GoldBadge className="mb-3">Scenario {i + 1}</GoldBadge>
                      <p className="font-display text-xl font-bold text-[#F0EFE9] leading-snug tracking-tight">
                        {q.question || "Strategic context required"}
                      </p>
                    </div>

                    <div className="bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] rounded-2xl px-5 py-3 shrink-0 flex items-center justify-center text-center max-h-14">
                      <span className="font-display text-xl font-bold text-[#C9A84C]">{q.score ?? 0}</span>
                      <span className="text-xs text-[#7A7A8C] ml-1 mt-0.5">/ 10</span>
                    </div>
                  </div>

                  <div className="bg-[#1A1A26] border border-[rgba(255,255,255,0.05)] p-6 rounded-2xl relative overflow-hidden">
                    <p className="text-label-caps text-[#C9A84C] mb-3 flex items-center gap-2">
                       <BsCpu className="w-3.5 h-3.5" /> AI Feedback
                    </p>
                    <p className="text-[#C8C7C0] text-sm leading-relaxed font-serif italic relative z-10">
                      &ldquo;{q.feedback && q.feedback.trim() !== ""
                        ? q.feedback
                        : "Insight extraction in progress..."}&rdquo;
                    </p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Step3Report;
