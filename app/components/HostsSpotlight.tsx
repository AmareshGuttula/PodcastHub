"use client";

import { motion } from "framer-motion";
import { Container, Grid } from "./ui/Layout";

const hosts = [
    {
        name: "Dr. Ayushmann",
        role: "Lead Researcher & Host",
        bio: "Known for hosting conversations with globally recognized personalities, he explores complex ideas through candid discussions, blending curiosity, intellect, and human insight.",
        episodes: 420,
        color: "emerald",
        image: "/host/1.png",
    },
    {
        name: "Nawazuddin",
        role: "Culture Critic & Storyteller",
        bio: "He is a best language storyteller, known for shaping thoughtful conversations into powerful narratives, with no curse words and no vulgarity, only clarity, meaning, and impact",
        episodes: 450,
        color: "purple",
        image: "/host/2.png",
    },
];

export default function HostsSpotlight() {
    return (
        <section id="hosts" className="py-32 bg-black">
            <Container>
                <Grid className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="col-span-12 text-center lg:text-left"
                    >
                        <span className="text-emerald-500 font-mono text-sm tracking-widest uppercase mb-4 block">Our Voices</span>
                        <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight">Behind the MIC</h2>
                    </motion.div>
                </Grid>

                <div className="space-y-32">
                    {hosts.map((host, idx) => (
                        <Grid
                            key={host.name}
                            className="items-center"
                        >
                            {/* Image with Reveal Mask */}
                            <div className={`col-span-12 lg:col-span-6 overflow-hidden rounded-[2.5rem] relative h-full bg-zinc-900 ${idx % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                                <motion.div
                                    initial={{ x: "-100%" }}
                                    whileInView={{ x: "100%" }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
                                    className="absolute inset-0 bg-white z-20"
                                />
                                <motion.div
                                    initial={{ opacity: 0, scale: 1.2 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, delay: 0.3 }}
                                    className="w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-950 relative"
                                    style={{ backgroundImage: `url('${host.image}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                                >
                                </motion.div>
                            </div>

                            {/* Text Content */}
                            <motion.div
                                initial={{ opacity: 0, x: idx % 2 === 0 ? 30 : -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                                className={`col-span-12 lg:col-span-5 ${idx % 2 === 0 ? 'lg:col-start-8 lg:order-2' : 'lg:col-start-1 lg:order-1'} flex flex-col justify-center`}
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <span className="px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-xs font-mono text-zinc-400">
                                        {host.episodes} EPISODES
                                    </span>
                                    <div className="h-px flex-1 bg-white/10" />
                                </div>

                                <h3 className="text-4xl md:text-6xl font-bold text-white mb-4 italic leading-tight">
                                    {host.name}
                                </h3>
                                <p className="text-xl text-emerald-500 font-medium mb-8">
                                    {host.role}
                                </p>
                                <p className="text-zinc-400 text-lg leading-relaxed max-w-xl">
                                    {host.bio}
                                </p>

                                <motion.button
                                    whileHover={{ x: 10 }}
                                    className="flex items-center gap-4 mt-12 text-white font-bold group"
                                >
                                    VIEW PROFILE
                                    <span className="w-12 h-px bg-white transition-all group-hover:w-20" />
                                </motion.button>
                            </motion.div>
                        </Grid>
                    ))}
                </div>
            </Container>
        </section>
    );
}
