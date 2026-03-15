"use client";

import { useRef } from 'react';
import { InteractiveRobotSpline } from './ui/interactive-3d-robot';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

const RobotShowcase = () => {
    const ROBOT_SCENE_URL = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";
    const sectionRef = useRef<HTMLDivElement>(null);
    
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const springConfig = { damping: 30, stiffness: 200, mass: 1 };
    
    // Animate perspective and rotation as user scrolls through the section
    const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.5], [15, 0]), springConfig);
    const scale = useSpring(useTransform(scrollYProgress, [0, 0.5], [0.85, 1]), springConfig);
    const opacity = useSpring(useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]), springConfig);
    const y = useSpring(useTransform(scrollYProgress, [0, 1], [100, -100]), springConfig);

    return (
        <section ref={sectionRef} className="w-full py-32 md:py-48 px-4 relative overflow-hidden bg-slate-950/20">
            <div className="container mx-auto max-w-7xl relative z-10">
                <div className="flex flex-col items-center gap-16">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center space-y-4"
                    >
                        <h2 className="text-sm font-bold text-emerald-500 uppercase tracking-[6px]">Meet Your Mentor</h2>
                        <h3 className="text-3xl md:text-5xl font-bold tracking-tight">Interactive AI Intelligence</h3>
                    </motion.div>

                    <motion.div 
                        style={{ 
                            rotateX, 
                            scale, 
                            opacity,
                            y,
                            perspective: 1500 
                        }}
                        className='w-full h-[450px] md:h-[650px] lg:h-[800px] rounded-[64px] overflow-hidden border border-white/10 shadow-[0_80px_160px_-40px_rgba(16,185,129,0.25)] relative bg-slate-900/40 backdrop-blur-3xl mx-auto'
                    >
                        <InteractiveRobotSpline 
                            scene={ROBOT_SCENE_URL}
                            className="w-full h-full"
                        />
                        
                        {/* Interactive UI Overlays */}
                        <div className="absolute inset-x-0 bottom-16 flex justify-center pointer-events-none">
                            <motion.div 
                                animate={{ y: [0, -8, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="bg-slate-950/90 backdrop-blur-2xl border border-emerald-500/40 px-10 py-5 rounded-[40px] flex items-center gap-5 shadow-3xl"
                            >
                                <div className="relative">
                                    <div className="w-4 h-4 bg-emerald-500 rounded-full animate-ping absolute inset-0" />
                                    <div className="w-4 h-4 bg-emerald-500 rounded-full relative" />
                                </div>
                                <div className="flex flex-col items-start leading-none">
                                    <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[4px] mb-1.5">System Status</span>
                                    <span className="text-white font-bold text-base tracking-tight">Whobee AI Fully Loaded</span>
                                </div>
                            </motion.div>
                        </div>

                        {/* Tech corner accents */}
                        <div className="absolute top-12 left-12 w-16 h-16 border-t-2 border-l-2 border-emerald-500/20 rounded-tl-3xl" />
                        <div className="absolute top-12 right-12 w-16 h-16 border-t-2 border-r-2 border-emerald-500/20 rounded-tr-3xl" />
                        <div className="absolute bottom-12 left-12 w-16 h-16 border-b-2 border-l-2 border-emerald-500/20 rounded-bl-3xl" />
                        <div className="absolute bottom-12 right-12 w-16 h-16 border-b-2 border-r-2 border-emerald-500/20 rounded-br-3xl" />
                    </motion.div>
                </div>
            </div>

            {/* Background enhancement */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-emerald-500/5 blur-[180px] pointer-events-none -z-10" />
            <div className="absolute -bottom-px left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
        </section>
    );
};

export default RobotShowcase;
