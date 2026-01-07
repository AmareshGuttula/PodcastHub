"use client";

import { motion } from "framer-motion";
import EpisodeCard from "./EpisodeCard";
import { Container, Grid } from "./ui/Layout";

const episodes = [
    {
        title: "You Are Not Lazy",
        category: "Technology",
        description:
            "A deep conversation on discipline, mindset, and why procrastination is often misunderstood in today’s world.",
        duration: "58 min",
        color: "yellow",
        image: "/Episode/1.png",
    },
    {
        title: "Where Every Question Starts a Story",
        category: "Design",
        description:
            "Thought-provoking conversations that spark curiosity, creativity, and meaningful storytelling.",
        duration: "1 hr 12 min",
        color: "emerald",
        image: "/Episode/2.png",
    },
    {
        title: "NASA vs SpaceX",
        category: "Science",
        description:
            "A clear breakdown of innovation, competition, and the future of space exploration.",
        duration: "1 hr 05 min",
        color: "red",
        image: "/Episode/3.png",
    },
];

export default function FeaturedEpisodes() {
    return (
        <section id="episodes" className="py-32 bg-black relative z-10">
            <Container>
                <Grid className="mb-16">
                    <div className="col-span-4 md:col-span-8 lg:col-span-8">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-4xl md:text-5xl font-bold text-white mb-4"
                        >
                            Trending this week
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-zinc-400 max-w-md"
                        >
                            Curated listening experiences that are capturing attention worldwide.
                        </motion.p>
                    </div>

                    <div className="col-span-4 md:col-span-8 lg:col-span-4 flex lg:justify-end items-end">
                        <motion.a
                            href="/episodes"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-white border-b border-white/30 pb-1 hover:border-white transition-colors"
                        >
                            View all episodes
                        </motion.a>
                    </div>
                </Grid>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                        visible: { transition: { staggerChildren: 0.1 } },
                    }}
                    className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-8"
                >
                    {episodes.map((ep, idx) => (
                        <div
                            key={idx}
                            className="col-span-4 md:col-span-4 lg:col-span-4"
                        >
                            <EpisodeCard {...ep} index={idx} />
                        </div>
                    ))}
                </motion.div>
            </Container>
        </section>
    );
}
