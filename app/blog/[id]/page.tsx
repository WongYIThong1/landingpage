"use client";

import { useState, useEffect, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "../../components/Header";
import { BackgroundBlobs } from "../../components/layout/BackgroundBlobs";
import { ArrowLeft, Calendar, Brain, Zap, Shield, Search, Database, Fingerprint, Globe, Share2, Activity, Target, Link as LinkIcon, Check, Clock, Megaphone, Cloud, Dna, User, MessageSquare, LineChart } from "lucide-react";
import Link from "next/link";

const postsData: Record<number, any> = {
    1: {
        title: "About SQLBots",
        category: "PRODUCT DEEP DIVE",
        date: "Dec 24, 2025",
        readTime: "5 min read",
        author: "SQLbots Security Team",
        introduction: "SQLBots is a professional security testing tool built for penetration testers and security researchers. It automates the most timeâ€‘consuming stages of SQL vulnerability discovery and validation through a unified, intelligenceâ€‘driven engine.",
        sections: [
            {
                title: "Core Philosophy",
                icon: <Brain className="w-5 h-5 text-white" />,
                content: "SQLBots is designed around <strong>efficiency and precision</strong>. In modern security testing, where speed is as critical as accuracy, SQLBots removes fragmented workflows by seamlessly connecting discovery, analysis, and execution within a single platform."
            },
            {
                title: "How It Works",
                icon: <Activity className="w-5 h-5 text-emerald-400" />,
                content: "Unlike traditional tools that rely on static signatures or rigid payload lists, SQLBots leverages lightweight machine learning to guide analysis and decisionâ€‘making. Its models learn from three primary signal categories:",
                subsections: [
                    { title: "Request Structure Intelligence", content: "Learns URL patterns, parameter counts, and structural characteristics to assess injection potential.", icon: <Fingerprint className="w-4 h-4 text-neutral-400" /> },
                    { title: "Response Differential Analysis", content: "Analyzes variations in status codes and response patterns to identify meaningful behavioral changes.", icon: <Search className="w-4 h-4" /> },
                    { title: "WAF Behavior Profiling", content: "Observes filtering behavior such as soft/hard blocking and sanitization to infer defensive mechanisms.", icon: <Shield className="w-4 h-4 text-neutral-400" /> }
                ]
            },
            {
                title: "Key Features",
                icon: <Zap className="w-5 h-5 text-amber-400" />,
                content: "Powerful tools built into a single, high-performance engine.",
                grid: [
                    { title: "Automated Crawling", content: "Discovers endpoints and parameters without manual configuration.", icon: <Search className="w-5 h-5 text-white" /> },
                    { title: "Intelligent Detection", content: "High-precision testing across MySQL, PostgreSQL, MSSQL, and Oracle.", icon: <Target className="w-5 h-5 text-emerald-400" /> },
                    { title: "High-Speed Extraction", content: "Optimized chunking strategies for ultra-fast database dumping.", icon: <Zap className="w-5 h-5 text-amber-400" /> },
                    { title: "Built-in Proxy", content: "Native support for HTTP, SOCKS4, and SOCKS5 proxies.", icon: <Shield className="w-5 h-5 text-blue-400" /> }
                ]
            },
            {
                title: "Summary",
                icon: <Globe className="w-5 h-5 text-white" />,
                content: "By consolidating crawling, ML analysis, and validation into a single engine, SQLBots enables security professionals to focus on strategic assessmentâ€”while the system handles technical execution with speed and precision."
            }
        ]
    },
    2: {
        title: "What Is Advanced WAF Bypass in 2026?",
        category: "TECHNICAL EXPLOITATION",
        date: "Dec 24, 2025",
        readTime: "8 min read",
        author: "SQLbots Security Team",
        introduction: "In 2026, WAF confrontation has evolved from 'cat and mouse' games into a 'Turing Test' battlefield. Traditional signature-based defenses have been replaced by LLM-driven semantic analysis engines, forcing attackers to move beyond syntax obfuscation into the realm of AI logic games.",
        sections: [
            {
                title: "Semantic Deception",
                icon: <Search className="w-5 h-5 text-white" />,
                content: "Modern WAFs no longer just match stringsâ€”they 'read' code. Traditional techniques like double encoding or comment injection are easily normalized by AI. Attackers now leverage <strong>Adversarial Examples</strong>, creating payloads that are recognized by machines as 'normal text' while maintaining their malicious execution intent."
            },
            {
                title: "AI Agent Driven Logic Bypass",
                icon: <Activity className="w-5 h-5 text-white" />,
                content: "This represents the greatest leap in exploit methodology. AI Agents with 'vision' reverse-engineer frontend JS, API documentation, and business logic to identify flaws like race conditions or negative input vulnerabilitiesâ€”requests that appear perfectly legal to a WAF but are malicious in context.",
                subsections: [
                    { title: "Context-Aware Fuzzing", content: "AI generates highly credible payloads based on page text (e.g., prose in a bio field) that sneak in Prompt Injections.", icon: <Brain className="w-4 h-4 text-neutral-400" /> },
                    { title: "Autonomous Decision Making", content: "Agents observe WAF 'moods' (rate limits, block durations) and rewrite code on-the-fly to find the path of least resistance.", icon: <Fingerprint className="w-4 h-4 text-neutral-400" /> }
                ]
            },
            {
                title: "Hypnotizing the AI Guard",
                icon: <Shield className="w-5 h-5 text-white" />,
                content: "When the firewall itself is an AI, attackers exploit its inherent model weaknesses. Techniques like <strong>Model Poisoning</strong> involve sending vast amounts of 'gray traffic' to slowly train the WAF to accept malicious patterns as legitimate variations.",
                grid: [
                    { title: "Prompt Injection", content: "Injecting instructions in HTTP headers to command the WAF's LLM to ignore security rules.", icon: <MessageSquare className="w-5 h-5 text-white" /> },
                    { title: "Threshold Saturation", content: "Gradually increasing malicious signal density to avoid triggering anomaly detection.", icon: <LineChart className="w-5 h-5 text-white" /> }
                ]
            },
            {
                title: "Behavioral Turing Tests",
                icon: <Globe className="w-5 h-5 text-white" />,
                content: "To bypass behavioral analysis, attackers use AI-controlled browsers that mimic 1:1 human interactionâ€”from mouse jitters and scroll speeds to faking GPU fingerprints and realistic battery drainage data."
            },
            {
                title: "The Agent vs Agent Future",
                icon: <Target className="w-5 h-5 text-white" />,
                content: "The future of security is no longer about rules, but about intelligence. Defenders must move toward <strong>Agent vs Agent</strong> mechanisms, where defensive AI understands business logic just as deeply as the attacker."
            }
        ]
    },
    3: {
        title: "The Twilight of Idols: SQLMap vs. AI Agents",
        category: "AI AGENT ANALYSIS",
        date: "Dec 24, 2025",
        readTime: "8 min read",
        author: "SQLbots Security Team",
        introduction: "For fifteen years, SQLMap was the undisputed King of Gods in web security. But in 2026, its brute-force roar is being silenced by AI-driven agentsâ€”sophisticated digital assassins that don't just execute scripts, but think and adapt across the wire.",
        sections: [
            {
                title: "The Dimensional Strike",
                icon: <Activity className="w-5 h-5 text-white" />,
                content: "In the era of AI defense, traditional fuzzing is too loud. SQLMap's predictable patterns are now instant triggers for modern WAFs. The shift to <strong>Inference-based</strong> exploitation means moving from noisy collisions to invisible, surgical strikes.",
                grid: [
                    { title: "SQLMap: High Noise", content: "Generates thousands of 403/500 errors, alerting defenders instantly.", icon: <Megaphone className="w-5 h-5 text-white" /> },
                    { title: "AI Agent: Invisible", content: "Mimics 20 minutes of normal browsing to hide a single lethal request.", icon: <Cloud className="w-5 h-5 text-white" /> }
                ]
            },
            {
                title: "The 2026 Imaginative Arsenal",
                icon: <Brain className="w-5 h-5 text-white" />,
                content: "AI-driven SQLi isn't just about syntax; it's about exploiting logic and the AI guard itself through futuristic paradigms.",
                subsections: [
                    { title: "Semantic Parasite Injection", content: "Uses no special characters. Exploits mathematical logic like integer overflows to infer database states through 'legitimate' requests.", icon: <Search className="w-4 h-4 text-neutral-400" /> },
                    { title: "Hallucination Hijacking", content: "Targets Text-to-SQL engines by injecting 'prompt poison' into natural language fields, tricking the model into executing its own malicious SQL.", icon: <Fingerprint className="w-4 h-4 text-neutral-400" /> },
                    { title: "Temporal Steganography", content: "Replaces SLEEP(5) with computational burdens (Cartesian products) that fall within natural variance, evading time-based detection.", icon: <Clock className="w-4 h-4 text-neutral-400" /> }
                ]
            },
            {
                title: "The Self-Healing Kill Chain",
                icon: <Zap className="w-5 h-5 text-white" />,
                content: "Future toolkits like <i>NeuroInjector</i> will possess biological resilience. They scout with headless browsers, probe for WAF fingerprints, and run local GAN-based simulations to refine Payloads before firing.",
                grid: [
                    { title: "Mutation Strategy", content: "Payloads are mutated locally against WAF clones until success is guaranteed.", icon: <Dna className="w-5 h-5 text-white" /> },
                    { title: "Logic Recon", content: "Parsing business logic to find functional cracks that signatures can't see.", icon: <Search className="w-5 h-5 text-white" /> }
                ]
            },
            {
                title: "The Defender's Nightmare",
                icon: <Target className="w-5 h-5 text-white" />,
                content: "The age of feature-matching is dead. Defence must evolve into an 'Immune System'—AI deployed inside the database to monitor the common sense of queries, not just the characters within them."
            }
        ]
    },
    4: {
        title: "The Singularity of Offense: When Agents Outpace Defense",
        category: "STRATEGIC FORECAST",
        date: "Dec 24, 2025",
        readTime: "4 min read",
        author: "SQLbots Security Team",
        introduction: "In 2026, we are witnessing the 'Singularity of Offense'. The boundary between human cognitive auditing and algorithmic execution has dissolved, giving rise to agents that don't just scan—they strategize and evolve in the dark.",
        sections: [
            {
                title: "Beyond Binary Automation",
                icon: <Zap className="w-5 h-5 text-white" />,
                content: "The landscape of cybersecurity is shifting from manual scripts to <strong>autonomous agents</strong>. As defensive AI becomes ubiquitous, offensive tools must move beyond simple 'if-then' logic into the realm of probabilistic reasoning and high-order strategy."
            },
            {
                title: "The Adaptive Reflex",
                icon: <Brain className="w-5 h-5 text-white" />,
                content: "The next generation of tools will not just execute pre-defined payloads; they will adapt in real-time to the target's behavior. By using learning-based models, tools like SQLBots refine attack vectors based on previous response patterns, effectively learning as they fight.",
                subsections: [
                    { title: "Real-time Learning", content: "Adjusting mutation weights based on sub-millisecond WAF feedback.", icon: <Activity className="w-4 h-4 text-neutral-400" /> },
                    { title: "Pattern Inference", content: "Predicting undocumented API endpoints through model-based guessing.", icon: <Search className="w-4 h-4 text-neutral-400" /> }
                ]
            },
            {
                title: "The Human Architect",
                icon: <User className="w-5 h-5 text-white" />,
                content: "As automation becomes the standard, the role of the pentester shifts. Pentesters are no longer 'doers' of entry-level tasks, but 'architects' of autonomous systems, focusing on deep logic flaws that specifically require human intuition while agents handle the scale.",
                grid: [
                    { title: "Strategic Oversight", content: "Guiding AI agents toward high-value business logic targets.", icon: <Target className="w-5 h-5 text-white" /> },
                    { title: "Validation Engine", content: "Providing the final human 'sanity check' for complex exploitation chains.", icon: <Shield className="w-5 h-5 text-white" /> }
                ]
            },
            {
                title: "Conclusion: The Final Form",
                icon: <Target className="w-5 h-5 text-white" />,
                content: "The goal is no longer to 'find bugs' but to 'achieve coverage'. In this new era, SQLBots represents the final form of offensive intelligence—a tool that bridges the gap between raw power and strategic intent."
            }
        ]
    }
};

export default function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const id = parseInt(resolvedParams.id);
    const post = postsData[id];

    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!post) {
        return (
            <main className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-6 text-center text-white">
                <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
                <Link href="/blog" className="text-indigo-400 hover:text-indigo-300">Return to Blog</Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-neutral-950 pt-32 pb-24 relative overflow-hidden text-neutral-400">
            <Header />
            <BackgroundBlobs />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Navigation */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
                    <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-500 hover:text-white transition-colors uppercase tracking-[0.2em]">
                        <ArrowLeft className="w-3 h-3" /> Back to Blog
                    </Link>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                    {/* Sidebar - Sticky Meta */}
                    <motion.aside
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-3 lg:sticky lg:top-32 space-y-12"
                    >
                        <div>
                            <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.3em] mb-4">Category</div>
                            <div className="text-white font-medium text-lg">{post.category}</div>
                        </div>

                        <div>
                            <div className="text-[10px] font-bold text-neutral-600 uppercase tracking-[0.3em] mb-4">Published</div>
                            <div className="text-neutral-300 font-medium">{post.date}</div>
                            <div className="text-neutral-500 text-xs mt-1">{post.readTime}</div>
                        </div>

                        <div>
                            <div className="text-[10px] font-bold text-neutral-600 uppercase tracking-[0.3em] mb-4">Author</div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-white font-bold text-xs">
                                    {post.author[0]}
                                </div>
                                <div className="text-sm">
                                    <div className="text-white font-medium">{post.author}</div>
                                    <div className="text-neutral-500 text-xs">Security Researcher</div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-white/5">
                            <button
                                onClick={handleCopy}
                                className="flex items-center gap-2 text-xs font-bold text-neutral-500 hover:text-white transition-colors uppercase tracking-widest"
                            >
                                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <LinkIcon className="w-3.5 h-3.5" />}
                                {copied ? "Copied!" : "Copy Link"}
                            </button>
                        </div>
                    </motion.aside>

                    {/* Main Content Area */}
                    <div className="lg:col-span-9">
                        <article>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-4xl md:text-6xl font-medium text-white mb-12 leading-[1.1] tracking-tight flex flex-wrap"
                            >
                                {post.title.split(" ").map((word: string, wIdx: number, words: string[]) => (
                                    <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.3em]">
                                        {word.split("").map((char: string, cIdx: number) => {
                                            // Calculate global index for consistent delay
                                            const globalIndex = words.slice(0, wIdx).join("").length + wIdx + cIdx;
                                            return (
                                                <motion.span
                                                    key={cIdx}
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    transition={{
                                                        duration: 0.05,
                                                        delay: 0.2 + globalIndex * 0.05,
                                                    }}
                                                >
                                                    {char}
                                                </motion.span>
                                            );
                                        })}
                                        {/* Attach cursor only to the very last word */}
                                        {wIdx === words.length - 1 && (
                                            <motion.span
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: [0, 1, 0] }}
                                                transition={{
                                                    duration: 0.8,
                                                    repeat: Infinity,
                                                    delay: 0.2 + post.title.length * 0.05
                                                }}
                                                className="inline-block w-[2px] h-[0.8em] bg-white ml-2 self-center"
                                            />
                                        )}
                                    </span>
                                ))}
                            </motion.h1>

                            {post.introduction && (
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-2xl text-neutral-300 font-light leading-relaxed mb-20 pb-12 border-b border-white/5 opacity-90"
                                >
                                    {post.introduction}
                                </motion.p>
                            )}

                            {post.sections ? (
                                <div className="space-y-32">
                                    {post.sections.map((section: any, idx: number) => (
                                        <motion.section
                                            key={idx}
                                            initial={{ opacity: 0, y: 30 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true, margin: "-100px" }}
                                        >
                                            <div className="flex items-start gap-6 mb-10">
                                                <div className="mt-1 p-3 rounded-2xl bg-white/[0.03] border border-white/10 shadow-2xl">
                                                    {section.icon}
                                                </div>
                                                <div>
                                                    <h2 className="text-3xl font-medium text-white tracking-tight mb-6">{section.title}</h2>
                                                    <div className="text-xl text-neutral-400 leading-[1.8]" dangerouslySetInnerHTML={{ __html: section.content }} />
                                                </div>
                                            </div>

                                            {section.subsections && (
                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 w-full ml-4 lg:ml-20">
                                                    {section.subsections.map((sub: any, sIdx: number) => (
                                                        <div key={sIdx} className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-white/30 transition-all group h-full flex flex-col">
                                                            <div className="flex items-center gap-3 mb-4 text-white font-medium">
                                                                <span className="p-2 rounded-lg bg-white/10 text-white">{sub.icon}</span>
                                                                <span className="text-base">{sub.title}</span>
                                                            </div>
                                                            <p className="text-neutral-500 leading-relaxed text-sm flex-grow">{sub.content}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {section.grid && (
                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 mt-12 ml-4 lg:ml-20">
                                                    {section.grid.map((item: any, gIdx: number) => (
                                                        <div key={gIdx} className="p-8 rounded-3xl bg-neutral-900/40 border border-white/5 hover:bg-neutral-900/60 hover:border-white/20 transition-all duration-300 group">
                                                            <div className="text-3xl mb-6 transform group-hover:scale-110 transition-transform">{item.icon}</div>
                                                            <h4 className="text-white font-semibold mb-3 tracking-tight">{item.title}</h4>
                                                            <p className="text-sm text-neutral-500 leading-relaxed">{item.content}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </motion.section>
                                    ))}
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="prose prose-invert prose-neutral max-w-none 
                    prose-h2:text-3xl prose-h2:font-medium prose-h2:text-white prose-h2:mt-24 prose-h2:mb-10
                    prose-p:text-xl prose-p:text-neutral-400 prose-p:leading-[1.8] prose-p:mb-10
                    prose-ul:my-12 prose-ul:space-y-6
                    prose-li:text-lg prose-li:text-neutral-400 prose-li:leading-relaxed"
                                    dangerouslySetInnerHTML={{ __html: post.content }}
                                />
                            )}
                        </article>

                        {/* Expansive Footer */}
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-40 pt-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="text-left">
                                <h4 className="text-white font-medium mb-2">Enjoyed the read?</h4>
                                <p className="text-neutral-500 text-sm italic">Join our community for the latest security insights.</p>
                            </div>
                            <div className="flex gap-4">
                                <button
                                    onClick={handleCopy}
                                    className={`px-8 py-3 rounded-xl flex items-center gap-3 text-xs font-bold transition-all uppercase tracking-[0.2em] ${copied
                                        ? "bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                                        : "bg-white text-black hover:bg-neutral-200"
                                        }`}
                                >
                                    {copied ? <Check className="w-4 h-4" /> : <LinkIcon className="w-4 h-4" />}
                                    {copied ? "Link Copied!" : "Copy Link"}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </main>
    );
}
