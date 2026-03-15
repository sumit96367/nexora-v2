"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201,168,76,0.15) 0%, transparent 60%),
          radial-gradient(ellipse 60% 40% at 80% 50%, rgba(120,80,200,0.07) 0%, transparent 50%),
          #0A0A0F
        `,
      }}
    >
      {/* Floating gold orbs */}
      <div
        className="float-orb absolute top-1/4 left-[15%] w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)", filter: "blur(60px)" }}
        aria-hidden="true"
      />
      <div
        className="float-orb absolute bottom-1/4 right-[10%] w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(120,80,200,0.08) 0%, transparent 70%)", filter: "blur(80px)", animationDelay: "-4s" }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1180px] mx-auto px-6 py-32 pt-48 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex justify-center"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[rgba(201,168,76,0.35)] bg-[rgba(201,168,76,0.06)] text-[#C9A84C] text-xs font-semibold uppercase tracking-[0.15em]">
            <span>✦</span> AI-Powered Career Intelligence
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mx-auto"
          style={{
            fontSize: "clamp(3rem, 6vw, 5.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.08,
            color: "#F0EFE9",
          }}
        >
          Your AI Career Coach For
          <br />
          <em
            className="not-italic"
            style={{
              background: "linear-gradient(135deg, #C9A84C 0%, #E8C96A 50%, #C9A84C 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontStyle: "italic",
            }}
          >
            Professional Growth
          </em>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
          className="mx-auto mt-8 max-w-[520px] text-[#7A7A8C] leading-relaxed"
          style={{ fontSize: "1.0625rem" }}
        >
          Advance your career with personalized guidance, AI-powered interview
          preparation, and intelligent resume optimization.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/dashboard">
            <button className="btn-gold inline-flex items-center gap-3 px-10 py-4 rounded-full text-base font-bold">
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
          <Link href="/mentors">
            <button className="btn-gold-outline inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-semibold">
              Explore Mentors
            </button>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-28 flex flex-col items-center gap-3"
        >
          <span className="section-label opacity-40" style={{ fontSize: "0.65rem" }}>
            Scroll to Explore
          </span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#C9A84C] to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;