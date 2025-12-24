"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageSquare, Server, Globe, CreditCard, HelpCircle } from "lucide-react";
import { containerVariants, itemVariants } from "@/app/lib/animations";

const faqs = [
    {
        question: "What Server Needed For SQLbots?",
        answer: "For optimal performance, we recommend: 8 Cores, 16-32GB RAM, and a network speed of 500+ Mbps. This ensures smooth processing during high-volume scans and AI analysis.",
        icon: Server
    },
    {
        question: "What type of proxy support is available?",
        answer: "SQLbots supports standard proxy formats: `IP:Port:username:password`. We compatible with HTTP, SOCKS4, and SOCKS5 proxies to ensure maximum anonymity and bypass rate limits effectively.",
        icon: Globe
    },
    {
        question: "What Payment Methods do you accept?",
        answer: "We primarily accept cryptocurrencies to ensure user privacy. This includes LTC, BTC, ETH, USDT (TRC20), and other major digital assets.",
        icon: CreditCard
    },
    {
        question: "How can I contact support?",
        answer: "You can reach us through our official Telegram channel or our dedicated Discord server. Our community and support team are active 24/7 to assist you.",
        icon: MessageSquare
    },
    {
        question: "Is there a limit on how many tasks I can run?",
        answer: "There are no hard limits on the number of tasks. The capacity depends entirely on your server hardware. With our recommended specs, you can efficiently manage hundreds of concurrent scans.",
        icon: HelpCircle
    },
    {
        question: "Do you provide regular software updates?",
        answer: "Yes, we release frequent updates to improve AI accuracy, add new WAF bypass techniques, and support more database variants. All license holders receive automatic updates.",
        icon: Server
    }
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-24 bg-neutral-950">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-medium text-white mb-4"
                    >
                        F.A.Q
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-neutral-400"
                    >
                        Find answers to common questions about setting up and using SQLbots.
                    </motion.p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="space-y-4"
                >
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="rounded-2xl border border-white/10 bg-neutral-900/30 overflow-hidden hover:border-white/20 transition-colors"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full p-6 flex items-center justify-between text-left gap-4"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white shrink-0">
                                        <faq.icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-lg font-medium text-white">{faq.question}</span>
                                </div>
                                <ChevronDown
                                    className={`w-5 h-5 text-neutral-500 transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="px-6 pb-6 pt-0 ml-14 text-neutral-400 leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
