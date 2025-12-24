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
    Lock,
    UserPlus,
    Download,
    Upload,
    PlusCircle,
    Play,
    Activity
} from "lucide-react";
import Link from "next/link";

interface DocSection {
    id: string;
    title: string;
    icon: any;
    content: React.ReactNode;
}

const docsData: DocSection[] = [
    {
        id: "getting-started",
        title: "Overview",
        icon: Book,
        content: (
            <div className="space-y-8">
                <div className="mb-16">
                    <motion.h1
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-5xl md:text-8xl font-medium tracking-tight mb-8"
                    >
                        {"Docs".split("").map((char, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{
                                    duration: 0.1,
                                    delay: index * 0.1,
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 group hover:border-white/10 transition-colors">
                        <Globe className="w-5 h-5 text-white mb-4 opacity-50" />
                        <h4 className="text-white font-medium mb-2">Cloud Dashboard</h4>
                        <p className="text-neutral-500 text-sm">Manage tasks, assets, and results from anywhere in the world.</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 group hover:border-white/10 transition-colors">
                        <Terminal className="w-5 h-5 text-white mb-4 opacity-50" />
                        <h4 className="text-white font-medium mb-2">Local Client</h4>
                        <p className="text-neutral-500 text-sm">Your hardware, your IP, your rules. Zero-trust execution architecture.</p>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "step-1",
        title: "1. Account Setup",
        icon: UserPlus,
        content: (
            <div className="space-y-8">
                <div>
                    <h2 className="text-3xl font-medium mb-6">Step 1: Signup & Authentication</h2>
                    <p className="text-neutral-400 mb-8">Access the nerve center of your security operations.</p>

                    <div className="space-y-6">
                        {[
                            {
                                t: "Visit the Dashboard",
                                d: <>Navigate to <a href="https://dash.sqlbots.online/" className="text-white underline hover:text-neutral-300">dash.sqlbots.online</a> and click the <strong>Signup</strong> button.</>
                            },
                            {
                                t: "Register Account",
                                d: "Enter your desired username, password, and the unique License Key provided by our team."
                            },
                            {
                                t: "Verification",
                                d: "Upon successful registration, you will be redirected to the Login page."
                            },
                            {
                                t: "Access Control",
                                d: "Log in with your newly created credentials to enter the workspace."
                            }
                        ].map((item, i) => (
                            <div key={i} className="flex gap-6 group">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-neutral-500 group-hover:text-white transition-colors">
                                    {i + 1}
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-white font-medium">{item.t}</h4>
                                    <p className="text-neutral-500 text-sm leading-relaxed">{item.d}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "step-2",
        title: "2. Client Installation",
        icon: Download,
        content: (
            <div className="space-y-8">
                <div>
                    <h2 className="text-3xl font-medium mb-6">Step 2: Download & Connect</h2>
                    <p className="text-neutral-400 mb-8">Bridging the gap between the cloud and your local environment.</p>

                    <div className="space-y-10">
                        <div className="space-y-4">
                            <h4 className="text-white font-medium flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                Download the Launcher
                            </h4>
                            <div className="pl-6 space-y-3">
                                <p className="text-neutral-500 text-sm">Navigate to the <a href="https://dash.sqlbots.online/machines" className="text-white underline">Machines</a> page and click <strong>Download</strong>.</p>
                                <div className="bg-neutral-900/50 rounded-xl border border-white/5 p-4 flex items-center gap-3">
                                    <Terminal className="w-4 h-4 text-neutral-700" />
                                    <code className="text-neutral-400 text-xs text-mono">updater.exe</code>
                                </div>
                                <p className="text-neutral-500 text-sm">Run <code>updater.exe</code>. It will automatically fetch the latest production build of the SQLBots client.</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h4 className="text-white font-medium flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                API Key Synchronization
                            </h4>
                            <div className="pl-6 space-y-4">
                                <p className="text-neutral-500 text-sm">After opening <code>Client.exe</code>, you will be prompted for an API Key.</p>
                                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                                    <p className="text-xs text-neutral-400 leading-relaxed">
                                        1. Click your <strong>Profile Icon</strong> at the top right of the dashboard.<br />
                                        2. Select <strong>Settings</strong>.<br />
                                        3. Locate the <strong>API Key</strong> field and click the <strong>Copy</strong> button.<br />
                                        4. Paste this key into the client interface.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "step-3",
        title: "3. Asset Management",
        icon: Upload,
        content: (
            <div className="space-y-8">
                <div>
                    <h2 className="text-3xl font-medium mb-6">Step 3: Upload Domains & Proxies</h2>
                    <p className="text-neutral-400 mb-8">Feeding the engine with target lists and network infrastructure.</p>

                    <div className="p-8 rounded-[32px] bg-neutral-900/50 border border-white/5 border-dashed flex flex-col items-center justify-center text-center space-y-4">
                        <Upload className="w-10 h-10 text-neutral-700" />
                        <div className="space-y-1">
                            <p className="text-white font-medium">Head to the <a href="https://dash.sqlbots.online/files" className="text-white underline">Files</a> page.</p>
                            <p className="text-neutral-500 text-sm">Drag and drop your .txt or .csv lists (Domains or Proxies) directly into the upload zone.</p>
                        </div>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "step-4-5",
        title: "4. Task Orchestration",
        icon: PlusCircle,
        content: (
            <div className="space-y-12">
                <div>
                    <h2 className="text-3xl font-medium mb-6">Step 4 & 5: Task Creation & Logic</h2>
                    <p className="text-neutral-400 mb-8">Configuring the discovery and extraction parameters.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4 p-6 rounded-3xl bg-white/[0.02] border border-white/5">
                            <h4 className="text-white font-medium">Initialization</h4>
                            <ul className="text-sm text-neutral-500 space-y-2">
                                <li>• Create a <strong>New Task</strong> at <a href="https://dash.sqlbots.online/tasks" className="text-white underline">tasks</a>.</li>
                                <li>• Select your target domain list.</li>
                                <li>• Choose a Proxy list (optional, leave blank for proxyless).</li>
                                <li>• Set your <strong>Worker</strong> thread count and <strong>Timeout</strong> values.</li>
                                <li>• Toggle <strong>Auto Dumper</strong> based on your objective.</li>
                            </ul>
                        </div>

                        <div className="space-y-4 p-6 rounded-3xl bg-white/[0.02] border border-white/5">
                            <h4 className="text-white font-medium">Preset Configuration</h4>
                            <ul className="text-sm text-neutral-500 space-y-2">
                                <li>• Click the <strong>Settings Icon</strong> on the task card.</li>
                                <li>• Configure <strong>Dumper Worker/Timeout</strong> if active.</li>
                                <li>• Use <strong>Custom Settings</strong> to define targets.</li>
                                <li>• Map <strong>Columns</strong> (e.g., <code>email,mail,e-mail</code>).</li>
                                <li>• <strong>Save Preset</strong> for future rapid deployment.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "step-6",
        title: "5. Execution & Results",
        icon: Play,
        content: (
            <div className="space-y-8">
                <div>
                    <h2 className="text-3xl font-medium mb-6">Step 6: Ignite the Operation</h2>
                    <p className="text-neutral-400 mb-10">Real-time monitoring and data exfiltration.</p>

                    <div className="space-y-6">
                        <div className="flex gap-6 items-start">
                            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/10">
                                <Play className="w-5 h-5" />
                            </div>
                            <div className="pt-0.5">
                                <h4 className="text-white font-medium mb-1.5">Start Execution</h4>
                                <p className="text-neutral-500 text-sm leading-relaxed">Ensure your local client is active (check <a href="https://dash.sqlbots.online/machines" className="text-white underline">Machines</a>) and hit <strong>Start</strong> at the top of the task page.</p>
                            </div>
                        </div>

                        <div className="flex gap-6 items-start">
                            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center border border-white/5">
                                <Activity className="w-5 h-5" />
                            </div>
                            <div className="pt-0.5">
                                <h4 className="text-white font-medium mb-1.5">Monitor Health</h4>
                                <p className="text-neutral-500 text-sm leading-relaxed">Watch real-time injection patterns, WAF responses, and successful matches as they stream into the dashboard.</p>
                            </div>
                        </div>

                        <div className="flex gap-6 items-start">
                            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center border border-blue-500/10">
                                <Download className="w-5 h-5" />
                            </div>
                            <div className="pt-0.5">
                                <h4 className="text-white font-medium mb-1.5">Exfiltrate Data</h4>
                                <p className="text-neutral-500 text-sm leading-relaxed">Once complete, click <strong>Download Results</strong> to export all captured data into structured files.</p>
                            </div>
                        </div>
                    </div>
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

            <div className="max-w-[1400px] mx-auto pt-40 px-6 md:px-12 flex flex-col md:flex-row gap-16 min-h-[calc(100vh-64px)]">
                {/* Desktop Sidebar */}
                <aside className="w-full md:w-72 flex-shrink-0 hidden md:block">
                    <div className="sticky top-40 space-y-10">
                        <div>
                            <h3 className="text-[11px] uppercase tracking-[0.3em] text-neutral-500 font-bold mb-8">Setup Guide</h3>
                            <nav className="space-y-1">
                                {docsData.map((section) => {
                                    const Icon = section.icon;
                                    const isActive = activeSection === section.id;
                                    return (
                                        <button
                                            key={section.id}
                                            onClick={() => setActiveSection(section.id)}
                                            className={`
                                                w-full flex items-center gap-4 px-5 py-3 rounded-2xl text-sm font-semibold transition-all group
                                                ${isActive
                                                    ? "bg-white/5 text-white shadow-[0_4px_20px_rgba(255,255,255,0.02)] border border-white/5"
                                                    : "text-neutral-500 hover:text-neutral-300 hover:bg-white/[0.02]"}
                                            `}
                                        >
                                            <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-neutral-600 group-hover:text-neutral-400"} transition-colors`} />
                                            {section.title}
                                            {isActive && (
                                                <motion.div
                                                    layoutId="activeDocIndicator"
                                                    className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_white]"
                                                />
                                            )}
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>


                    </div>
                </aside>

                {/* Main Content Area */}
                <div className="flex-1 max-w-4xl pb-32">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSection}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                        >
                            <nav className="flex items-center gap-3 text-[10px] uppercase font-bold tracking-widest text-neutral-600 mb-12 md:hidden">
                                <span>Docs</span>
                                <ChevronRight className="w-3 h-3" />
                                <span className="text-neutral-300">{docsData.find(s => s.id === activeSection)?.title}</span>
                            </nav>

                            <div className="relative prose prose-invert prose-neutral max-w-none">
                                {docsData.find(s => s.id === activeSection)?.content}
                            </div>

                            {/* Navigation Footer */}
                            <div className="mt-32 pt-12 border-t border-white/5 flex items-center justify-between">
                                {docsData.findIndex(s => s.id === activeSection) > 0 ? (
                                    <button
                                        onClick={() => setActiveSection(docsData[docsData.findIndex(s => s.id === activeSection) - 1].id)}
                                        className="flex flex-col items-start group"
                                    >
                                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-neutral-600 mb-3 group-hover:text-neutral-400 transition-colors">
                                            <ChevronRight className="w-3 h-3 rotate-180" />
                                            Previous Section
                                        </div>
                                        <span className="text-neutral-400 font-semibold group-hover:text-white transition-colors text-lg tracking-tight">{docsData[docsData.findIndex(s => s.id === activeSection) - 1].title}</span>
                                    </button>
                                ) : <div />}

                                {docsData.findIndex(s => s.id === activeSection) < docsData.length - 1 ? (
                                    <button
                                        onClick={() => setActiveSection(docsData[docsData.findIndex(s => s.id === activeSection) + 1].id)}
                                        className="flex flex-col items-end group text-right"
                                    >
                                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-neutral-600 mb-3 group-hover:text-neutral-400 transition-colors">
                                            Next Section
                                            <ChevronRight className="w-3 h-3" />
                                        </div>
                                        <span className="text-neutral-400 font-semibold group-hover:text-white transition-colors text-lg tracking-tight">{docsData[docsData.findIndex(s => s.id === activeSection) + 1].title}</span>
                                    </button>
                                ) : <div />}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </main>
    );
}
