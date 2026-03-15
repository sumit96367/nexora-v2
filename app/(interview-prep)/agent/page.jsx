"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "motion/react";
import { HiSparkles } from "react-icons/hi";
import { 
  BsRobot, 
  BsMic, 
  BsClock, 
  BsCheckCircleFill, 
  BsStarFill, 
  BsQuestionCircleFill,
  BsPlayCircleFill,
  BsArrowRight
} from "react-icons/bs";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import Step1Setup from "../interview/_components/step1-setup";
import Step2Interview from "../interview/_components/step2-interview";
import Step3Report from "../interview/_components/step3-report";

export default function InterviewAgentPage() {
  const [step, setStep] = useState(0); // 0 = landing, 1..3 = flow
  const [interviewData, setInterviewData] = useState(null);
  const router = useRouter();

  const startFlow = () => setStep(1);

  if (step > 0) {
    return (
      <div className="min-h-screen bg-background pt-28 pb-10">
        <div className="grid-background" />
        {step === 1 && (
          <Step1Setup
            onStart={(data) => {
              setInterviewData(data);
              setStep(2);
            }}
          />
        )}

        {step === 2 && interviewData && (
          <Step2Interview
            interviewData={interviewData}
            onFinish={(report) => {
              setInterviewData({ ...interviewData, ...report });
              setStep(3);
            }}
          />
        )}

        {step === 3 && <Step3Report report={interviewData} />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <div className="grid-background" />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex justify-center mb-8">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm backdrop-blur-md"
            >
              <HiSparkles className="text-emerald-500" size={16} />
              <span className="text-emerald-400 text-sm font-bold tracking-wide uppercase">AI Powered Interview Genius</span>
            </motion.div>
          </div>

          <div className="text-center max-w-4xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-8 leading-[1.1]"
            >
              Practice Like a Pro <br />
              <span className="bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">
                With Next-Gen AI
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-slate-400 text-xl leading-relaxed max-w-2xl mx-auto mb-12 font-medium"
            >
              Nexora simulates high-pressure tech interviews with realistic voice interactions. 
              Get objective feedback and perfect your pitch.
            </motion.p>

            <div className="flex flex-col sm:flex-row justify-center gap-5">
              <motion.button
                onClick={startFlow}
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px -10px rgba(16,185,129,0.5)" }}
                whileTap={{ scale: 0.98 }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-12 py-5 rounded-[24px] font-black text-xl flex items-center justify-center gap-3 transition-all group"
              >
                <BsPlayCircleFill size={24} className="group-hover:scale-110 transition" />
                Start My Practice
              </motion.button>

              <motion.button
                onClick={() => router.push("/history")}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
                whileTap={{ scale: 0.98 }}
                className="border-2 border-white/10 bg-white/5 backdrop-blur-sm text-white px-12 py-5 rounded-[24px] font-bold text-xl transition-all"
              >
                Past Sessions
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-900 border-y border-white/5 relative z-10 shadow-2xl">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { label: "Interviews Conducted", value: "50,000+" },
              { label: "Success Rate Boost", value: "94%" },
              { label: "AI Scenarios", value: "10k+" },
              { label: "Global Rating", value: "4.9/5" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-black text-emerald-500 mb-2">{stat.value}</div>
                <div className="text-slate-400 text-xs font-bold uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold text-emerald-500 uppercase tracking-widest mb-4">The Workflow</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white mb-6">How Your AI Coach Works</h3>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto italic font-medium">
              Three simple, powerful steps to peak performance.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-stretch gap-8">
            {[
              {
                icon: <BsRobot />,
                step: "Phase 1",
                title: "Setup & Analysis",
                desc: "Upload resume or select industry. Our AI analyzes your background to draft customized challenges.",
                color: "emerald"
              },
              {
                icon: <BsMic />,
                step: "Phase 2",
                title: "Voice Simulation",
                desc: "Engage in real-time dialog. Our AI listens, thinks, and reacts just like an elite interviewer.",
                color: "teal"
              },
              {
                icon: <BsClock />,
                step: "Phase 3",
                title: "Performance Report",
                desc: "Get deep insights on technical accuracy, clarity of speech, and overall confidence scores.",
                color: "sky"
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`flex-1 group bg-card/50 backdrop-blur-md rounded-[40px] border border-white/5 p-12 flex flex-col items-center text-center transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] hover:-translate-y-4`}
              >
                <div className={`w-24 h-24 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-4xl mb-8 group-hover:scale-125 transition-transform duration-500 text-emerald-500 shadow-inner`}>
                  {item.icon}
                </div>
                <div className="text-xs font-black uppercase tracking-[3px] text-slate-500 mb-4">{item.step}</div>
                <h4 className="text-2xl font-bold text-white mb-4 tracking-tight">{item.title}</h4>
                <p className="text-slate-400 leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Detail with InterviewIQ assets */}
      <section className="py-32 bg-slate-900/30 backdrop-blur-sm border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black text-white">
              Advanced AI{" "}
              <span className="text-emerald-500">Capabilities</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-24">
            {[
              {
                image: "/interviewiq/ai-ans.png",
                iconColor: "emerald",
                title: "AI Answer Evaluation",
                desc: "Advanced NLP scoring for technical precision and language fluency.",
              },
              {
                image: "/interviewiq/resume.png",
                iconColor: "blue",
                title: "Resume Intelligence",
                desc: "Our AI 'reads' your resume and asks questions about your actual stack.",
              },
              {
                image: "/interviewiq/pdf.png",
                iconColor: "amber",
                title: "Professional PDF Audit",
                desc: "Get an executive-level summary of your session to study later.",
              },
              {
                image: "/interviewiq/history.png",
                iconColor: "purple",
                title: "Growth Analytics",
                desc: "Visualize your improvement charts over dozens of mock sessions.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
                className="bg-card/30 backdrop-blur-md border border-white/5 rounded-[48px] p-10 shadow-2xl hover:shadow-emerald-500/5 transition-all"
              >
                <div className="flex flex-col xl:flex-row items-center gap-10">
                  <div className="w-full xl:w-1/2 flex justify-center group-hover:rotate-1 transition-transform">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={400}
                      height={260}
                      className="w-full h-auto object-contain max-h-64 drop-shadow-2xl"
                    />
                  </div>
                  <div className="w-full xl:w-1/2 text-center xl:text-left">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 mx-auto xl:mx-0 text-emerald-500`}
                    >
                      <BsCheckCircleFill size={24} />
                    </div>
                    <h3 className="font-black mb-4 text-2xl text-white tracking-tight">{item.title}</h3>
                    <p className="text-slate-400 text-lg leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mb-20 pt-10">
            <h2 className="text-4xl md:text-5xl font-black text-white">
              Smarter Interview{" "}
              <span className="text-emerald-500">Modes</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                img: "/interviewiq/HR.png",
                title: "HR Behavioral",
                desc: "Master soft skills & cultural fit.",
              },
              {
                img: "/interviewiq/tech.png",
                title: "Tech Depth",
                desc: "Deep dive into your actual codebase.",
              },
              {
                img: "/interviewiq/confi.png",
                title: "Voice Analysis",
                desc: "Tone, pace, and filler word detection.",
              },
              {
                img: "/interviewiq/credit.png",
                title: "Pro Credits",
                desc: "Scale your practice indefinitely.",
              },
            ].map((mode) => (
              <motion.div
                key={mode.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, backgroundColor: "rgba(16,185,129,0.05)" }}
                className="bg-card/40 backdrop-blur-xl border border-white/5 rounded-[40px] p-8 text-center transition-all group shadow-xl"
              >
                <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-500">
                  <Image
                    src={mode.img}
                    alt={mode.title}
                    width={100}
                    height={100}
                    className="w-24 h-24 object-contain filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
                  />
                </div>
                <h3 className="font-bold text-xl text-white mb-3">{mode.title}</h3>
                <p className="text-slate-500 text-sm font-medium">
                  {mode.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
             <h2 className="text-sm font-bold text-emerald-500 uppercase tracking-widest mb-4">Feedback</h2>
             <h3 className="text-4xl md:text-5xl font-black text-white">Trust the Process</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { author: "Sarah Jenkins", role: "Dev at Vercel", quote: "The AI feedback on my 'Tell me about yourself' answer was eye-opening. Nexora is a game changer." },
              { author: "Michal Park", role: "PM at Google", quote: "Realistic voice simulations and perfect timing. The AI feels incredibly human-like." },
              { author: "Dave Wilson", role: "SDR at Salesforce", quote: "Practicing technical objection handling with the AI gave me the winning edge." }
            ].map((t, i) => (
              <motion.div 
                key={i} 
                className="bg-card/20 backdrop-blur-2xl p-10 rounded-[48px] border border-white/5 shadow-2xl relative"
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex gap-1 mb-8">
                   {[...Array(5)].map((_, i) => <BsStarFill key={i} className="text-emerald-400" size={16} />)}
                </div>
                <p className="text-slate-300 italic text-xl leading-relaxed mb-10 font-medium">"{t.quote}"</p>
                <div className="flex items-center gap-5">
                   <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center font-black text-emerald-400 text-xl shadow-inner">
                      {t.author[0]}
                   </div>
                   <div>
                      <div className="font-black text-white text-lg tracking-tight">{t.author}</div>
                      <div className="text-emerald-500 text-xs font-black uppercase tracking-wider">{t.role}</div>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-slate-900 shadow-inner">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold text-emerald-500 uppercase tracking-widest mb-4">Support</h2>
            <h3 className="text-4xl md:text-6xl font-black text-white">Master Nexora</h3>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              { q: "How many credits does one interview session cost?", a: "Each intensive session (5 unique questions) costs 50 credits. You start with 100 on us." },
              { q: "Can I adjust technical difficulty?", a: "Yes. In the setup, you dial in your specific role, seniority, and stack for maximum accuracy." },
              { q: "Does voice work on smartphones?", a: "Perfectly. Our low-latency voice engine is optimized for iOS and Android mobile browsers." },
              { q: "Can I download my performance report?", a: "Yes, once you finish, an AI-generated PDF with strengths and weaknesses is ready for download." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-none bg-card/10 backdrop-blur-md rounded-[32px] px-8 py-2 overflow-hidden">
                <AccordionTrigger className="text-left font-black text-white text-xl hover:no-underline hover:text-emerald-400 transition-colors py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-400 text-lg leading-relaxed pb-8 font-medium">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 relative">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-[64px] p-20 md:p-32 text-center relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(16,185,129,0.2)] border border-white/5 group">
             <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[120px] group-hover:scale-125 transition-transform duration-1000" />
             <div className="relative z-10 max-w-4xl mx-auto">
                <h3 className="text-5xl md:text-8xl font-black text-white mb-10 tracking-tighter">Ready to ace <br /> your next call?</h3>
                <p className="text-slate-400 text-2xl max-w-2xl mx-auto mb-16 font-medium">Join 50k+ seekers and get the clinical edge you need today.</p>
                <button 
                  onClick={startFlow}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-16 py-7 rounded-[32px] text-2xl transition shadow-[0_30px_60px_-10px_rgba(16,185,129,0.4)] flex items-center justify-center gap-4 mx-auto group active:scale-95"
                >
                  Get Started Now <BsArrowRight size={28} className="group-hover:translate-x-2 transition-transform" />
                </button>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}


