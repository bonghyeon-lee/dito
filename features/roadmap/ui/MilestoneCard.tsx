import { TaskItem } from "@/entities/task";
import { Flag, Lock, MapPin } from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface Task {
    id: number;
    title: string;
    isCompleted: boolean;
    dueDate?: string | null;
}

interface MilestoneCardProps {
    title: string;
    isCompleted: boolean;
    isLocked: boolean;
    tasks: Task[];
    index: number;
    onTaskToggle: (id: number) => void;
    onTaskUpdate?: (id: number, title: string, dueDate: string | null) => void;
    onTaskDelete?: (id: number) => void;
}

export function MilestoneCard({ title, isCompleted, isLocked, tasks, index, onTaskToggle, onTaskUpdate, onTaskDelete }: MilestoneCardProps) {
    const completedTasks = tasks.filter(t => t.isCompleted).length;
    const progress = Math.round((completedTasks / tasks.length) * 100) || 0;

    return (
        <div className={cn(
            "relative pl-8 md:pl-0 md:ml-0 transition-all duration-500",
            isLocked ? "opacity-50 grayscale" : "opacity-100"
        )}>
            {/* Timeline Connector (Mobile: Left, Desktop: Center implications handled by parent) */}

            <div className={cn(
                "rounded-3xl border p-6 space-y-6 transition-all",
                isCompleted
                    ? "bg-violet-950/20 border-violet-500/20"
                    : isLocked
                        ? "bg-zinc-900/40 border-white/5"
                        : "bg-zinc-900/80 border-white/10 hover:border-violet-500/30"
            )}>
                {/* Header */}
                <div className="flex items-start justify-between">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500">
                            {isLocked ? <Lock className="h-3 w-3" /> : <MapPin className="h-3 w-3 text-violet-500" />}
                            Milestone {index + 1}
                        </div>
                        <h3 className={cn(
                            "text-xl font-bold",
                            isCompleted ? "text-zinc-400 line-through" : "text-white"
                        )}>
                            {title}
                        </h3>
                    </div>

                    {/* Progress Badge */}
                    <div className={cn(
                        "px-3 py-1 rounded-full text-xs font-bold border",
                        progress === 100
                            ? "bg-green-500/10 border-green-500/20 text-green-500"
                            : "bg-zinc-800 border-white/5 text-zinc-400"
                    )}>
                        {progress}%
                    </div>
                </div>

                {/* Tasks */}
                {!isLocked && (
                    <div className="space-y-3">
                        {tasks.map((task) => (
                            <TaskItem
                                key={task.id}
                                {...task}
                                onToggle={(id) => onTaskToggle(id)}
                                onUpdate={onTaskUpdate}
                                onDelete={onTaskDelete}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
