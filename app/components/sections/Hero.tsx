"use client";

import { motion } from "framer-motion";
import { ChevronRight, PlayCircle } from "lucide-react";
import { containerVariants, itemVariants } from "@/app/lib/animations";

export function Hero() {
    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <motion.div
                className="max-w-7xl mx-auto px-6 relative z-10 text-center w-full"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <motion.h1
                    variants={itemVariants}
                    className="text-4xl md:text-6xl lg:text-7xl font-medium text-white tracking-tight mb-6 leading-[1.1] max-w-5xl mx-auto flex flex-col items-center"
                >
                    <span>Experience liftoff</span>
                    <span className="text-2xl md:text-3xl lg:text-4xl text-neutral-500 whitespace-nowrap">
                        with an AI‑powered SQL injection engine
                    </span>
                </motion.h1>

                <motion.p
                    variants={itemVariants}
                    className="text-base md:text-lg text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
                >
                    A unified AI‑driven engine that discovers, exploits SQL injection, and
                    dumps databases — faster and fully automated.
                </motion.p>

                <motion.div
                    variants={itemVariants}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
                >
                    <a
                        href="#pricing"
                        className="h-10 px-6 rounded-full bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-all flex items-center gap-2 group cursor-pointer active:scale-95"
                    >
                        Buy Now
                        <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                    <a
                        href="#features"
                        className="h-10 px-6 rounded-full border border-white/10 text-neutral-300 text-sm font-medium hover:bg-white/5 transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                    >
                        <PlayCircle className="w-4 h-4" />
                        Learn More
                    </a>
                </motion.div>
            </motion.div>
        </section>
    );
}
