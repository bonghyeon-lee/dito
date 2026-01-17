import { MilestoneCard } from "./MilestoneCard";
import { motion } from "framer-motion";

// Mock data types for now - usually comes from API
interface RoadmapProps {
    items: {
        id: number;
        title: string;
        isCompleted: boolean;
        isLocked: boolean;
        tasks: {
            id: number;
            title: string;
            isCompleted: boolean;
            dueDate?: string | null;
        }[];
    }[];
    onTaskToggle: (id: number) => void;
    onTaskUpdate?: (id: number, title: string, dueDate: string | null) => void;
    onTaskDelete?: (id: number) => void;
}

export function RoadmapView({ items, onTaskToggle, onTaskUpdate, onTaskDelete }: RoadmapProps) {
    return (
        <div className="relative space-y-8 py-8">
            {/* Vertical Line */}
            <div className="absolute left-[19px] top-8 bottom-0 w-0.5 bg-gradient-to-b from-violet-500/50 via-zinc-800 to-transparent md:hidden" />

            {items.map((milestone, index) => (
                <div key={milestone.id} className="relative z-10">
                    {/* Mobile Timeline Node */}
                    <div className="absolute left-0 top-8 h-10 w-10 bg-zinc-950 rounded-full border-4 border-zinc-900 flex items-center justify-center md:hidden z-20">
                        <div className={`h-3 w-3 rounded-full ${milestone.isCompleted ? "bg-violet-500" : "bg-zinc-700"}`} />
                    </div>

                    <MilestoneCard
                        {...milestone}
                        index={index}
                        onTaskToggle={onTaskToggle}
                        onTaskUpdate={onTaskUpdate}
                        onTaskDelete={onTaskDelete}
                    />
                </div>
            ))}

            {items.length === 0 && (
                <div className="text-center py-20 text-zinc-500">
                    <p>로드맵이 생성되지 않았습니다.</p>
                </div>
            )}
        </div>
    );
}
