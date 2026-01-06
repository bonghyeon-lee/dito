import { Check, Circle } from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface TaskItemProps {
    id: number;
    title: string;
    isCompleted: boolean;
    dueDate?: string | null;
    onToggle: (id: number) => void;
}

export function TaskItem({ id, title, isCompleted, dueDate, onToggle }: TaskItemProps) {
    return (
        <div
            onClick={() => onToggle(id)}
            className={cn(
                "group flex items-start gap-3 p-4 rounded-xl border transition-all cursor-pointer",
                isCompleted
                    ? "bg-zinc-900/50 border-zinc-800/50 opacity-60"
                    : "bg-zinc-900/80 border-white/5 hover:border-violet-500/30 hover:bg-zinc-800/80"
            )}
        >
            <div className={cn(
                "mt-0.5 h-5 w-5 rounded-full border flex items-center justify-center shrink-0 transition-colors",
                isCompleted
                    ? "bg-violet-500 border-violet-500"
                    : "border-zinc-600 group-hover:border-violet-400"
            )}>
                {isCompleted && <Check className="h-3 w-3 text-white" />}
            </div>

            <div className="flex-1 space-y-1">
                <p className={cn(
                    "text-sm font-medium transition-colors line-clamp-2",
                    isCompleted ? "text-zinc-500 line-through" : "text-zinc-200"
                )}>
                    {title}
                </p>
                {dueDate && (
                    <p className="text-xs text-zinc-600">
                        {dueDate}
                    </p>
                )}
            </div>
        </div>
    );
}
