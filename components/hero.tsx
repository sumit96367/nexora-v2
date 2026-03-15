"use client";

import Link from 'next/link';
import { Button } from './ui/button';
import { motion } from 'motion/react';

const HeroSection = () => {
    return (
        <section className="w-full pt-48 md:pt-64 pb-32 px-4 relative overflow-hidden">
            <div className='container mx-auto space-y-16 text-center relative z-10'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className='space-y-8 max-w-5xl mx-auto'
                >
                    <h1 className='text-xl font-bold md:text-5xl lg:text-6xl xl:text-7xl gradient-title leading-[1.1] tracking-tight'>
                        <span>Your AI Career Coach For</span>
                        <br />
                        <span className="text-emerald-500">Professional Growth</span>
                    </h1>
                    <p className='mx-auto max-w-[700px] text-slate-400 md:text-2xl leading-relaxed font-medium'>
                        Advance your career with personalized guidance, interview
                        preparation, and resume optimization powered by next-generation AI.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className='flex justify-center'
                >
                    <Link href='/dashboard'>
                        <Button size="lg" className="h-16 px-14 rounded-2xl text-xl font-black bg-emerald-600 hover:bg-emerald-500 hover:scale-105 transition-all shadow-2xl shadow-emerald-900/40 border-none group text-white">
                            Get Started Free
                            <motion.span
                                animate={{ x: [0, 8, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="ml-3 inline-block"
                            >
                                →
                            </motion.span>
                        </Button>
                    </Link>
                </motion.div>

                {/* Visual Scroll Trigger for better flow */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="pt-24 flex flex-col items-center gap-3"
                >
                    <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-[6px]">Scroll to Explore</span>
                    <div className="w-[1px] h-24 bg-gradient-to-b from-emerald-500 to-transparent shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                </motion.div>
            </div>

            {/* Immersive Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-emerald-500/[0.03] blur-[200px] pointer-events-none -z-10" />
        </section>
    );
};

export default HeroSection;