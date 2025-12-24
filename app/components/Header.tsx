"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export function Header() {
    const [isResourcesOpen, setIsResourcesOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-neutral-950/80 backdrop-blur-md">
            <div className="max-w-full mx-auto px-8 md:px-12 h-16 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <Link href="/" className="text-xl font-semibold text-white tracking-tight">
                        SQLBots
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="#features" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">
                        Feature
                    </Link>
                    <Link href="#pricing" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">
                        Pricing
                    </Link>
                    <Link href="#showcase" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">
                        Showcase
                    </Link>

                    {/* Resources Dropdown */}
                    <div
                        className="relative"
                        onMouseEnter={() => setIsResourcesOpen(true)}
                        onMouseLeave={() => setIsResourcesOpen(false)}
                    >
                        <button className="flex items-center gap-1 text-sm font-medium text-neutral-400 hover:text-white transition-colors focus:outline-none py-2">
                            Resources
                            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isResourcesOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {/* Dropdown Menu */}
                        <div
                            className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 w-48 transition-all duration-200 origin-top ${isResourcesOpen
                                ? 'opacity-100 translate-y-0 visible'
                                : 'opacity-0 -translate-y-2 invisible'
                                }`}
                        >
                            <div className="bg-neutral-900 border border-white/10 rounded-xl shadow-xl overflow-hidden p-1">
                                <Link href="/blog" className="flex flex-col px-4 py-2 hover:bg-white/5 rounded-lg group">
                                    <span className="text-sm text-white group-hover:text-neutral-200 transition-colors">Blog</span>
                                    <span className="text-xs text-neutral-500">Latest updates & stories</span>
                                </Link>
                                <Link href="/docs" className="flex flex-col px-4 py-2 hover:bg-white/5 rounded-lg group">
                                    <span className="text-sm text-white group-hover:text-neutral-200 transition-colors">Docs</span>
                                    <span className="text-xs text-neutral-500">API & integration guides</span>
                                </Link>
                                <Link href="/changelog" className="flex flex-col px-4 py-2 hover:bg-white/5 rounded-lg group">
                                    <span className="text-sm text-white group-hover:text-neutral-200 transition-colors">Changelog</span>
                                    <span className="text-xs text-neutral-500">New features & fixes</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Action Buttons (Optional but common) */}
                <div className="flex items-center gap-4">
                    <a href="https://dash.sqlbots.online/" className="bg-white text-black px-3.5 py-1.5 rounded-full text-sm font-medium hover:bg-neutral-200 transition-colors">
                        Login
                    </a>
                </div>
            </div>
        </header>
    );
}
