"use client";

import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { cn } from "@/shared/lib/utils";
import { motion } from "framer-motion";

interface Goal {
    id: number;
    title: string;
    progress: number;
    daysLeft: number;
    coachName: string;
}

interface GoalListProps {
    goals: Goal[];
}

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, x: 20 },
    show: { opacity: 1, x: 0 }
};

export function GoalList({ goals }: GoalListProps) {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
                <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Active Missions</h3>
                <Link href="/goals/new" className="text-xs font-bold text-violet-400 hover:text-violet-300 flex items-center gap-1 transition-colors">
                    <Plus className="h-3 w-3" />
                    새 미션
                </Link>
            </div>

            <div className="relative group">
                <button
                    onClick={() => {
                        const container = document.getElementById('goal-scroll-container');
                        container?.scrollBy({ left: -300, behavior: 'smooth' });
                    }}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0"
                >
                    <ArrowRight className="h-5 w-5 rotate-180" />
                </button>

                <motion.div
                    id="goal-scroll-container"
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="flex gap-4 overflow-x-auto p-4 snap-x [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                >
                    {goals.map((goal) => (
                        <motion.div
                            key={goal.id}
                            variants={item}
                        >
                            <Link
                                href={`/goals/${goal.id}`}
                                className="block snap-start shrink-0 w-[280px] p-5 rounded-2xl bg-zinc-900 border border-white/5 hover:border-violet-500/30 transition-all hover:-translate-y-1 group"
                            >
                                <div className="space-y-4">
                                    <div className="flex justify-between items-start">
                                        <span className="inline-flex items-center px-2 py-1 rounded-md bg-white/5 text-[10px] font-bold text-zinc-400 border border-white/5 group-hover:bg-violet-500/10 group-hover:text-violet-400 transition-colors">
                                            D-{goal.daysLeft}
                                        </span>
                                        <div className="h-8 w-8 rounded-full border border-white/5 bg-zinc-800 flex items-center justify-center">
                                            <div className="relative h-6 w-6">
                                                <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 36 36">
                                                    <path className="text-zinc-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                                                    <path className="text-violet-500 transition-all duration-1000 ease-out" strokeDasharray={`${goal.progress}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <h4 className="font-bold text-lg leading-tight line-clamp-2">{goal.title}</h4>
                                        <p className="text-xs text-zinc-500">with {goal.coachName}</p>
                                    </div>

                                    <div className="pt-2 flex items-center text-xs font-bold text-zinc-500 group-hover:text-white transition-colors">
                                        자세히 보기 <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}

                    {/* Empty State / Add Card */}
                    {goals.length === 0 && (
                        <motion.div variants={item}>
                            <Link
                                href="/goals/new"
                                className="shrink-0 w-[280px] p-5 rounded-2xl bg-zinc-900/50 border border-white/5 border-dashed hover:border-violet-500/30 hover:bg-zinc-900 flex flex-col items-center justify-center gap-4 text-zinc-500 hover:text-violet-400 transition-all group"
                            >
                                <div className="h-12 w-12 rounded-full bg-zinc-800 group-hover:bg-violet-500/20 flex items-center justify-center transition-colors">
                                    <Plus className="h-6 w-6" />
                                </div>
                                <span className="font-bold text-sm">새로운 목표 시작하기</span>
                            </Link>
                        </motion.div>
                    )}
                </motion.div>

                <button
                    onClick={() => {
                        const container = document.getElementById('goal-scroll-container');
                        container?.scrollBy({ left: 300, behavior: 'smooth' });
                    }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
                >
                    <ArrowRight className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
}
