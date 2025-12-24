"use client";

import { motion } from "framer-motion";
import { Header } from "../components/Header";
import { BackgroundBlobs } from "../components/layout/BackgroundBlobs";
import { containerVariants, itemVariants } from "../lib/animations";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";
import Link from "next/link";

const posts = [
    {
        id: 1,
        title: "What is SQLBots",
        excerpt: "A technical overview of the AI-driven SQL injection engine designed to automate the discovery and extraction process efficiently.",
        category: "PRODUCT DEEP DIVE",
        date: "Dec 24, 2025",
        readTime: "5 min read",
        author: "SQLbots Security Team",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "What Is Advanced WAF Bypass in 2026?",
        excerpt: "An exploration of the paradigm shift from traditional regex evasion to the sophisticated AI-driven logic games of 2026.",
        category: "TECHNICAL EXPLOITATION",
        date: "Dec 24, 2025",
        readTime: "8 min read",
        author: "SQLbots Security Team",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "The Twilight of Idols: SQLMap vs. AI Agents",
        excerpt: "In the age of AI-driven defense, the roar of SQLMap’s brute-force payloads is fading into the silence of intelligent, invisible, and autonomous digital assassins.",
        category: "AI AGENT ANALYSIS",
        date: "Dec 24, 2025",
        readTime: "8 min read",
        author: "SQLbots Security Team",
        image: "https://images.unsplash.com/photo-1558494949-ef0109111824?q=80&w=2024&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "The Singularity of Offense: When Agents Outpace Defense",
        excerpt: "As the boundary between human cognitive auditing and algorithmic execution dissolves, we explore the rise of agents that don't just scan—they strategize.",
        category: "STRATEGIC FORECAST",
        date: "Dec 24, 2025",
        readTime: "4 min read",
        author: "SQLbots Security Team",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
    }
];

export default function BlogPage() {
    return (
        <main className="min-h-screen bg-neutral-950 pt-32 pb-24 relative overflow-hidden">
            <Header />
            <BackgroundBlobs />

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                {/* Blog Header with Typewriter Effect */}
                <div className="text-left mb-16 relative">
                    <div className="flex items-center">
                        <motion.h1
                            className="text-4xl md:text-5xl font-medium text-white tracking-tight flex"
                        >
                            {"Blog".split("").map((char, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{
                                        duration: 0.1,
                                        delay: index * 0.15,
                                        ease: "easeIn"
                                    }}
                                >
                                    {char}
                                </motion.span>
                            ))}
                            {/* Blinking Cursor */}
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{
                                    duration: 0.8,
                                    repeat: Infinity,
                                    delay: 0.6
                                }}
                                className="inline-block w-[2px] h-8 md:h-10 bg-white ml-2 self-center"
                            />
                        </motion.h1>
                    </div>
                    <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: "48px", opacity: 1 }}
                        transition={{ delay: 1, duration: 0.6 }}
                        className="h-1 bg-white mt-4 rounded-full"
                    />
                </div>

                {/* Featured Post - Pure Text Style */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="group relative rounded-2xl border border-white/10 bg-neutral-900/30 mb-16 hover:border-white/20 transition-all duration-500 overflow-hidden"
                >
                    <div className="p-8 md:p-12 relative">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="px-3 py-1 rounded-full bg-white text-black text-[10px] font-bold uppercase tracking-wider">
                                {posts[0].category}
                            </span>
                            <span className="text-xs text-neutral-500 font-medium tracking-wide italic">
                                Featured Article • {posts[0].date}
                            </span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-medium text-white mb-6 leading-tight group-hover:text-neutral-300 transition-colors max-w-3xl">
                            {posts[0].title}
                        </h2>
                        <p className="text-neutral-400 text-lg mb-10 leading-relaxed max-w-2xl line-clamp-3">
                            {posts[0].excerpt}
                        </p>
                        <div className="flex items-center justify-between border-t border-white/5 pt-8">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm text-white font-semibold">
                                    {posts[0].author[0]}
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-white">{posts[0].author}</div>
                                    <div className="text-xs text-neutral-500 tracking-wide">{posts[0].readTime}</div>
                                </div>
                            </div>
                            <Link href={`/blog/${posts[0].id}`} className="flex items-center gap-3 text-white font-medium group/btn py-2 px-4 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer">
                                Read Full Story <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </motion.div>

                {/* Blog Grid - Text Focused */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {posts.slice(1).map((post) => (
                        <motion.div
                            key={post.id}
                            variants={itemVariants}
                            whileHover={{ y: -8 }}
                            className="group flex flex-col p-8 rounded-2xl border border-white/10 bg-neutral-900/10 hover:bg-neutral-900/40 hover:border-white/20 transition-all duration-300"
                        >
                            <Link href={`/blog/${post.id}`} className="flex flex-col h-full">
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                                        {post.category}
                                    </span>
                                    <span className="w-1 h-1 rounded-full bg-neutral-700" />
                                    <span className="text-[10px] font-medium text-neutral-500 uppercase tracking-widest">
                                        {post.date}
                                    </span>
                                </div>
                                <h3 className="text-xl font-medium text-white mb-4 group-hover:text-neutral-300 transition-colors leading-snug flex-grow">
                                    {post.title}
                                </h3>
                                <p className="text-sm text-neutral-500 mb-8 leading-relaxed line-clamp-3">
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
                                    <span className="text-xs text-neutral-600 font-medium italic">{post.readTime}</span>
                                    <div className="text-sm font-medium text-white flex items-center gap-2 group/btn">
                                        Read Article <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Footer Simulation (Simple) */}
            <div className="mt-32 border-t border-white/5 pt-20 pb-12 text-center">
                <p className="text-neutral-600 text-sm">
                    © 2025 SQLbots Engine. All rights reserved. Built for security professionals.
                </p>
            </div>
        </main>
    );
}
