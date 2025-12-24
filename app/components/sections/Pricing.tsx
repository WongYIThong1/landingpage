"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { containerVariants, itemVariants } from "@/app/lib/animations";

const tiers = [
    {
        name: "Essential License",
        price: "$63",
        originalPrice: "$90",
        discount: "30% OFF",
        duration: "30 Days",
        description: "Complete access to all SQLbots features for a full month.",
        features: [
            "Unlimited scans",
            "Advanced WAF Bypass",
            "ML Response Analysis",
            "Full Database Dumping",
            "24/7 Priority Support",
        ],
        buttonText: "Get 30 Days Access",
        highlight: false,
    },
    {
        name: "Ultimate License",
        price: "$174",
        originalPrice: "$249",
        discount: "30% OFF",
        duration: "90 Days",
        description: "Best value for long-term security auditing and research.",
        features: [
            "Unlimited scans",
            "Advanced WAF Bypass",
            "ML Response Analysis",
            "Full Database Dumping",
            "24/7 Priority Support",
        ],
        buttonText: "Get 90 Days Access",
        highlight: true,
    },
];

export function Pricing() {
    return (
        <section id="pricing" className="relative min-h-screen flex items-center justify-center py-24 bg-neutral-950">
            <div className="max-w-7xl mx-auto px-6 w-full text-center">
                <div className="mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-medium text-white mb-4"
                    >
                        It's time to get started
                    </motion.h2>
                </div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                >
                    {tiers.map((tier) => (
                        <motion.div
                            key={tier.name}
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            className={`relative text-left p-8 rounded-2xl border transition-all duration-300 flex flex-col ${tier.highlight
                                ? "bg-white/5 border-white/20 shadow-xl shadow-white/5"
                                : "bg-neutral-900/30 border-white/10 hover:border-white/20"
                                }`}
                        >
                            {tier.highlight && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-black text-xs font-bold rounded-full">
                                    BEST VALUE
                                </div>
                            )}
                            <div className="mb-8">
                                <h3 className="text-xl font-medium text-white mb-2">{tier.name}</h3>
                                <div className="flex items-baseline gap-2 mb-1">
                                    <span className="text-4xl font-bold text-white">{tier.price}</span>
                                    <span className="text-neutral-500 text-sm">/ {tier.duration}</span>
                                </div>
                                {tier.originalPrice && (
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="text-neutral-500 line-through text-sm">{tier.originalPrice}</span>
                                        <span className="text-green-500 text-xs font-medium px-1.5 py-0.5 bg-green-500/10 rounded">
                                            {tier.discount}
                                        </span>
                                    </div>
                                )}
                                {!tier.originalPrice && <div className="mb-4 h-[24px]" />} {/* Spacer for consistency */}
                                <p className="text-sm text-neutral-400">{tier.description}</p>
                            </div>

                            <ul className="space-y-4 mb-8 flex-grow">
                                {tier.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3 text-sm text-neutral-300">
                                        <Check className="w-4 h-4 text-white mt-0.5" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button
                                className={`w-full py-3 rounded-xl text-sm font-medium transition-all ${tier.highlight
                                    ? "bg-white text-black hover:bg-neutral-200"
                                    : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                                    }`}
                            >
                                {tier.buttonText}
                            </button>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
