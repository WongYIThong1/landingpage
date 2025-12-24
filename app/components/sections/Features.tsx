"use client";

import { motion } from "framer-motion";
import { Brain, ShieldAlert, LineChart, Terminal, Database, Zap, Target, ShieldOff } from "lucide-react";
import { containerVariants, itemVariants } from "@/app/lib/animations";

export function Features() {
    return (
        <section id="features" className="relative min-h-screen flex items-center justify-center bg-neutral-950/50">
            <div className="max-w-7xl mx-auto px-6 w-full">
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                >
                    {/* Large Card: AI Target Analysis */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="group relative md:col-span-2 overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/30 p-8 hover:bg-neutral-900/50 hover:border-white/20 transition-all duration-300"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                            <Target className="w-24 h-24 text-white" />
                        </div>
                        <div className="relative z-10">
                            <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center border border-white/5 mb-4 group-hover:scale-110 transition-transform">
                                <Brain className="w-5 h-5 text-white" />
                            </div>
                            <h3 className="text-xl font-medium text-white mb-2">
                                AI Target Analysis
                            </h3>
                            <p className="text-sm text-neutral-400 max-w-sm">
                                Evaluates parameters for injection potential, automatically
                                selects appropriate payloads, and improves decision-making using active learning.
                            </p>
                        </div>
                    </motion.div>

                    {/* WAF Bypass Card */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/30 p-8 hover:bg-neutral-900/50 hover:border-white/20 transition-all duration-300"
                    >
                        <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center border border-white/5 mb-4 group-hover:scale-110 transition-transform">
                            <ShieldOff className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-medium text-white mb-2">WAF Bypass</h3>
                        <p className="text-sm text-neutral-400">
                            Advanced techniques to circumvent Web Application Firewalls and security layers.
                        </p>
                    </motion.div>

                    {/* Database Dumping */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/30 p-8 hover:bg-neutral-900/50 hover:border-white/20 transition-all duration-300"
                    >
                        <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center border border-white/5 mb-4 group-hover:scale-110 transition-transform">
                            <Database className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-medium text-white mb-2">
                            Database Dumping
                        </h3>
                        <p className="text-sm text-neutral-400">
                            Extracts database structure and data once injection is confirmed.
                        </p>
                    </motion.div>

                    {/* ML Response Analysis */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/30 p-8 hover:bg-neutral-900/50 hover:border-white/20 transition-all duration-300"
                    >
                        <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center border border-white/5 mb-4 group-hover:scale-110 transition-transform">
                            <LineChart className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-medium text-white mb-2">
                            ML Response Analysis
                        </h3>
                        <p className="text-sm text-neutral-400">
                            Analyzes response patterns and signals using machine learning.
                        </p>
                    </motion.div>

                    {/* Performance Optimized */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/30 p-8 hover:bg-neutral-900/50 hover:border-white/20 transition-all duration-300"
                    >
                        <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center border border-white/5 mb-4 group-hover:scale-110 transition-transform">
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-medium text-white mb-2">Performance Optimized</h3>
                        <p className="text-sm text-neutral-400">
                            Built for speed with lightweight processing and efficient execution.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
