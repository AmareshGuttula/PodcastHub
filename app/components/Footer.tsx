"use client";

import { motion } from "framer-motion";
import { Container, Grid } from "./ui/Layout";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-12 bg-black border-t border-white/5">
            <Container>
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-xl font-bold text-white tracking-tighter"
                    >
                        PODCAST<span className="text-transparent bg-clip-text bg-[image:var(--primary-gradient)]">HUB</span>
                    </motion.div>

                    {/* Socials */}
                    <div className="flex items-center gap-8">
                        {[
                            { name: "Twitter", path: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" },
                            { name: "Instagram", path: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M7.5 21h9a4.5 4.5 0 004.5-4.5v-9A4.5 4.5 0 0016.5 3h-9A4.5 4.5 0 003 7.5v9A4.5 4.5 0 007.5 21z" },
                            { name: "YouTube", path: "M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 00-1.94 2C1 8.11 1 12 1 12s0 3.89.46 5.58a2.78 2.78 0 001.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 001.94-2C23 15.89 23 12 23 12s0-3.89-.46-5.58z" }
                        ].map((social) => (
                            <motion.a
                                key={social.name}
                                href={`#${social.name.toLowerCase()}`}
                                whileHover={{ y: -3, color: "#fff" }}
                                className="text-zinc-500 transition-colors"
                                aria-label={social.name}
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                    <path d={social.path} />
                                </svg>
                            </motion.a>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/5 text-xs text-zinc-600 font-medium tracking-wide uppercase">
                    <p>© {currentYear} PodcastHub. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#privacy" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
                        <a href="#terms" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
