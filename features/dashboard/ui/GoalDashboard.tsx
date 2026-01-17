"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, CheckCircle2, Circle, Target, Calendar, User, Plus } from "lucide-react";
import Link from "next/link";
import { Button, Card } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { toggleTask } from "../api/toggleTask";
import { toggleTask } from "../api/toggleTask";
import { ActivityLogFeed } from "@/widgets/activity-log";
import { RecordingModal } from "@/features/recording/ui/RecordingModal";

interface DashboardProps {
    data: {
        goal: any;
        milestones: any[];
        routines: any[];
        progress: number;
    };
    userId: string;
}

export function GoalDashboard({ data, userId }: DashboardProps) {
    const { goal, milestones: initialMilestones, routines: initialRoutines, progress } = data;

    // Optimistic state
    const [milestones, setMilestones] = useState(initialMilestones);
    const [milestones, setMilestones] = useState(initialMilestones);
    const [routines, setRoutines] = useState(initialRoutines);
    const [recordingModalState, setRecordingModalState] = useState<{
        isOpen: boolean;
        taskId: number;
        taskTitle: string;
        goalId: number;
    }>({ isOpen: false, taskId: 0, taskTitle: "", goalId: 0 });

    const handleToggle = async (taskId: number, isRoutine: boolean, title: string) => {
        // optimistically toggle
        const isCompleting = isRoutine
            ? !routines.find(r => r.id === taskId)?.isCompleted
            : !milestones.find(m => m.id === taskId)?.isCompleted;

        if (isRoutine) {
            setRoutines(prev => prev.map(t => t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t));
        } else {
            setMilestones(prev => prev.map(t => t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t));
        }

        const result = await toggleTask(taskId, userId, isRoutine);
        if (!result.success) {
            // revert if failed (omitted for brevity in MVP)
            alert("Failed to update task");
            return;
        }

        if (isCompleting) {
            setRecordingModalState({
                isOpen: true,
                taskId,
                taskTitle: title,
                goalId: goal.id
            });
        }
    };

    return (
        <div className="grid lg:grid-cols-[1fr,400px] gap-8">
            {/* Left Column: Vision & Progress */}
            <div className="space-y-8">
                {/* Vision Card */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-900/50 to-indigo-900/50 border border-white/10 p-8">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl -mr-16 -mt-16" />

                    <div className="relative z-10 space-y-6">
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="text-violet-300 font-bold tracking-widest text-xs uppercase mb-2">My Vision</h3>
                                <h1 className="text-3xl md:text-4xl font-black italic tracking-tighter text-white leading-tight">
                                    "{goal.description || goal.title}"
                                    {/* Ideally Vision is stored separately or in description. Using desc for now. */}
                                </h1>
                            </div>
                            <div className="flex items-center gap-3">
                                <Link href="/goals/new">
                                    <Button size="sm" variant="ghost" className="rounded-full h-10 w-10 p-0 bg-white/5 hover:bg-white/10 border border-white/5">
                                        <Plus className="h-5 w-5 text-zinc-400" />
                                    </Button>
                                </Link>
                                <div className="h-12 w-12 rounded-full bg-violet-500/20 flex items-center justify-center border border-violet-500/50">
                                    <Sparkles className="h-6 w-6 text-violet-300" />
                                </div>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm font-medium text-zinc-400">
                                <span>Milestone Progress</span>
                                <span>{progress}%</span>
                            </div>
                            <div className="h-3 w-full bg-black/40 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    className="h-full bg-gradient-to-r from-violet-500 to-indigo-400"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Milestones List */}
                <div className="space-y-4">
                    <h3 className="text-zinc-500 font-bold tracking-widest text-xs uppercase flex items-center gap-2">
                        <Target className="h-4 w-4" /> key Milestones
                    </h3>
                    <div className="space-y-3">
                        {milestones.map((m) => (
                            <div
                                key={m.id}
                                className={cn(
                                    "flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer",
                                    m.isCompleted
                                        ? "bg-zinc-900/30 border-zinc-800 opacity-60"
                                        : "bg-zinc-900 border-white/5 hover:border-white/10"
                                )}
                                        : "bg-zinc-900 border-white/5 hover:border-white/10"
                                )}
                        onClick={() => handleToggle(m.id, false, m.title)}
                            >
                        <div className={cn(
                            "h-6 w-6 rounded-full flex items-center justify-center border transition-colors",
                            m.isCompleted ? "bg-emerald-500 border-emerald-500" : "border-zinc-600"
                        )}>
                            {m.isCompleted && <CheckCircle2 className="h-4 w-4 text-black" />}
                        </div>
                        <div className="flex-1">
                            <p className={cn("font-medium transition-all", m.isCompleted ? "line-through text-zinc-500" : "text-zinc-200")}>
                                {m.title}
                            </p>
                            {m.dueDate && <p className="text-xs text-zinc-500 mt-0.5">Due: {new Date(m.dueDate).toLocaleDateString()}</p>}
                        </div>
                    </div>
                        ))}
                </div>
            </div>
        </div>

            {/* Right Column: Today's Routines */ }
    <div className="space-y-6">
        <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6 h-full backdrop-blur-sm">
            <h3 className="text-zinc-500 font-bold tracking-widest text-xs uppercase flex items-center gap-2 mb-6">
                <Calendar className="h-4 w-4" /> Today's Routine
            </h3>

            <div className="space-y-3">
                {routines.map((r) => (
                    <div
                        key={r.id}
                        className={cn(
                            "group flex items-center gap-3 p-3 rounded-lg transition-all cursor-pointer",
                            r.isCompleted ? "bg-emerald-900/10" : "hover:bg-white/5"
                        )}
                        r.isCompleted ? "bg-emerald-900/10" : "hover:bg-white/5"
                )}
                onClick={() => handleToggle(r.id, true, r.title)}
                            >
                <div className={cn(
                    "h-5 w-5 rounded-md flex items-center justify-center border transition-colors",
                    r.isCompleted ? "bg-emerald-500 border-emerald-500" : "border-zinc-700 bg-zinc-900 group-hover:border-zinc-500"
                )}>
                    {r.isCompleted && <CheckCircle2 className="h-3.5 w-3.5 text-black" />}
                </div>
                <span className={cn("text-sm font-medium transition-colors", r.isCompleted ? "text-emerald-400 line-through" : "text-zinc-300")}>
                    {r.title}
                </span>
            </div>
                        ))}

            {routines.length === 0 && (
                <p className="text-zinc-500 text-sm italic">No routines for today.</p>
            )}
        </div>

        {/* Coach Mini Card */}
        <div className="mt-12 pt-6 border-t border-white/5">
            <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-lg">
                    🤖
                </div>
                <div>
                    <p className="text-sm font-bold text-white">AI Coach</p>
                    <p className="text-xs text-zinc-500">Always watching...</p>
                </div>
            </div>
            <div className="bg-black/40 rounded-xl p-4 text-sm text-zinc-400 italic">
                "작은 승리가 모여 위대한 결과를 만듭니다. 오늘도 루틴 하나를 완수해보세요!"
            </div>
        </div>
    </div>

    {/* Activity Log Feed */ }
    <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6 h-auto backdrop-blur-sm">
        <ActivityLogFeed userId={userId} className="bg-transparent border-none p-0" />
    </div>
            </div >
                </div >
            </div >

        <RecordingModal
            isOpen={recordingModalState.isOpen}
            onClose={() => setRecordingModalState(prev => ({ ...prev, isOpen: false }))}
            goalId={recordingModalState.goalId}
            taskId={recordingModalState.taskId}
            taskTitle={recordingModalState.taskTitle}
        />
        </div >
    );
}
