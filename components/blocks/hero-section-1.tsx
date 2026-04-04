import React from "react"
import Link from "next/link"
import { ArrowRight, ChevronRight, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedGroup } from "@/components/ui/animated-group"
import { cn } from "@/lib/utils"

const transitionVariants = {
    item: {
        hidden: {
            opacity: 0,
            filter: "blur(12px)",
            y: 12,
        },
        visible: {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            transition: {
                type: "spring",
                bounce: 0.3,
                duration: 1.5,
            },
        },
    },
}

export function HeroSection() {
    return (
        <main className="overflow-hidden mt-8">
            <div
                aria-hidden
                className="z-[2] absolute inset-0 pointer-events-none isolate opacity-50 contain-strict hidden lg:block">
                <div className="w-[35rem] h-[80rem] -translate-y-[350px] absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
                <div className="h-[80rem] absolute left-0 top-0 w-56 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
                <div className="h-[80rem] -translate-y-[350px] absolute left-0 top-0 w-56 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.04)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />
            </div>
                <section>
                    <div className="relative pt-24 md:pt-36">
                        <AnimatedGroup
                            variants={{
                                container: {
                                    visible: {
                                        transition: {
                                            delayChildren: 1,
                                        },
                                    },
                                },
                                item: {
                                    hidden: {
                                        opacity: 0,
                                        y: 20,
                                    },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            type: "spring",
                                            bounce: 0.3,
                                            duration: 2,
                                        },
                                    },
                                },
                            }}
                            className="absolute inset-0 -z-20">
                            <img
                                src="https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?ixlib=rb-4.0.3&auto=format&fit=crop&w=3270&q=80"
                                alt="night background concept"
                                className="absolute inset-x-0 top-56 -z-20 hidden lg:top-32 dark:block object-cover opacity-10 blur-3xl rotate-180"
                                width="3276"
                                height="4095"
                            />
                        </AnimatedGroup>
                        <div aria-hidden className="absolute inset-0 -z-10 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--background)_75%)]" />
                        <div className="mx-auto max-w-7xl px-6">
                            <div className="text-center sm:mx-auto lg:mr-auto lg:mt-0">
                                <AnimatedGroup variants={transitionVariants}>
                                    <Link
                                        href="#link"
                                        className="hover:bg-background dark:hover:border-t-border bg-[rgba(255,255,255,0.05)] group mx-auto flex w-fit items-center gap-4 rounded-full border border-[rgba(255,255,255,0.1)] p-1 pl-4 shadow-md shadow-black/5 transition-all duration-300 dark:border-t-white/5 dark:shadow-zinc-950">
                                        <span className="text-[#C9A84C] font-semibold text-sm">Introducing The AI Career Coach</span>
                                        <span className="dark:border-background block h-4 w-0.5 border-l bg-white/20 dark:bg-zinc-700"></span>

                                        <div className="bg-[#111118] group-hover:bg-[#1a1a24] size-6 overflow-hidden rounded-full duration-500 border border-[rgba(255,255,255,0.1)]">
                                            <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                                                <span className="flex size-6">
                                                    <ArrowRight className="m-auto size-3 text-[#C9A84C]" />
                                                </span>
                                                <span className="flex size-6">
                                                    <ArrowRight className="m-auto size-3 text-[#C9A84C]" />
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                        
                                    <h1
                                        className="mt-8 max-w-5xl mx-auto text-balance font-display font-medium text-5xl sm:text-6xl md:text-7xl lg:mt-16 xl:text-[5.5rem] tracking-tight leading-[1.1] text-[#F0EFE9]">
                                        Your AI-Powered Path to Career Excellence
                                    </h1>
                                    <p
                                        className="mx-auto mt-8 max-w-2xl text-balance text-lg text-[#7A7A8C]">
                                        Accelerate your career with personalized AI mentors, precision resume weaving, and data-driven industry insights to land your dream role.
                                    </p>
                                </AnimatedGroup>

                                <AnimatedGroup
                                    variants={{
                                        container: {
                                            visible: {
                                                transition: {
                                                    staggerChildren: 0.05,
                                                    delayChildren: 0.75,
                                                },
                                            },
                                        },
                                        ...transitionVariants,
                                    }}
                                    className="mt-12 flex flex-col items-center justify-center gap-4 md:flex-row pb-12">
                                    <div
                                        key={1}
                                        className="bg-foreground/10 rounded-2xl border border-[rgba(201,168,76,0.3)] shadow-[0_0_20px_rgba(201,168,76,0.15)] flex">
                                        <Button
                                            asChild
                                            size="lg"
                                            className="rounded-2xl px-8 text-base bg-[#C9A84C] hover:bg-[#E8C96A] text-[#09090E] font-bold h-12">
                                            <Link href="/dashboard">
                                                <span className="text-nowrap">Start Building Free</span>
                                            </Link>
                                        </Button>
                                    </div>
                                    <Button
                                        key={2}
                                        asChild
                                        size="lg"
                                        variant="outline"
                                        className="h-12 rounded-2xl px-8 text-base border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.05)] text-[#C8C7C0]">
                                        <Link href="/about">
                                            <span className="text-nowrap">Explore Features</span>
                                        </Link>
                                    </Button>
                                </AnimatedGroup>
                            </div>
                        </div>

                        <AnimatedGroup
                            variants={{
                                container: {
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.05,
                                            delayChildren: 0.75,
                                        },
                                    },
                                },
                                ...transitionVariants,
                            }}
                            className="hidden md:block">
                            <div className="relative -mr-56 mt-8 overflow-hidden px-2 sm:mr-0 sm:mt-12 md:mt-16 pb-12">
                                <div
                                    aria-hidden
                                    className="bg-gradient-to-b to-[#09090E] absolute inset-0 z-10 from-transparent from-35%"
                                />
                                <div className="inset-shadow-2xs ring-[rgba(255,255,255,0.05)] bg-[#09090E] relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[rgba(255,255,255,0.1)] p-4 shadow-2xl shadow-[#C9A84C]/5 ring-1">
                                    <img
                                        className="bg-[#0A0A0F] aspect-video relative rounded-2xl object-cover object-top border border-[rgba(255,255,255,0.05)]"
                                        src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2700&q=80"
                                        alt="App Dashboard Interface"
                                        width="2700"
                                        height="1440"
                                    />
                                </div>
                            </div>
                        </AnimatedGroup>
                    </div>
                </section>
                
                {/* Customers section adapted to tech companies using the platform conceptually */}
                <section className="bg-[#09090E] pb-16 pt-8 md:pb-24 border-t border-[rgba(255,255,255,0.05)]">
                    <div className="group relative m-auto max-w-5xl px-6">
                        <div className="mb-8 text-center text-sm font-semibold uppercase tracking-widest text-[#7A7A8C]">
                            Professionals hired using Nexora work at
                        </div>
                        <div className="mx-auto grid max-w-4xl grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-12 opacity-60">
                            <div className="flex items-center justify-center">
                                <img
                                    className="h-8 md:h-10 w-fit grayscale brightness-200"
                                    src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
                                    alt="Google"
                                />
                            </div>
                            <div className="flex items-center justify-center">
                                <img
                                    className="h-6 md:h-8 w-fit grayscale brightness-200"
                                    src="https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png"
                                    alt="Tesla"
                                />
                            </div>
                            <div className="flex items-center justify-center">
                                <img
                                    className="h-8 md:h-10 w-fit grayscale brightness-200"
                                    src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
                                    alt="Microsoft"
                                />
                            </div>
                            <div className="flex items-center justify-center">
                                <img
                                    className="h-10 md:h-12 w-fit grayscale brightness-200"
                                    src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
                                    alt="Amazon"
                                />
                            </div>
                        </div>
                    </div>
                </section>
            </main>
    )
}
