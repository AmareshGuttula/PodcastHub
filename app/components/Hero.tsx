"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container, Grid } from "./ui/Layout";

const floatAnimation = {
    y: [0, -15, 0],
    transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
    } as any,
};

const waveformAnimation = {
    scaleY: [1, 1.5, 0.8, 1.2, 1],
    transition: {
        duration: 0.5,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
    } as any,
};

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();

    // Parallax effects
    const yText = useTransform(scrollY, [0, 500], [0, 150]);
    const yCards = useTransform(scrollY, [0, 500], [0, -150]);
    const opacityText = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section
            id="home"
            ref={containerRef}
            className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20"
        >
            {/* Background Gradient Elements */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-emerald-600/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-green-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

            <Container className="relative z-10">
                <Grid className="items-center">
                    {/* Left Column: Text */}
                    <motion.div
                        style={{ y: yText, opacity: opacityText }}
                        className="col-span-12 lg:col-span-7 flex flex-col gap-6 text-center lg:text-left"
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.2,
                                },
                            },
                        }}
                    >
                        <motion.h1
                            variants={{
                                hidden: { y: 20, opacity: 0, filter: "blur(10px)" },
                                visible: {
                                    y: 0,
                                    opacity: 1,
                                    filter: "blur(0px)",
                                    transition: { duration: 0.8, ease: "easeOut" }
                                },
                            }}
                            className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]"
                        >
                            Podcasts about <br />
                            <span className="text-transparent bg-clip-text bg-[image:var(--primary-gradient)]">
                                Life, Science & Culture
                            </span>
                        </motion.h1>

                        <motion.p
                            variants={{
                                hidden: { y: 20, opacity: 0 },
                                visible: {
                                    y: 0,
                                    opacity: 0.7,
                                    transition: { duration: 0.8, ease: "easeOut" }
                                },
                            }}
                            className="text-lg md:text-xl text-zinc-300 max-w-lg mx-auto lg:mx-0"
                        >
                            Deep dive into the stories that matter. Curated audio experiences for the curious mind.
                        </motion.p>

                        <motion.div
                            variants={{
                                hidden: { y: 20, opacity: 0 },
                                visible: {
                                    y: 0,
                                    opacity: 1,
                                    transition: { duration: 0.8, ease: "easeOut" }
                                },
                            }}
                            className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4"
                        >
                            <a
                                href="#listen"
                                className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform duration-200"
                            >
                                Start Listening
                            </a>
                            <a
                                href="#explore"
                                className="px-8 py-4 border border-white/20 text-white font-medium rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm"
                            >
                                Explore Episodes
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Right Column: Floating Cards */}
                    <motion.div
                        style={{ y: yCards }}
                        className="col-span-12 lg:col-span-5 relative h-[500px] w-full hidden lg:block perspective-secure"
                    >
                        {/* Card 1 (Back) */}
                        <motion.div
                            initial={{ opacity: 0, x: 50, rotate: 6 }}
                            animate={{ opacity: 1, x: 0, rotate: 6 }}
                            transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
                            className="absolute top-20 right-20 w-72 h-96 bg-zinc-900 border border-white/5 rounded-3xl p-6 shadow-2xl z-10 backdrop-blur-md"
                        >
                            <div className="w-full h-48 bg-zinc-800 rounded-2xl mb-4 animate-pulse opacity-50" />
                            <div className="h-4 w-3/4 bg-zinc-800 rounded mb-2 opacity-50" />
                            <div className="h-4 w-1/2 bg-zinc-800 rounded opacity-50" />
                        </motion.div>

                        {/* Card 2 (Middle) */}
                        <motion.div
                            animate={{
                                y: [0, -20, 0],
                            }}
                            transition={{
                                duration: 7,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 1,
                            }}
                            className="absolute top-40 right-40 z-30"
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                                transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
                                className="w-72 h-96 bg-zinc-900/90 border border-white/10 rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl"
                            >
                                <div className="w-full h-48 bg-[url('/hero%20section/1.png')] bg-cover bg-center rounded-2xl mb-4 relative overflow-hidden brightness-110">
                                </div>
                                <div className="space-y-3">
                                    <div className="h-6 w-3/4 bg-white/10 rounded animate-pulse" />
                                    <div className="h-4 w-full bg-white/5 rounded" />
                                    <div className="h-4 w-2/3 bg-white/5 rounded" />
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Card 3 (Front/Main) */}
                        <motion.div
                            animate={floatAnimation}
                            className="absolute top-10 right-[280px] z-20"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 100, scale: 0.8 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ delay: 0.8, duration: 1, type: "spring", bounce: 0.3 }}
                                className="w-64 h-auto bg-black border border-white/20 rounded-2xl p-4 shadow-2xl overflow-hidden"
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-10 h-10 rounded-full bg-emerald-400 flex items-center justify-center text-black">
                                        {/* Mic Icon */}
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="h-3 w-28 bg-zinc-700 rounded mb-1" />
                                        <div className="h-2 w-16 bg-zinc-800 rounded" />
                                    </div>
                                </div>

                                {/* Animated Waveform */}
                                <div className="flex items-center gap-1 h-8 mb-2">
                                    {[...Array(12)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            variants={waveformAnimation as any}
                                            animate="animate"
                                            transition={{
                                                ...waveformAnimation.transition,
                                                delay: i * 0.05,
                                            }}
                                            className="w-1 bg-emerald-400 rounded-full h-full origin-bottom"
                                            style={{ height: `${((i * 7) % 60) + 40}%` }}
                                        />
                                    ))}
                                </div>

                                <div className="flex justify-between mt-2 text-[10px] text-zinc-500 font-mono">
                                    <span>04:20</span>
                                    <span>12:45</span>
                                </div>
                            </motion.div>
                        </motion.div>

                    </motion.div>
                </Grid>
            </Container>
        </section>
    );
}
