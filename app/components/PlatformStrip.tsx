"use client";

import { motion } from "framer-motion";
import { Container, Grid } from "./ui/Layout";

const platforms = [
    {
        name: "Spotify",
        brandColor: "#1DB954",
        hoverClass: "hover:text-[#1DB954]",
        icon: (
            <svg className="w-8 h-8 transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
            </svg>
        ),
    },
    {
        name: "Apple Podcasts",
        brandColor: "#872EC4",
        hoverClass: "hover:text-[#A259FF]",
        icon: (
            <svg className="w-8 h-8 transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 11.5c.28 0 .5.22.5.5v5c0 .28-.22.5-.5.5s-.5-.22-.5-.5v-5c0-.28.22-.5.5-.5zm10 0c.28 0 .5.22.5.5v5c0 .28-.22.5-.5.5s-.5-.22-.5-.5v-5c0-.28.22-.5.5-.5zm6.81 1.02c.04.28.19.78.19 1.48 0 3.31-2.69 6-6 6-1.66 0-3.16-.67-4.25-1.76l-1.64 1.63c-.42.42-1.1.42-1.52 0l-1.63-1.63C7.94 19.33 6.44 20 4.78 20c-3.31 0-6-2.69-6-6 0-1.66.67-3.16 1.76-4.25l1.63-1.64c.2-.2.47-.31.75-.31.28 0 .55.11.75.31l1.64 1.64C5.83 10.3 6.94 11 8.21 11c1.27 0 2.38-.7 3.09-1.75l1.64-1.64c.42-.42 1.1-.42 1.52 0l1.64 1.64c1.09-1.09 2.59-1.75 4.25-1.75.7 0 1.2.15 1.48.19.28.04.5.3.46.59zM9.5 12c-1.38 0-2.5 1.12-2.5 2.5 0 .73.32 1.39.82 1.85l2.45-2.45c-.2-.04-.42-.08-.66-.08.01.24-.03.52.07.72l-1.87 1.87c.46.5 1.12.82 1.85.82 1.38 0 2.5-1.12 2.5-2.5 0-.73-.32-1.39-.82-1.85l-1.84 1.84v-.71h-1.42l1.42-1.42C9.9 12.08 9.7 12 9.5 12z" />
            </svg>
        ),
    },
    {
        name: "Google Podcasts",
        brandColor: "#4285F4",
        hoverClass: "hover:text-[#4285F4]",
        icon: (
            <svg className="w-8 h-8 transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.383 0 0 5.383 0 12s5.383 12 12 12 12-5.383 12-12S18.617 0 12 0zm-8.496 11.238c0-1.7.545-2.924 1.287-3.951.748-1.042 1.746-1.776 2.898-1.928.324 1.056.408 1.944.408 2.052 0 3.324-1.14 5.304-2.82 5.676-.624.132-1.404-.324-1.773-1.849zm16.992 0c-.372 1.536-1.152 1.992-1.776 1.848-1.68-.372-2.82-2.352-2.82-5.676 0-.108.084-.984.408-2.052 1.152.144 2.148.888 2.892 1.92 1.512 2.088 1.584 3.756 1.296 3.96zm-9.742 6.845v-9.155h2.51v9.155a5.534 5.534 0 0 1-1.255.138c-.426 0-.853-.048-1.255-.138z" />
            </svg>
        ),
    },
    {
        name: "SoundCloud",
        brandColor: "#FF3300",
        hoverClass: "hover:text-[#FF3300]",
        icon: (
            <svg className="w-8 h-8 transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.56 8.87V17h.01v-.01h-.01v-8.12zm-3.268 2.378L6.756 17h.932l1.639-5.752-1.035.001zm3.268.325h-.005v5.305l.006-.005V11.573zm-6.42.923L4.172 17h.788l.685-4.504-.504.004zm12.388.083c.094.02.189.043.284.07-.037-.624-.316-1.168-.758-1.547-.456-.39-1.037-.53-1.59-.444-.658-1.527-2.161-2.593-3.906-2.593-.119 0-.236.005-.353.015v8.943h4.426c1.077 0 1.951-.874 1.951-1.951 0-.693-.36-1.311-.908-1.666l.854.173zM1.968 13.945l-.46.003L2.292 17.1c.421 0 .759-.338.759-.759v-1.656c0-.421-.338-.759-.759-.759z" />
            </svg>
        ),
    }
];

export default function PlatformStrip() {
    return (
        <div className="w-full bg-black/80 backdrop-blur-sm border-y border-white/5 py-8">
            <Container>
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        visible: { transition: { staggerChildren: 0.1 } },
                    }}
                    className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-8 opacity-60 hover:opacity-100 transition-opacity duration-500"
                >
                    {platforms.map((platform, index) => (
                        <motion.div
                            key={platform.name}
                            variants={{
                                hidden: { opacity: 0, y: 10 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                            }}
                            whileHover={{
                                scale: 1.1,
                                color: platform.brandColor,
                                textShadow: `0 0 8px ${platform.brandColor}80`,
                                filter: `drop-shadow(0 0 8px ${platform.brandColor}60)`
                            }}
                            className="col-span-2 md:col-span-2 lg:col-span-3 flex items-center justify-center gap-3 text-zinc-400 transition-all duration-300 cursor-pointer group"
                        >
                            <div className="opacity-80 group-hover:opacity-100 transition-opacity">
                                {platform.icon}
                            </div>
                            <span className="text-lg font-medium hidden md:block">{platform.name}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </Container>
        </div>
    );
}
