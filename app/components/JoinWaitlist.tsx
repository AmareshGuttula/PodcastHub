"use client";

import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "./ui/Layout";

export default function JoinWaitlist() {
    const shouldReduceMotion = useReducedMotion();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Orbital elements distributed: 1 on ring 1, 3 on ring 2, 6 on ring 3
    // Durations are now synchronized per ring to prevent collisions
    const orbitalElements = [
        // Ring 1 (Inner) - 1 element

        // Ring 2 (Middle) - 3 elements (spaced 120deg)
        { id: 2, ring: 2, angle: 0, type: 'avatar', color: "purple", duration: 40, image: "/ring/1.png" },
        { id: 3, ring: 2, angle: 120, type: 'avatar', color: 'purple', duration: 40, image: "/host/2.png" },
        { id: 4, ring: 2, angle: 240, type: 'avatar', color: "indigo", duration: 40, image: "/ring/2.png" },

        // Ring 3 (Outer) - 6 elements (spaced 60deg)
        { id: 5, ring: 3, angle: 0, type: 'avatar', color: "emerald", duration: 50, image: "/ring/3.png" },
        { id: 6, ring: 3, angle: 60, type: 'avatar', color: 'emerald', duration: 50, image: "/host/1.png" },
        { id: 7, ring: 3, angle: 120, type: 'sticker', icon: "09", duration: 50, isLabel: true },
        { id: 8, ring: 3, angle: 180, type: 'avatar', color: "purple", duration: 50, image: "/ring/4.png" },
        { id: 9, ring: 3, angle: 240, type: 'sticker', icon: "🎧", duration: 50 },
        { id: 10, ring: 3, angle: 300, type: 'avatar', color: "indigo", duration: 50, image: "/ring/5.png" },
    ];

    const rings = [1, 2, 3]; // Scale levels for rings

    // We only use the motion-reduced initial state after mounting
    const sectionInitial = !mounted ? { opacity: 0, y: 40 } : (shouldReduceMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: 40 });
    const cardInitial = !mounted ? { scale: 0.9, opacity: 0 } : (shouldReduceMotion ? { opacity: 0 } : { scale: 0.9, opacity: 0 });

    return (
        <motion.section
            id="subscribe"
            initial={sectionInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="py-24 md:py-48 bg-black relative overflow-hidden"
        >
            {/* Background Orbital Rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none flex items-center justify-center">
                {rings.map((ring) => (
                    <div
                        key={ring}
                        className="absolute border border-white/15 rounded-full"
                        style={{
                            width: `${ring * 240}px`,
                            height: `${ring * 240}px`,
                            maxWidth: '90vw',
                            maxHeight: '90vw'
                        }}
                    >
                        {/* Subtle Glow Ring */}
                        <div className="absolute inset-0 rounded-full border border-white/5 blur-[2px]" />
                    </div>
                ))}
            </div>

            {/* Atmospheric Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none" />

            <Container>
                <div className="relative max-w-5xl mx-auto py-12 md:py-24 flex flex-col items-center">

                    {/* Concentric Floating Orbital Elements */}
                    <div className="absolute inset-0 pointer-events-none hidden md:block">
                        {orbitalElements.map((el) => {
                            const radius = el.ring * 120;
                            const angleInRad = (el.angle * Math.PI) / 180;
                            const x = Number((Math.cos(angleInRad) * radius).toFixed(1));
                            const y = Number((Math.sin(angleInRad) * radius).toFixed(1));

                            return (
                                <motion.div
                                    key={el.id}
                                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                                    animate={shouldReduceMotion ? {} : {
                                        rotate: [0, 360],
                                    }}
                                    transition={{
                                        duration: el.duration,
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                >
                                    <div
                                        className="relative"
                                        style={{ transform: `translate(${x}px, ${y}px) rotate(-${el.angle}deg)` }}
                                    >
                                        {el.type === 'avatar' ? (
                                            <div className="w-16 h-16 rounded-full border-[6px] border-white bg-zinc-800 shadow-2xl overflow-hidden flex items-center justify-center">
                                                {el.image ? (
                                                    <div
                                                        className="w-full h-full"
                                                        style={{ backgroundImage: `url('${el.image}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                                                    />
                                                ) : (
                                                    <div className={`w-full h-full bg-${el.color}-500/20 flex items-center justify-center`}>
                                                        <svg className="w-8 h-8 text-zinc-500" fill="currentColor" viewBox="0 0 24 24">
                                                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                                        </svg>
                                                    </div>
                                                )}
                                            </div>
                                        ) : el.isLabel ? (
                                            <div className="w-14 h-16 bg-white rounded-lg shadow-xl flex items-center justify-center text-zinc-900 font-bold text-2xl border-t-8 border-green-500 overflow-hidden rotate-12">
                                                {el.icon}
                                            </div>
                                        ) : (
                                            <div className="p-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl">
                                                <span className="text-3xl filter drop-shadow-md">{el.icon}</span>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Center Content Composition */}
                    <div className="relative z-10 flex flex-col items-center justify-center pt-8 md:pt-16">
                        {/* Speech Bubble Glass Card */}
                        <motion.div
                            initial={cardInitial}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="relative z-20 mb-10 max-w-sm w-full"
                        >
                            <div className="bg-zinc-900/40 backdrop-blur-[60px] border border-white/20 rounded-[2.5rem] p-8 md:p-10 shadow-[0_48px_96px_-24px_rgba(0,0,0,0.8)] text-center ring-1 ring-white/10 relative overflow-visible">
                                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/10 to-transparent rounded-[2.5rem] pointer-events-none" />

                                <p className="relative z-10 text-white font-medium text-lg md:text-xl leading-relaxed tracking-tight">
                                    "Stories are the invisible threads that bind us. Be part of the conversation."
                                </p>


                            </div>
                        </motion.div>

                        {/* CTA Actions */}
                        <div className="relative z-30 flex flex-col items-center">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                                className="group px-7 py-3 bg-zinc-900 border border-white/20 text-white font-bold text-base rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 mb-10 flex items-center gap-2.5 relative overflow-hidden"
                                aria-label="Join Waitlist"
                            >
                                <span className="relative z-10">Join Waitlist</span>
                                <div className="relative z-10 p-1 bg-white/10 rounded-full group-hover:translate-x-1 transition-transform">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                            </motion.button>


                        </div>
                    </div>
                </div>
            </Container>
        </motion.section>
    );
}
