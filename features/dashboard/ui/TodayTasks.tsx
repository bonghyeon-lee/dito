"use client";

import { TaskItem } from "@/entities/task";
import { CalendarCheck } from "lucide-react";
import { useState } from "react";
import { toggleTask } from "../api/toggleTask";
import { motion } from "framer-motion";
import { RecordingModal } from "@/features/recording/ui/RecordingModal";

interface Task {
    id: number;
    title: string;
    isCompleted: boolean;
    goalTitle: string;
    goalId: number;
    type: string;
}

interface TodayTasksProps {
    tasks: Task[];
    userId: string;
}

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
};

export function TodayTasks({ tasks: initialTasks, userId }: TodayTasksProps) {
    const [tasks, setTasks] = useState(initialTasks);
    const [recordingModalState, setRecordingModalState] = useState<{
        isOpen: boolean;
        taskId: number;
        taskTitle: string;
        goalId: number;
    }>({ isOpen: false, taskId: 0, taskTitle: "", goalId: 0 });

    const handleToggle = async (id: number) => {
        const task = tasks.find(t => t.id === id);
        if (!task) return;

        const isCompleting = !task.isCompleted;

        // Optimistic update
        setTasks(prev => prev.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));

        // Call server action (assuming routines are toggleable here)
        // Call server action (assuming routines are toggleable here)
        const isRoutine = task.type === "ROUTINE";
        await toggleTask(id, userId, isRoutine);

        if (isCompleting) {
            setRecordingModalState({
                isOpen: true,
                taskId: id,
                taskTitle: task.title,
                goalId: task.goalId
            });
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-2 px-1">
                <CalendarCheck className="h-4 w-4 text-emerald-500" />
                <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Today&apos;s Focus</h3>
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-3"
            >
                {tasks.map((task) => (
                    <motion.div key={task.id} variants={item} className="relative">
                        <TaskItem
                            id={task.id}
                            title={task.title}
                            isCompleted={task.isCompleted}
                            dueDate={task.goalTitle} // Using dueDate prop to show goal context
                            onToggle={handleToggle}
                        />
                    </motion.div>
                ))}

                {tasks.length === 0 && (
                    <motion.div variants={item} className="text-center py-12 border border-dashed border-white/5 rounded-2xl bg-zinc-900/30">
                        <p className="text-zinc-500 text-sm">오늘 예정된 태스크가 없습니다.</p>
                    </motion.div>
                )}
            </motion.div>

            <RecordingModal
                isOpen={recordingModalState.isOpen}
                onClose={() => setRecordingModalState(prev => ({ ...prev, isOpen: false }))}
                goalId={recordingModalState.goalId}
                taskId={recordingModalState.taskId}
                taskTitle={recordingModalState.taskTitle}
            />
        </div>
    );
}
