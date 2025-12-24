"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "../components/Header";
import { BackgroundBlobs } from "../components/layout/BackgroundBlobs";
import { Terminal, Plus, Sparkles, Bug, ChevronDown } from "lucide-react";

interface ChangelogEntry {
    version: string;
    date: string;
    description: string;
    badges: string[];
    changes: {
        type: "added" | "improved" | "fixed" | "changed";
        text: string;
    }[];
}

const changelogData: ChangelogEntry[] = [
    {
        version: "v1.0.0",
        date: "Dec 24, 2025",
        description: "Official public release of SQLbots. A unified, intelligence-driven engine for automated SQL vulnerability discovery and extraction.",
        badges: ["Initial Release", "Mainnet"],
        changes: []
    }
];

function ChangeCategory({ title, items, icon: Icon, defaultOpen = false }: { title: string, items: any[], icon: any, defaultOpen?: boolean }) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-colors rounded-xl">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between py-4 px-4 group"
            >
                <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-lg bg-neutral-900 border border-white/5 text-neutral-400 group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-semibold tracking-wide uppercase text-neutral-300 group-hover:text-white transition-colors">{title}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-neutral-500 font-bold group-hover:text-neutral-300 transition-colors">{items.length}</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-neutral-600 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <div className="pb-6 pt-1 space-y-3 pl-14 pr-6">
                            {items.length > 0 ? (
                                items.map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-3">
                                        <div className="w-1 h-1 rounded-full bg-neutral-700 mt-2 flex-shrink-0" />
                                        <span className="text-neutral-400 text-sm leading-relaxed">{item.text}</span>
                                    </div>
                                ))
                            ) : (
                                <span className="text-neutral-500 text-xs italic">No entries yet.</span>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function ChangelogPage() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-inter">
            <Header />
            <BackgroundBlobs />

            <div className="pt-32 pb-24 px-6">
                <div className="max-w-4xl mx-auto">
                    {/* Header Section */}
                    <div className="mb-24">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-3 text-neutral-500 mb-6"
                        >
                            <Terminal className="w-4 h-4" />
                            <span className="text-sm tracking-[0.2em] uppercase font-medium">Project Updates</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-5xl md:text-8xl font-medium tracking-tight mb-8"
                        >
                            {"Changelog".split("").map((char, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{
                                        duration: 0.05,
                                        delay: index * 0.05,
                                        ease: "easeIn"
                                    }}
                                >
                                    {char}
                                </motion.span>
                            ))}
                            <motion.span
                                animate={{ opacity: [1, 0] }}
                                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                                className="inline-block w-[4px] h-[0.8em] bg-white ml-2 align-middle"
                            />
                        </motion.h1>
                    </div>

                    {/* Timeline */}
                    <div className="relative space-y-16">
                        {/* Vertical line connector */}
                        <div className="absolute left-[35px] top-10 bottom-0 w-[1px] bg-gradient-to-b from-white/20 via-white/5 to-transparent hidden md:block" />

                        {changelogData.map((entry, idx) => {
                            const added = entry.changes.filter(c => c.type === "added");
                            const improved = entry.changes.filter(c => c.type === "improved" || c.type === "changed");
                            const fixed = entry.changes.filter(c => c.type === "fixed");

                            return (
                                <motion.div
                                    key={entry.version}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="relative md:pl-20"
                                >
                                    {/* Circle marker on timeline */}
                                    <div className="absolute left-[24px] top-[34px] w-[23px] h-[23px] rounded-full bg-black border border-white/20 hidden md:flex items-center justify-center z-10 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                                        <div className="w-[7px] h-[7px] rounded-full bg-neutral-400" />
                                    </div>

                                    <div className="p-8 rounded-[40px] bg-neutral-900/40 border border-white/5 backdrop-blur-sm shadow-2xl">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                                            <div>
                                                <div className="flex items-center gap-4 mb-2">
                                                    <h2 className="text-4xl font-semibold tracking-tight tabular-nums">{entry.version}</h2>
                                                    <div className="flex gap-2">
                                                        {entry.badges.map(badge => (
                                                            <span key={badge} className="text-[10px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-400 uppercase tracking-widest font-bold">
                                                                {badge}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="text-sm text-neutral-500 font-medium tabular-nums">{entry.date}</div>
                                            </div>
                                        </div>

                                        <p className="text-neutral-400 leading-relaxed mb-10 text-lg">
                                            {entry.description}
                                        </p>

                                        {/* Categorized Accordions */}
                                        <div className="space-y-1 bg-white/[0.02] rounded-3xl border border-white/5 overflow-hidden">
                                            <ChangeCategory title="Added" items={added} icon={Plus} />
                                            <ChangeCategory title="Improvements" items={improved} icon={Sparkles} />
                                            <ChangeCategory title="Bug Fixes" items={fixed} icon={Bug} />
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </main>
    );
}
