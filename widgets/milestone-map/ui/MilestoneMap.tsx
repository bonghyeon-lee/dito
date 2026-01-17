"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Lock } from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface Milestone {
    id: number;
    title: string;
    description?: string;
    dueDate?: string | Date;
    isCompleted: boolean;
}

interface MilestoneMapProps {
    milestones: Milestone[];
    onToggle: (id: number, title: string) => void;
}

export function MilestoneMap({ milestones, onToggle }: MilestoneMapProps) {
    return (
        <div className="relative py-8 px-4">
            {/* Absolute Path Line */}
            <div className="absolute left-[28px] top-8 bottom-8 w-1 bg-gradient-to-b from-emerald-500/50 via-violet-500/50 to-zinc-800 rounded-full" />

            <div className="space-y-12 relative z-10">
                {milestones.map((m, index) => {
                    const isNext = !m.isCompleted && (index === 0 || milestones[index - 1].isCompleted);
                    const isLocked = !m.isCompleted && !isNext;

                    return (
                        <motion.div
                            key={m.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={cn(
                                "flex items-start gap-6 group",
                                isLocked ? "opacity-50 grayscale" : "opacity-100"
                            )}
                        >
                            {/* Node Circle */}
                            <div
                                className="relative flex-shrink-0"
                                onClick={() => !isLocked && onToggle(m.id, m.title)}
                            >
                                <div className={cn(
                                    "h-14 w-14 rounded-full flex items-center justify-center border-4 transition-all duration-300 z-20 relative bg-zinc-950",
                                    m.isCompleted ? "border-emerald-500 text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)]" :
                                        isNext ? "border-violet-500 text-violet-400 shadow-[0_0_30px_rgba(139,92,246,0.4)] scale-110" :
                                            "border-zinc-800 text-zinc-600 bg-zinc-900"
                                )}>
                                    {m.isCompleted ? <CheckCircle2 className="h-6 w-6" /> :
                                        isLocked ? <Lock className="h-5 w-5" /> :
                                            <Circle className="h-6 w-6" />}
                                </div>

                                {/* Pulsing Effect for Next Item */}
                                {isNext && (
                                    <div className="absolute inset-0 rounded-full border-4 border-violet-500 animate-ping opacity-20" />
                                )}
                            </div>

                            {/* Content Card */}
                            <div
                                className={cn(
                                    "flex-1 p-5 rounded-2xl border transition-all cursor-pointer",
                                    m.isCompleted ? "bg-zinc-900/30 border-emerald-500/20" :
                                        isNext ? "bg-violet-900/10 border-violet-500/40 hover:bg-violet-900/20" :
                                            "bg-zinc-900/50 border-white/5 hover:border-white/10"
                                )}
                                onClick={() => !isLocked && onToggle(m.id, m.title)}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className={cn(
                                        "font-bold text-lg",
                                        m.isCompleted ? "text-zinc-400" : isNext ? "text-violet-100" : "text-zinc-500"
                                    )}>
                                        {m.title}
                                    </h4>
                                    {m.dueDate && (
                                        <span className="text-xs font-mono text-zinc-600 bg-zinc-900 px-2 py-1 rounded">
                                            {new Date(m.dueDate).toLocaleDateString()}
                                        </span>
                                    )}
                                </div>
                                <p className="text-sm text-zinc-500 line-clamp-2">
                                    {m.description || "Start this milestone to unlock new possibilities."}
                                </p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
