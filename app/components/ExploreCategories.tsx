"use client";

import { motion } from "framer-motion";
import { Container, Grid } from "./ui/Layout";

const categories = [
    {
        name: "Business",
        gradient: "from-indigo-600 to-blue-700",
        shadow: "shadow-indigo-500/20",
        icon: (
            <svg className="w-8 h-8 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        ),
    },
    {
        name: "Tech",
        gradient: "from-emerald-600 to-green-700",
        shadow: "shadow-emerald-500/20",
        icon: (
            <svg className="w-8 h-8 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 21h6l-.75-4M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        name: "Health Care",
        gradient: "from-emerald-500 to-teal-600",
        shadow: "shadow-emerald-500/20",
        icon: (
            <svg className="w-8 h-8 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
    },
    {
        name: "Self Growth",
        gradient: "from-rose-500 to-orange-500",
        shadow: "shadow-rose-500/20",
        icon: (
            <svg className="w-8 h-8 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
        ),
    },
    {
        name: "Crypto",
        gradient: "from-purple-600 to-violet-700",
        shadow: "shadow-purple-500/20",
        icon: (
            <svg className="w-8 h-8 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M12 16V15" />
            </svg>
        ),
    },
];

export default function ExploreCategories() {
    return (
        <section className="py-24 bg-black relative">
            <Container>
                <Grid className="mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="col-span-12"
                    >
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">
                            Explore Categories
                        </h2>
                        <div className="h-1.5 w-24 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full" />
                    </motion.div>
                </Grid>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        visible: { transition: { staggerChildren: 0.1 } },
                    }}
                    className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-10 gap-4 md:gap-6"
                >
                    {categories.map((cat) => (
                        <motion.div
                            key={cat.name}
                            variants={{
                                hidden: { opacity: 0, y: 30 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
                            }}
                            whileHover={{
                                scale: 1.05,
                                transition: { duration: 0.2 }
                            }}
                            className={`col-span-2 md:col-span-2 lg:col-span-2 relative h-48 md:h-64 rounded-[2rem] p-8 cursor-pointer overflow-hidden flex flex-col justify-between group bg-gradient-to-br ${cat.gradient} ${cat.shadow} shadow-2xl`}
                        >
                            {/* Animated Pulse Overlay */}
                            <motion.div
                                animate={{ opacity: [0, 0.15, 0] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute inset-0 bg-white"
                            />

                            <div className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1">
                                {cat.icon}
                            </div>

                            <h3 className="relative z-10 text-xl md:text-2xl font-black text-white leading-tight uppercase transition-all duration-300 group-hover:scale-110 origin-left">
                                {cat.name}
                            </h3>

                            {/* Background Glow */}
                            <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 bg-white/10 blur-[60px] rounded-full group-hover:bg-white/20 transition-colors" />
                        </motion.div>
                    ))}
                </motion.div>
            </Container>
        </section>
    );
}
