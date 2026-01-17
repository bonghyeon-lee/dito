"use client";

import { CloudSun, Quote } from "lucide-react";
import { motion } from "framer-motion";

interface DailyBriefingProps {
    userName: string;
    quote?: {
        text: string;
        author: string;
    };
    summary: string;
}

export function DailyBriefing({ userName, quote, summary }: DailyBriefingProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl bg-zinc-900/50 border border-white/5 p-8 transition-all hover:bg-zinc-900/80 group"
        >
            <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-orange-500/5 blur-3xl pointer-events-none group-hover:bg-orange-500/10 transition-colors" />

            <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-2 text-orange-400 font-bold text-xs uppercase tracking-widest">
                    <CloudSun className="h-4 w-4" />
                    Daily Connect
                </div>

                <div className="space-y-2">
                    <h2 className="text-3xl font-bold">
                        <span className="text-zinc-500">좋은 아침입니다,</span><br />
                        {userName}님.
                    </h2>
                    <p className="text-zinc-400 leading-relaxed max-w-2xl">
                        {summary}
                    </p>
                </div>

                {quote && (
                    <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                        <Quote className="h-5 w-5 text-zinc-600 shrink-0" />
                        <div className="space-y-1">
                            <p className="text-sm font-medium italic text-zinc-300">&quot;{quote.text}&quot;</p>
                            <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">- {quote.author}</p>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
