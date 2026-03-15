"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useInView, useSpring } from "motion/react";
import { useRef, useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, Star } from "lucide-react";

/* ───────────────────────────────────────────
   COUNT-UP HOOK
   ─────────────────────────────────────────── */
function useCountUp(target: number, duration = 1.6) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setValue(target); clearInterval(timer); }
      else setValue(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return { value, ref };
}

/* ───────────────────────────────────────────
   STAGGER CARD
   ─────────────────────────────────────────── */
function AnimatedCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ───────────────────────────────────────────
   STAT ITEM
   ─────────────────────────────────────────── */
function StatItem({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const { value: count, ref } = useCountUp(value);
  return (
    <div ref={ref} className="flex flex-col items-center gap-3 px-8">
      <span className="stat-number">
        {count}{suffix}
      </span>
      <span
        className="text-center uppercase tracking-widest"
        style={{ color: "#7A7A8C", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.12em" }}
      >
        {label}
      </span>
    </div>
  );
}

/* ───────────────────────────────────────────
   MAIN EXPORT
   ─────────────────────────────────────────── */
export function LandingSections({
  features,
  howItWorks,
  testimonials,
  faqs,
}: {
  features: any[];
  howItWorks: any[];
  testimonials: any[];
  faqs: any[];
}) {
  return (
    <>
      {/* ─── FEATURES ─── */}
      <section
        className="relative w-full py-32 md:py-36 overflow-hidden"
        style={{ background: "#0A0A0F" }}
      >
        {/* Ambient orb */}
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)", filter: "blur(100px)" }}
          aria-hidden="true"
        />

        <div className="max-w-[1180px] mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <span className="section-label mb-4 block">✦ Capabilities</span>
            <h2
              className="font-display text-[#F0EFE9]"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 600, letterSpacing: "-0.01em" }}
            >
              Powerful Features for Your Career Growth
            </h2>
          </motion.div>

          {/* Cards 2×2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {features.map((feature: any, i: number) => (
              <AnimatedCard key={i} delay={i * 0.1}>
                <div className="glass-card group p-8 h-full cursor-default">
                  {/* Icon */}
                  <div
                    className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-xl transition-transform duration-300 group-hover:scale-110"
                    style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)" }}
                  >
                    <span className="text-[#C9A84C]">{feature.icon}</span>
                  </div>
                  {/* Text */}
                  <h3
                    className="font-display mb-3 text-[#F0EFE9]"
                    style={{ fontSize: "1.25rem", fontWeight: 600 }}
                  >
                    {feature.title}
                  </h3>
                  <p style={{ color: "#7A7A8C", fontSize: "0.9375rem", lineHeight: 1.7 }}>
                    {feature.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section
        className="relative w-full py-20 overflow-hidden"
        style={{ background: "#111118", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
      >
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center divide-x divide-[rgba(255,255,255,0.06)]">
            <StatItem value={50} suffix="+" label="Industries Covered" />
            <StatItem value={1000} suffix="+" label="Interview Questions" />
            <StatItem value={90} suffix="%" label="Success Rate" />
            <StatItem value={24} suffix="/7" label="AI Support" />
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section
        className="relative w-full py-32 md:py-36 overflow-hidden"
        style={{ background: "#0A0A0F" }}
      >
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)", filter: "blur(100px)" }}
          aria-hidden="true"
        />

        <div className="max-w-[1180px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-24"
          >
            <span className="section-label mb-4 block">✦ The Roadmap</span>
            <h2
              className="font-display text-[#F0EFE9]"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 600, letterSpacing: "-0.01em" }}
            >
              How It Works
            </h2>
            <p className="mt-4 max-w-md mx-auto" style={{ color: "#7A7A8C", fontStyle: "italic" }}>
              Four simple steps to accelerate your career with Nexora.
            </p>
          </motion.div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Dashed connector (desktop) */}
            <div className="timeline-connector hidden lg:block" aria-hidden="true" />

            {howItWorks.map((item: any, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Watermark number */}
                <div
                  className="font-display absolute -top-8 left-3 select-none pointer-events-none"
                  style={{ fontSize: "5rem", fontWeight: 900, color: "#C9A84C", opacity: 0.1, lineHeight: 1 }}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </div>

                <div className="glass-card p-8 relative z-10 h-full">
                  <div
                    className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-xl"
                    style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)" }}
                  >
                    <span className="text-[#C9A84C]">{item.icon}</span>
                  </div>
                  <h3
                    className="font-display mb-2 text-[#F0EFE9]"
                    style={{ fontSize: "1.125rem", fontWeight: 600 }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ color: "#7A7A8C", fontSize: "0.9rem", lineHeight: 1.7 }}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section
        className="relative w-full py-32 md:py-36 overflow-hidden"
        style={{ background: "#111118" }}
      >
        <div className="max-w-[1180px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="section-label mb-4 block">✦ Testimonials</span>
            <h2
              className="font-display text-[#F0EFE9]"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 600 }}
            >
              What Our Users Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t: any, i: number) => (
              <AnimatedCard key={i} delay={i * 0.1}>
                <div className="glass-card luxury-quote relative p-8 h-full">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-[#C9A84C] text-[#C9A84C]" />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote
                    className="mb-8 relative z-10"
                    style={{ color: "#7A7A8C", fontSize: "0.9375rem", lineHeight: 1.75, fontStyle: "italic" }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-4 mt-auto">
                    <Image
                      src={t.image}
                      alt={t.author}
                      width={44}
                      height={44}
                      className="rounded-full object-cover"
                      style={{ border: "2px solid rgba(201,168,76,0.4)", outline: "2px solid rgba(201,168,76,0.1)" }}
                    />
                    <div>
                      <p
                        className="font-display"
                        style={{ color: "#F0EFE9", fontWeight: 600, fontSize: "0.9375rem" }}
                      >
                        {t.author}
                      </p>
                      <p style={{ color: "#7A7A8C", fontSize: "0.8rem" }}>
                        {t.role} · {t.company}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section
        className="relative w-full py-32 md:py-36 overflow-hidden"
        style={{ background: "#0A0A0F" }}
      >
        <div className="max-w-[720px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="section-label mb-4 block">✦ FAQ</span>
            <h2
              className="font-display text-[#F0EFE9]"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 600 }}
            >
              Frequently Asked Questions
            </h2>
          </motion.div>

          <Accordion type="single" collapsible className="w-full space-y-0">
            {faqs.map((faq: any, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
              >
                <AccordionItem
                  value={`item-${i}`}
                  className="accordion-item-luxury border-b border-[rgba(255,255,255,0.06)] pl-0 transition-all"
                >
                  <AccordionTrigger
                    className="py-6 text-left hover:no-underline text-[#F0EFE9] hover:text-[#C9A84C] transition-colors"
                    style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontWeight: 500, fontSize: "1.0625rem" }}
                  >
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent
                    className="pb-6 leading-relaxed"
                    style={{ color: "#7A7A8C", fontSize: "0.9375rem" }}
                  >
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section
        className="relative w-full py-32 md:py-40 px-6 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #111118 0%, #1A1520 50%, #111118 100%)" }}
      >
        {/* Gold orb */}
        <div
          className="float-orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)", filter: "blur(100px)" }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[720px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-label mb-6 block">✦ Begin Your Journey</span>
            <h2
              className="font-display text-[#F0EFE9] mb-6"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1 }}
            >
              Ready to Accelerate Your Career?
            </h2>
            <p className="mb-12 max-w-[460px] mx-auto" style={{ color: "#7A7A8C", fontSize: "1.0625rem", lineHeight: 1.75 }}>
              Join Nexora today and unlock the full potential of your career with AI-powered tools and expert mentors.
            </p>
            <Link href="/dashboard">
              <button className="btn-gold inline-flex items-center gap-3 px-12 py-5 rounded-full text-base font-bold text-[#0A0A0F]">
                Start Your Journey
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </motion.div>
        </div>

        {/* Shimmer border */}
        <div
          className="absolute inset-0 rounded-none pointer-events-none shimmer-border"
          style={{ boxShadow: "inset 0 0 0 1px rgba(201,168,76,0.12)" }}
          aria-hidden="true"
        />
      </section>
    </>
  );
}
