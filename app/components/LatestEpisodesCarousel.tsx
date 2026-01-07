"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Container } from "./ui/Layout";

const episodes = [
    { id: 1, title: "The Silent Revolution", date: "Oct 24, 2025", category: "Society", color: "from-blue-500 to-indigo-600" },
    { id: 2, title: "Mars: The First Colony", date: "Oct 22, 2025", category: "Science", color: "from-orange-500 to-rose-600" },
    { id: 3, title: "Design Systems at Scale", date: "Oct 20, 2025", category: "Design", color: "from-emerald-500 to-teal-600" },
    { id: 4, title: "The Stoic Mindset", date: "Oct 18, 2025", category: "Philosophy", color: "from-amber-500 to-orange-600" },
    { id: 5, title: "Quantum Leaps", date: "Oct 15, 2025", category: "Tech", color: "from-emerald-500 to-emerald-700" },
    { id: 6, title: "The Art of Listening", date: "Oct 12, 2025", category: "Culture", color: "from-fuchsia-500 to-purple-600" },
];

export default function LatestEpisodesCarousel() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [constraints, setConstraints] = useState({ left: 0, right: 0 });

    useEffect(() => {
        if (containerRef.current) {
            const scrollWidth = containerRef.current.scrollWidth;
            const offsetWidth = containerRef.current.offsetWidth;
            setConstraints({ left: -(scrollWidth - offsetWidth) - 48, right: 48 });
        }
    }, []);

    return (
        <section className="py-24 bg-black overflow-hidden">
            <Container className="mb-12 flex items-center justify-between">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">Latest Drops</h2>
                    <p className="text-zinc-500 mt-2">Swipe to explore our newest stories</p>
                </div>

                {/* Decorative Indicator */}
                <div className="hidden md:flex gap-2">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="w-2 h-2 rounded-full bg-white/10" />
                    ))}
                </div>
            </Container>

            <div className="relative cursor-grab active:cursor-grabbing">
                <motion.div
                    ref={containerRef}
                    drag="x"
                    dragConstraints={constraints}
                    dragElastic={0.1}
                    dragMomentum={true}
                    className="flex gap-6 px-12"
                >
                    {episodes.map((ep) => (
                        <motion.div
                            key={ep.id}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="flex-shrink-0 w-[300px] md:w-[400px] aspect-[1.4/1] bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 flex flex-col justify-between group relative overflow-hidden transition-colors hover:border-white/20"
                        >
                            {/* Abstract Background Glow */}
                            <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${ep.color} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity`} />

                            <div className="relative z-10">
                                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4 block">
                                    {ep.category}
                                </span>
                                <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mt-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-500 transition-all">
                                    {ep.title}
                                </h3>
                            </div>

                            <div className="relative z-10 flex items-center justify-between">
                                <span className="text-sm text-zinc-500 font-medium">{ep.date}</span>
                                <motion.div
                                    whileHover={{ scale: 1.1 }}
                                    className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-md"
                                >
                                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </motion.div>
                            </div>

                            {/* Card Bottom Accent */}
                            <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${ep.color} w-0 group-hover:w-full transition-all duration-500`} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
