"use client";

import { motion } from "framer-motion";
import { Globe, Search, Brain, ShieldAlert, Database, ArrowRight } from "lucide-react";
import { containerVariants, itemVariants } from "@/app/lib/animations";

const steps = [
    {
        icon: Globe,
        title: "Domains",
        description: "Input targets",
    },
    {
        icon: Search,
        title: "Crawl",
        description: "Discover endpoints",
    },
    {
        icon: Brain,
        title: "AI Analyze",
        description: "Pattern recognition",
    },
    {
        icon: ShieldAlert,
        title: "Detect",
        description: "Exploit search",
    },
    {
        icon: Database,
        title: "Dump",
        description: "Data extraction",
    },
];

export function Workflow() {
    return (
        <section className="py-24 bg-neutral-950 relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-medium text-white mb-4"
                    >
                        How SQLbots Work
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-neutral-400 max-w-xl mx-auto"
                    >
                        Our automated engine follows a precise multi-stage process to identify and extract data safely and efficiently.
                    </motion.p>
                </div>

                <motion.div
                    className="relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                >
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col md:flex-row items-center flex-1 group">
                            <motion.div
                                variants={itemVariants}
                                className="flex flex-col items-center text-center relative z-10"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300 shadow-xl shadow-white/[0.02]">
                                    <step.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-lg font-medium text-white mb-1">{step.title}</h3>
                                <p className="text-xs text-neutral-500 uppercase tracking-widest">{step.description}</p>
                            </motion.div>

                            {index < steps.length - 1 && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 + index * 0.1 }}
                                    className="hidden md:flex items-center justify-center flex-1 px-2"
                                >
                                    <ArrowRight className="w-6 h-6 text-neutral-700" />
                                </motion.div>
                            )}

                            {/* Mobile vertical line */}
                            {index < steps.length - 1 && (
                                <div className="md:hidden h-8 w-px bg-white/10 my-2" />
                            )}
                        </div>
                    ))}

                    {/* Background decoration line (Desktop only) */}
                    <div className="absolute top-8 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/5 to-transparent -z-10 hidden md:block" />
                </motion.div>
            </div>
        </section>
    );
}
