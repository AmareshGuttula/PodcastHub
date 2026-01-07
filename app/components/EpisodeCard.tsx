"use client";

import { motion } from "framer-motion";

interface EpisodeCardProps {
    title: string;
    category: string;
    description: string;
    duration: string;
    color: string;
    index: number;
    image?: string;
}

export default function EpisodeCard({ title, category, description, duration, color, index, image }: EpisodeCardProps) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
            }}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
            className="group relative h-[420px] w-full cursor-pointer"
        >


            <div className="relative h-full w-full bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden flex flex-col hover:border-white/20 transition-colors">
                {/* Image Placeholder */}
                <div
                    className={`h-[200px] w-full bg-gradient-to-br from-zinc-800 to-zinc-900 relative overflow-hidden`}
                    style={image ? { backgroundImage: `url('${image}')`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
                >
                    <div className={`absolute inset-0 bg-${color}-500/10 group-hover:bg-${color}-500/20 transition-colors ${image ? 'bg-black/20 group-hover:bg-black/10' : ''}`} />

                    {/* Abstract Shape */}
                    <motion.div
                        className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-${color}-500/30 blur-2xl`}
                        whileHover={{ scale: 1.5 }}
                    />

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg"
                        >
                            <svg className="w-6 h-6 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </motion.div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                        <span className={`text-xs font-semibold tracking-wider uppercase text-${color}-400 mb-2 block`}>
                            {category}
                        </span>
                        <h3 className="text-xl font-bold text-white leading-tight mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-400 transition-all">
                            {title}
                        </h3>
                        <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed">
                            {description}
                        </p>
                    </div>

                    <div className="flex items-center justify-between text-xs text-zinc-500 font-mono border-t border-white/5 pt-4 mt-2">
                        <span>EP {index + 1}</span>
                        <span>{duration}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
