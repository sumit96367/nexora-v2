"use client";

import { useRef } from "react";
import { InteractiveRobotSpline } from "./ui/interactive-3d-robot";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

const RobotShowcase = () => {
  const ROBOT_SCENE_URL = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const springConfig = { damping: 30, stiffness: 160, mass: 1 };

  const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.5], [18, 0]), springConfig);
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.5], [0.82, 1]), springConfig);
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.18, 0.85, 1], [0, 1, 1, 0]), springConfig);
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [80, -80]), springConfig);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 md:py-48 px-6 overflow-hidden"
      style={{ background: "#0A0A0F" }}
    >
      {/* Ambient gold orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1180px] mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-6"
        >
          <span className="section-label">✦ Meet Your Mentor</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-center mb-20 text-[#F0EFE9]"
          style={{
            fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
            fontWeight: 600,
            letterSpacing: "-0.01em",
          }}
        >
          Interactive AI Intelligence
        </motion.h2>

        {/* 3D Robot with scroll parallax */}
        <motion.div
          style={{
            rotateX, scale, opacity, y,
            perspective: 1500,
            border: "1px solid rgba(201,168,76,0.18)",
            boxShadow: "0 80px 160px -40px rgba(0,0,0,0.6), 0 0 80px rgba(201,168,76,0.06)",
            borderRadius: "2.5rem",
            overflow: "hidden",
          }}
          className="relative w-full h-[480px] md:h-[680px] lg:h-[820px] bg-[#111118]"
        >
          <InteractiveRobotSpline scene={ROBOT_SCENE_URL} className="w-full h-full" />

          {/* Status badge */}
          <div className="absolute inset-x-0 bottom-14 flex justify-center pointer-events-none">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="flex items-center gap-4 px-8 py-4 rounded-full"
              style={{
                background: "rgba(10,10,15,0.85)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(201,168,76,0.25)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              }}
            >
              <div className="relative">
                <div className="w-3 h-3 rounded-full bg-[#C9A84C] animate-ping absolute inset-0" />
                <div className="w-3 h-3 rounded-full bg-[#C9A84C] relative" />
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="section-label mb-1.5" style={{ fontSize: "0.65rem", opacity: 0.7 }}>System Status</span>
                <span className="text-[#F0EFE9] font-semibold text-sm tracking-tight">Whobee AI — Online</span>
              </div>
            </motion.div>
          </div>

          {/* Corner accents */}
          <div className="absolute top-10 left-10 w-12 h-12 border-t border-l border-[rgba(201,168,76,0.25)] rounded-tl-2xl" />
          <div className="absolute top-10 right-10 w-12 h-12 border-t border-r border-[rgba(201,168,76,0.25)] rounded-tr-2xl" />
          <div className="absolute bottom-10 left-10 w-12 h-12 border-b border-l border-[rgba(201,168,76,0.25)] rounded-bl-2xl" />
          <div className="absolute bottom-10 right-10 w-12 h-12 border-b border-r border-[rgba(201,168,76,0.25)] rounded-br-2xl" />
        </motion.div>
      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.15)] to-transparent" />
    </section>
  );
};

export default RobotShowcase;
