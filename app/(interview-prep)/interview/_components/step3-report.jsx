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

function Step3Report({ report }) {
  const router = useRouter();

  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
           <div className="w-12 h-12 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
           <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">Generating AI Report...</p>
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
    doc.setTextColor(16, 185, 129); // Emerald-500
    doc.text("AI Interview Performance Report", pageWidth / 2, currentY, {
      align: "center",
    });

    currentY += 5;

    doc.setDrawColor(16, 185, 129);
    doc.line(margin, currentY + 2, pageWidth - margin, currentY + 2);

    currentY += 15;

    doc.setFillColor(16, 185, 129, 0.1);
    doc.roundedRect(margin, currentY, contentWidth, 20, 4, 4, "F");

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
    doc.roundedRect(margin, currentY, contentWidth, 30, 4, 4, "F");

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
    doc.roundedRect(margin, currentY, contentWidth, 35, 4, 4);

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
        fillColor: [16, 185, 129],
        textColor: 255,
        halign: "center",
      },
      columnStyles: {
        0: { cellWidth: 10, halign: "center" },
        1: { cellWidth: 55 },
        2: { cellWidth: 20, halign: "center" },
        3: { cellWidth: "auto" },
      },
      alternateRowStyles: {
        fillColor: [249, 250, 251],
      },
    });

    doc.save(`Nexora_Report_${userName}_${new Date().toLocaleDateString()}.pdf`);
  };

  return (
    <div className="min-h-screen bg-transparent px-4 sm:px-6 lg:px-10 py-12 relative z-10 max-w-7xl mx-auto">
      <div className="mb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="flex items-start gap-6">
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => router.push("/history")}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 shadow-2xl transition"
          >
            <FaArrowLeft className="text-white" />
          </motion.button>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tighter leading-tight">
              Interview <span className="text-emerald-500">Analytics</span>
            </h1>
            <p className="text-slate-500 mt-2 font-medium">
              Deep-dive performance insights for {userName}
            </p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(16,185,129,0.3)" }}
          whileTap={{ scale: 0.95 }}
          onClick={downloadPDF}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-[20px] shadow-2xl transition-all font-black flex items-center gap-3 w-fit"
        >
          <FaDownload /> Download PDF
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card/40 backdrop-blur-3xl rounded-[40px] border border-white/5 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] p-10 text-center group"
          >
            <h3 className="text-slate-500 mb-8 font-black uppercase tracking-[2px] text-xs">
              Composite Score
            </h3>
            <div className="relative w-32 h-32 mx-auto group-hover:scale-110 transition-transform duration-500">
              <CircularProgressbar
                value={percentage}
                text={`${score}`}
                styles={buildStyles({
                  textSize: "28px",
                  pathColor: "#10b981",
                  textColor: "#ffffff",
                  trailColor: "rgba(255,255,255,0.05)",
                  strokeLinecap: "round",
                })}
              />
            </div>
            <p className="text-slate-500 mt-6 text-xs font-black uppercase tracking-widest">Global Percentile</p>
            <div className="mt-8 space-y-2">
              <p className="font-black text-white text-xl tracking-tight leading-tight">
                {performanceText}
              </p>
              <p className="text-slate-400 text-sm font-medium">
                {shortTagline}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card/40 backdrop-blur-3xl rounded-[40px] border border-white/5 shadow-2xl p-10"
          >
            <h3 className="text-xs font-black uppercase tracking-[2px] text-slate-500 mb-10">
              Skill Evaluation
            </h3>
            <div className="space-y-8">
              {skills.map((s, i) => (
                <div key={i} className="group">
                  <div className="flex justify-between mb-3 items-end">
                    <span className="text-sm font-black text-slate-300 group-hover:text-emerald-400 transition-colors uppercase tracking-tight">{s.label}</span>
                    <span className="font-black text-emerald-500 text-lg leading-none">
                      {s.value}<span className="text-[10px] text-slate-600 ml-0.5">/10</span>
                    </span>
                  </div>
                  <div className="bg-white/5 h-2.5 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${s.value * 10}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      className="bg-gradient-to-r from-emerald-600 to-teal-400 h-full rounded-full shadow-[0_0_15px_-3px_rgba(16,185,129,0.5)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-card/40 backdrop-blur-3xl rounded-[40px] border border-white/5 shadow-2xl p-8 md:p-10"
          >
            <h3 className="text-xs font-black uppercase tracking-[2px] text-slate-500 mb-8">
              Trajectory Graph
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={questionScoreData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#475569" 
                    fontSize={10} 
                    fontWeight="bold" 
                    axisLine={false} 
                    tickLine={false}
                    dy={10}
                  />
                  <YAxis 
                    domain={[0, 10]} 
                    stroke="#475569" 
                    fontSize={10} 
                    fontWeight="bold" 
                    axisLine={false} 
                    tickLine={false} 
                    dx={-10}
                  />
                  <Tooltip 
                    contentStyle={{ 
                        backgroundColor: '#0f172a', 
                        borderColor: 'rgba(255,255,255,0.1)', 
                        borderRadius: '16px',
                        color: '#fff',
                        fontWeight: 'bold'
                    }} 
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#10b981"
                    fillOpacity={1}
                    fill="url(#colorScore)"
                    strokeWidth={4}
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-transparent space-y-10"
          >
            <h3 className="text-2xl font-black text-white tracking-tight ml-4 flex items-center gap-3">
              Question <span className="text-emerald-500">Breakdown</span>
            </h3>
            
            <div className="grid gap-6">
              {questionWiseScore.map((q, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card/30 backdrop-blur-xl p-8 rounded-[40px] border border-white/5 shadow-xl hover:shadow- emerald-500/5 transition-all group"
                >
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 mb-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3 text-emerald-500">
                         <div className="bg-emerald-500/10 h-1 w-6 rounded-full" />
                         <span className="text-[10px] font-black uppercase tracking-[3px]">Scenario {i + 1}</span>
                      </div>
                      <p className="font-black text-white text-xl leading-relaxed tracking-tight group-hover:text-emerald-400 transition-colors">
                        {q.question || "Strategic context required"}
                      </p>
                    </div>

                    <div className="bg-emerald-500/10 text-emerald-500 px-6 py-3 rounded-2xl font-black text-lg border border-emerald-500/20 shadow-inner min-w-[100px] text-center">
                      {q.score ?? 0}<span className="text-xs opacity-40 ml-0.5"> / 10</span>
                    </div>
                  </div>

                  <div className="bg-slate-900/60 border border-white/5 p-6 rounded-[28px] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -mr-10 -mt-10" />
                    <p className="text-[10px] font-black uppercase text-emerald-500/80 mb-3 tracking-widest flex items-center gap-2">
                       <BsCpu /> Advanced AI Feedback
                    </p>
                    <p className="text-slate-300 text-md leading-relaxed font-medium italic relative z-10">
                      &quot;{q.feedback && q.feedback.trim() !== ""
                        ? q.feedback
                        : "Insight extraction in progress..."}&quot;
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Step3Report;

