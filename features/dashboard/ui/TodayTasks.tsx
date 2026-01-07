"use client";

import { TaskItem } from "@/entities/task";
import { CalendarCheck } from "lucide-react";
import { useState } from "react";
import { toggleTask } from "../api/toggleTask";

interface Task {
    id: number;
    title: string;
    isCompleted: boolean;
    goalTitle: string;
}

interface TodayTasksProps {
    tasks: Task[];
    userId: string;
}

export function TodayTasks({ tasks: initialTasks, userId }: TodayTasksProps) {
    const [tasks, setTasks] = useState(initialTasks);

    const handleToggle = async (id: number) => {
        // Optimistic update
        setTasks(prev => prev.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));

        // Call server action (assuming routines are toggleable here)
        // Note: We need to know if it isRoutine. TodayTasks presumably only shows Routines for now based on getDashboardData logic.
        // Or if we mix milestones, we need a type discriminator.
        // For now assuming all TodayTasks are routines or handled same way.
        // getDashboardData returns `todayTasks` which are aggregated routines.
        const isRoutine = true;
        await toggleTask(id, userId, isRoutine);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-2 px-1">
                <CalendarCheck className="h-4 w-4 text-emerald-500" />
                <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Today's Focus</h3>
            </div>

            <div className="space-y-3">
                {tasks.map((task) => (
                    <div key={task.id} className="relative">
                        <TaskItem
                            id={task.id}
                            title={task.title}
                            isCompleted={task.isCompleted}
                            dueDate={task.goalTitle} // Using dueDate prop to show goal context
                            onToggle={handleToggle}
                        />
                    </div>
                ))}

                {tasks.length === 0 && (
                    <div className="text-center py-12 border border-dashed border-white/5 rounded-2xl bg-zinc-900/30">
                        <p className="text-zinc-500 text-sm">오늘 예정된 태스크가 없습니다.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
