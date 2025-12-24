"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "../components/Header";
import { BackgroundBlobs } from "../components/layout/BackgroundBlobs";
import {
    Book,
    Terminal,
    Settings,
    Shield,
    Zap,
    Code,
    ChevronRight,
    Search,
    Copy,
    Check,
    Cpu,
    Database,
    Globe,
    Lock
} from "lucide-react";

interface DocSection {
    id: string;
    title: string;
    icon: any;
    content: React.ReactNode;
}

const docsData: DocSection[] = [
    {
        id: "getting-started",
        title: "Getting Started",
        icon: Book,
        content: (
            <div className="space-y-8">
                <div>
                    <h2 className="text-3xl font-medium mb-4">Introduction</h2>
                    <p className="text-neutral-400 leading-relaxed">
                        SQLBots is a high-performance, AI-driven SQL injection testing engine designed for precision and scale.
                        It combines traditional scanning techniques with advanced inference models to bypass modern defenses.
                    </p>
                </div>
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 italic text-neutral-400">
                    "The goal of SQLBots is not just to find vulnerabilities, but to provide actionable intelligence for security researchers."
                </div>
                <div>
                    <h3 className="text-xl font-medium mb-4">Core Principles</h3>
                    <ul className="space-y-4">
                        {[
                            { t: "Intelligence", d: "Context-aware payload generation based on server response patterns." },
                            { t: "Performance", d: "Asynchronous multi-threaded execution for massive domain horizontal scales." },
                            { t: "Stealth", d: "Advanced noise generation and temporal steganography to evade AI-based WAFs." }
                        ].map((item, i) => (
                            <li key={i} className="flex gap-4">
                                <div className="w-1.5 h-1.5 rounded-full bg-white mt-2.5 flex-shrink-0" />
                                <div>
                                    <span className="text-white font-medium">{item.t}:</span>{" "}
                                    <span className="text-neutral-400">{item.d}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        )
    },
    {
        id: "installation",
        title: "Installation",
        icon: Terminal,
        content: (
            <div className="space-y-8">
                <div>
                    <h2 className="text-3xl font-medium mb-4">Environment Setup</h2>
                    <p className="text-neutral-400 mb-6">
                        SQLBots is distributed as a standalone binary for maximum portability. No external dependencies are required.
                    </p>

                    <div className="space-y-4">
                        <h3 className="text-lg font-medium">Download Binary</h3>
                        <div className="bg-neutral-900 rounded-xl border border-white/5 p-4 flex items-center justify-between group">
                            <code className="text-neutral-300 font-mono text-sm">curl -L https://api.sqlbots.online/v1/install | sh</code>
                            <button className="p-2 rounded-lg hover:bg-white/5 text-neutral-500 hover:text-white transition-colors">
                                <Copy className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-medium mb-4">Verification</h3>
                    <p className="text-neutral-400 mb-4">Verify the installation by checking the version:</p>
                    <div className="bg-neutral-900 rounded-xl border border-white/5 p-4">
                        <code className="text-neutral-300 font-mono text-sm">sqlbots --version</code>
                        <div className="mt-2 text-neutral-500 font-mono text-xs">sqlbots build v1.0.0 (Dec 24, 2025)</div>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "configuration",
        title: "Configuration",
        icon: Settings,
        content: (
            <div className="space-y-8">
                <div>
                    <h2 className="text-3xl font-medium mb-4">Customizing the Engine</h2>
                    <p className="text-neutral-400">
                        Configuration can be managed via a YAML file or environment variables for CI/CD integration.
                    </p>
                </div>
                <div className="bg-neutral-900 rounded-2xl border border-white/5 p-6 overflow-hidden">
                    <pre className="text-sm font-mono leading-relaxed text-neutral-300">
                        {`# sqlbots.config.yaml
engine:
  threads: 50
  timeout: 15s
  retries: 3

ai_module:
  intelligence_level: 4
  bypass_mode: "aggressive"
  learning_rate: 0.1

stealth:
  user_agent_pool: "desktop_only"
  jitter: 200ms`}
                    </pre>
                </div>
            </div>
        )
    }
];

export default function DocsPage() {
    const [activeSection, setActiveSection] = useState(docsData[0].id);

    return (
        <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-inter">
            <Header />
            <BackgroundBlobs />

            <div className="max-w-[1400px] mx-auto pt-24 px-6 md:px-12 flex flex-col md:flex-row gap-12 min-h-[calc(100vh-64px)]">
                {/* Desktop Sidebar */}
                <aside className="w-full md:w-64 flex-shrink-0 hidden md:block">
                    <div className="sticky top-32 space-y-8">
                        <div>
                            <h3 className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-bold mb-6">Documentation</h3>
                            <nav className="space-y-1">
                                {docsData.map((section) => {
                                    const Icon = section.icon;
                                    const isActive = activeSection === section.id;
                                    return (
                                        <button
                                            key={section.id}
                                            onClick={() => setActiveSection(section.id)}
                                            className={`
                                                w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all group
                                                ${isActive
                                                    ? "bg-white/5 text-white shadow-[0_0_20px_rgba(255,255,255,0.02)]"
                                                    : "text-neutral-500 hover:text-neutral-300 hover:bg-white/[0.02]"}
                                            `}
                                        >
                                            <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-neutral-600 group-hover:text-neutral-400"} transition-colors`} />
                                            {section.title}
                                            {isActive && (
                                                <motion.div
                                                    layoutId="activeDocIndicator"
                                                    className="ml-auto w-1 h-1 rounded-full bg-white"
                                                />
                                            )}
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>

                        <div className="pt-8 border-t border-white/5">
                            <h3 className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-bold mb-6">Core Concepts</h3>
                            <div className="space-y-4">
                                {[
                                    { label: "AI Engines", icon: Cpu },
                                    { label: "WAF Bypass", icon: Shield },
                                    { label: "Data Extraction", icon: Database },
                                    { label: "Network Stack", icon: Globe }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 px-4 text-sm text-neutral-500 group cursor-not-allowed opacity-50">
                                        <item.icon className="w-4 h-4" />
                                        <span>{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <div className="flex-1 max-w-3xl pb-24">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSection}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <nav className="flex items-center gap-2 text-xs text-neutral-600 mb-8 md:hidden">
                                <span>Docs</span>
                                <ChevronRight className="w-3 h-3" />
                                <span className="text-neutral-400">{docsData.find(s => s.id === activeSection)?.title}</span>
                            </nav>

                            <div className="relative">
                                {docsData.find(s => s.id === activeSection)?.content}
                            </div>

                            {/* Navigation Footer */}
                            <div className="mt-20 pt-10 border-t border-white/5 flex items-center justify-between">
                                {docsData.findIndex(s => s.id === activeSection) > 0 ? (
                                    <button
                                        onClick={() => setActiveSection(docsData[docsData.findIndex(s => s.id === activeSection) - 1].id)}
                                        className="flex flex-col items-start group"
                                    >
                                        <span className="text-[10px] uppercase tracking-widest text-neutral-600 mb-2">Previous</span>
                                        <span className="text-neutral-400 group-hover:text-white transition-colors">{docsData[docsData.findIndex(s => s.id === activeSection) - 1].title}</span>
                                    </button>
                                ) : <div />}

                                {docsData.findIndex(s => s.id === activeSection) < docsData.length - 1 ? (
                                    <button
                                        onClick={() => setActiveSection(docsData[docsData.findIndex(s => s.id === activeSection) + 1].id)}
                                        className="flex flex-col items-end group"
                                    >
                                        <span className="text-[10px] uppercase tracking-widest text-neutral-600 mb-2">Next</span>
                                        <span className="text-neutral-400 group-hover:text-white transition-colors">{docsData[docsData.findIndex(s => s.id === activeSection) + 1].title}</span>
                                    </button>
                                ) : <div />}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Table of Contents (Right Sidebar) */}
                <aside className="w-64 flex-shrink-0 hidden xl:block">
                    <div className="sticky top-32">
                        <h3 className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-bold mb-6">On this page</h3>
                        <div className="space-y-4 border-l border-white/5 pl-6">
                            <div className="text-xs text-white">Overview</div>
                            <div className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors cursor-pointer">Deep Dive</div>
                            <div className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors cursor-pointer">Standard Usage</div>
                            <div className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors cursor-pointer">Best Practices</div>
                        </div>

                        <div className="mt-16 p-6 rounded-2xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5">
                            <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                                Need custom integration support for enterprise scale?
                            </p>
                            <button className="text-xs text-white font-medium hover:underline">Contact Support &rarr;</button>
                        </div>
                    </div>
                </aside>
            </div>
        </main>
    );
}
