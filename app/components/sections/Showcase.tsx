"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const tabs = [
    { id: "tasks", label: "Tasks" },
    { id: "task-builder", label: "Tasks Builder" },
    { id: "task-lookup", label: "Tasks Lookup" },
    { id: "task-settings", label: "Tasks Settings" },
    { id: "machines", label: "Machines" },
    { id: "files", label: "Files" },
    { id: "settings", label: "Settings" },
];

export function Showcase() {
    const [activeTab, setActiveTab] = useState("tasks");

    return (
        <section id="showcase" className="relative flex flex-col items-center justify-center py-10 bg-neutral-950">
            <div className="max-w-7xl mx-auto px-6 w-full flex flex-col items-center">
                {/* Header Text */}
                <div className="text-center mb-8">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-2xl md:text-3xl font-medium text-white mb-3"
                    >
                        Powerful Dashboard
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-neutral-400 max-w-md mx-auto text-sm"
                    >
                        A unified interface to manage tasks, monitor attack nodes, and access extracted data.
                    </motion.p>
                </div>

                {/* Unified Card Container */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="relative w-full max-w-3xl rounded-2xl border border-white/10 bg-neutral-925 overflow-hidden shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] flex flex-col"
                >
                    {/* Internal Top Navigation (Matching the image style) */}
                    <div className="w-full h-12 border-b border-white/5 bg-neutral-900/40 flex items-center px-4 overflow-x-auto no-scrollbar gap-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`relative px-4 py-1 rounded-lg text-xs font-medium transition-all duration-300 whitespace-nowrap ${activeTab === tab.id
                                    ? "text-black"
                                    : "text-neutral-500 hover:text-neutral-300"
                                    }`}
                            >
                                {activeTab === tab.id && (
                                    <motion.div
                                        layoutId="activeTabBackground"
                                        className="absolute inset-0 bg-neutral-300 rounded-lg"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10">{tab.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Card Content Area - No fixed aspect ratio, height adapts to content */}
                    <div className="relative w-full h-auto min-h-[400px] bg-neutral-950 flex flex-col">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className="w-full h-full relative"
                            >
                                {/* Image displays here and fills the whole area */}
                                <img
                                    src={`/images/${activeTab}.png`}
                                    alt={activeTab}
                                    className="w-full h-auto block"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                        e.currentTarget.parentElement!.classList.add('flex', 'items-center', 'justify-center');
                                    }}
                                />

                                {/* Fallback if image is missing */}
                                <div className="absolute inset-0 flex items-center justify-center bg-neutral-900/50 pointer-events-none group-data-[img-error=true]:flex hidden">
                                    <div className="text-center">
                                        <div className="text-white/10 text-2xl font-bold uppercase tracking-widest mb-2 font-mono">
                                            {activeTab}
                                        </div>
                                        <div className="text-neutral-600 text-[10px]">
                                            Missing: /images/{activeTab}.png
                                        </div>
                                    </div>
                                </div>

                            </motion.div>
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
