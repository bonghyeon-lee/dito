import { TaskItem } from "@/entities/task";
import { CalendarCheck } from "lucide-react";

interface Task {
    id: number;
    title: string;
    isCompleted: boolean;
    goalTitle: string;
}

interface TodayTasksProps {
    tasks: Task[];
    onToggle: (id: number) => void;
}

export function TodayTasks({ tasks, onToggle }: TodayTasksProps) {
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
                            onToggle={onToggle}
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
