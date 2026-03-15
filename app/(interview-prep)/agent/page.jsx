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
import { GlassCard } from "@/components/ui/glass-card";
import { GoldButton } from "@/components/ui/gold-button";
import { OutlineButton } from "@/components/ui/outline-button";
import { GoldBadge } from "@/components/ui/gold-badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { GoldOrb } from "@/components/ui/gold-orb";

export default function InterviewAgentPage() {
  const [step, setStep] = useState(0); // 0 = landing, 1..3 = flow
  const [interviewData, setInterviewData] = useState(null);
  const router = useRouter();

  const startFlow = () => setStep(1);

  if (step > 0) {
    return (
      <div className="min-h-screen bg-[#09090E] pt-24 pb-10">
        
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
    <div className="min-h-screen bg-[#09090E] text-[#F0EFE9] relative overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32">
        <GoldOrb className="top-20 left-1/4 opacity-40 blur-[150px]" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex justify-center mb-8 fade-in">
            <GoldBadge className="gap-2 px-4 py-1.5 backdrop-blur-md">
              <HiSparkles /> AI Powered Interview Genius
            </GoldBadge>
          </div>

          <div className="text-center max-w-4xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#F0EFE9] mb-8 leading-[1.1]"
            >
              Practice Like a Pro <br />
              <span className="gold-gradient-text italic opacity-90">
                With Next-Gen AI
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-[#C8C7C0] text-xl leading-relaxed max-w-2xl mx-auto mb-12 font-medium font-serif"
            >
              Nexora simulates high-pressure tech interviews with realistic voice interactions. 
              Get objective feedback and perfect your pitch.
            </motion.p>

            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.4 }}
               className="flex flex-col sm:flex-row justify-center items-center gap-5"
            >
              <GoldButton onClick={startFlow} className="px-10 py-4 text-lg h-auto gap-3">
                <BsPlayCircleFill size={22} />
                Start My Practice
              </GoldButton>

              <OutlineButton onClick={() => router.push("/history")} className="px-10 py-4 text-lg h-auto">
                Past Sessions
              </OutlineButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <GlassCard className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 py-12 px-8">
            {[
              { label: "Interviews Conducted", value: "50,000+" },
              { label: "Success Rate Boost", value: "94%" },
              { label: "AI Scenarios", value: "10k+" },
              { label: "Global Rating", value: "4.9/5" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-4xl md:text-5xl font-bold text-[#C9A84C] mb-3">{stat.value}</div>
                <div className="text-label-caps text-[#7A7A8C]">{stat.label}</div>
              </motion.div>
            ))}
          </GlassCard>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeading 
            badge="The Workflow"
            title="How Your AI Coach Works"
            subtitle="Three simple, powerful steps to peak performance."
          />

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              {
                icon: <BsRobot />,
                step: "Phase 1",
                title: "Setup & Analysis",
                desc: "Upload resume or select industry. Our AI analyzes your background to draft customized challenges.",
              },
              {
                icon: <BsMic />,
                step: "Phase 2",
                title: "Voice Simulation",
                desc: "Engage in real-time dialog. Our AI listens, thinks, and reacts just like an elite interviewer.",
              },
              {
                icon: <BsClock />,
                step: "Phase 3",
                title: "Performance Report",
                desc: "Get deep insights on technical accuracy, clarity of speech, and overall confidence scores.",
              },
            ].map((item, index) => (
              <GlassCard key={index} className="flex flex-col items-center text-center p-10 group bg-[#111119]">
                <div className="w-20 h-20 rounded-[1.5rem] bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] flex items-center justify-center text-[2rem] mb-8 text-[#C9A84C] group-hover:scale-110 transition-transform duration-500 shadow-inner">
                  {item.icon}
                </div>
                <div className="text-label-caps text-[#C9A84C] mb-3">{item.step}</div>
                <h4 className="font-display text-2xl font-bold text-[#F0EFE9] mb-4 tracking-tight">{item.title}</h4>
                <p className="text-[#C8C7C0] leading-relaxed font-medium">{item.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Features Detail Component section mapping correctly to our image strings initially set */}
      <section className="py-32 bg-[#101015] border-y border-[rgba(255,255,255,0.03)] relative">
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeading title="Advanced AI Capabilities" />

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-24 mt-16">
            {[
              {
                image: "/interviewiq/ai-ans.png",
                title: "AI Answer Evaluation",
                desc: "Advanced NLP scoring for technical precision and language fluency.",
              },
              {
                image: "/interviewiq/resume.png",
                title: "Resume Intelligence",
                desc: "Our AI 'reads' your resume and asks questions about your internal stack and impact.",
              },
              {
                image: "/interviewiq/pdf.png",
                title: "Professional PDF Audit",
                desc: "Get an executive-level summary of your session to study later and review.",
              },
              {
                image: "/interviewiq/history.png",
                title: "Growth Analytics",
                desc: "Visualize your improvement charts over dozens of rigorous mock sessions.",
              },
            ].map((item, i) => (
              <GlassCard key={i} className="p-8 lg:p-10 flex flex-col xl:flex-row items-center gap-8 group">
                <div className="w-full xl:w-1/2 flex justify-center group-hover:scale-105 transition-transform duration-500">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={300}
                    height={220}
                    className="w-full h-auto object-contain max-h-56 filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
                  />
                </div>
                <div className="w-full xl:w-1/2 text-center xl:text-left">
                  <div className="w-12 h-12 rounded-xl bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] flex items-center justify-center mb-6 mx-auto xl:mx-0 text-[#C9A84C]">
                    <BsCheckCircleFill size={20} />
                  </div>
                  <h3 className="font-display font-bold mb-3 text-2xl text-[#F0EFE9] tracking-tight">{item.title}</h3>
                  <p className="text-[#C8C7C0] text-sm md:text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>

          <SectionHeading title="Smarter Interview Modes" center={true} className="pt-10" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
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
            ].map((mode, i) => (
              <GlassCard key={i} className="p-8 text-center flex flex-col items-center justify-center group">
                <div className="mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Image
                    src={mode.img}
                    alt={mode.title}
                    width={80}
                    height={80}
                    className="w-20 h-20 object-contain filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.6)]"
                  />
                </div>
                <h3 className="font-display font-bold text-xl text-[#F0EFE9] mb-2">{mode.title}</h3>
                <p className="text-[#7A7A8C] text-sm">
                  {mode.desc}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 relative overflow-hidden">
        <GoldOrb className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30 blur-[200px]" />
        
        <div className="container mx-auto px-6 relative z-10 max-w-6xl">
          <SectionHeading badge="Feedback" title="Trust the Process" />
          
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              { author: "Sarah Jenkins", role: "Dev at Vercel", quote: "The AI feedback on my 'Tell me about yourself' answer was eye-opening. Nexora is a game changer." },
              { author: "Michal Park", role: "PM at Google", quote: "Realistic voice simulations and perfect timing. The AI feels incredibly human-like and challenging." },
              { author: "Dave Wilson", role: "SDR at Salesforce", quote: "Practicing technical objection handling with the AI gave me the winning edge. Outstanding tool." }
            ].map((t, i) => (
              <GlassCard key={i} className="p-10 flex flex-col justify-between h-full bg-[#111119]">
                <div>
                  <div className="flex gap-1.5 mb-8">
                    {[...Array(5)].map((_, i) => <BsStarFill key={i} className="text-[#C9A84C]" size={14} />)}
                  </div>
                  <p className="text-[#F0EFE9] font-serif italic text-lg leading-relaxed mb-10 opacity-90">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] flex items-center justify-center font-bold text-[#C9A84C] text-lg">
                      {t.author[0]}
                   </div>
                   <div>
                      <div className="font-bold text-[#F0EFE9] text-base">{t.author}</div>
                      <div className="text-label-caps text-[#7A7A8C] mt-1">{t.role}</div>
                   </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-[#101015]">
        <div className="container mx-auto px-6 max-w-3xl">
          <SectionHeading badge="Support" title="Master Nexora" />

          <div className="mt-16">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                { q: "How many credits does one session cost?", a: "Each intensive session (5 unique questions) costs 50 credits. You start with 100 on us." },
                { q: "Can I adjust technical difficulty?", a: "Yes. In the setup, you dial in your specific role, seniority, and stack for maximum accuracy." },
                { q: "Does voice work on smartphones?", a: "Perfectly. Our low-latency voice engine is optimized for iOS and Android mobile browsers." },
                { q: "Can I download my performance report?", a: "Yes, once you finish, an AI-generated PDF with strengths and weaknesses is ready for download." }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border border-[rgba(255,255,255,0.05)] bg-[#1A1A26]/50 backdrop-blur-md rounded-2xl px-6 py-2">
                  <AccordionTrigger className="text-left font-display font-bold text-[#F0EFE9] text-lg hover:no-underline hover:text-[#C9A84C] transition-colors py-4">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#C8C7C0] text-base leading-relaxed pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <GlassCard className="p-16 md:p-24 text-center relative overflow-hidden bg-[#111119]">
             <GoldOrb className="top-1/2 right-0 -translate-y-1/2 opacity-20 blur-[150px]" />
             <div className="relative z-10 max-w-3xl mx-auto">
                <h3 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-[#F0EFE9] mb-8 tracking-tight leading-tight">
                  Ready to ace <br /> <span className="text-[#C9A84C]">your next call?</span>
                </h3>
                <p className="text-[#C8C7C0] text-lg md:text-xl max-w-xl mx-auto mb-12 font-medium">Join 50k+ seekers and get the clinical edge you need today.</p>
                <div className="flex justify-center">
                  <GoldButton onClick={startFlow} className="px-12 py-5 text-lg gap-3">
                    Get Started Now <BsArrowRight size={22} />
                  </GoldButton>
                </div>
             </div>
          </GlassCard>
        </div>
      </section>

    </div>
  );
}
