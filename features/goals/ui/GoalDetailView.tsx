"use client";

import { GoalHeader } from "@/entities/goal";
import { RoadmapView } from "@/features/roadmap";
import { useState } from "react";
import { toggleTask } from "@/features/dashboard/api/toggleTask";

interface Props {
    goal: any;
    milestones: any[];
    userId: string;
}

export function GoalDetailView({ goal, milestones: initialMilestones, userId }: Props) {
    // Adapt flat milestones to nested UI structure
    // DB Milestone -> UI Item (Phase) -> UI Task (The Milestone)
    const adaptMilestones = (flatMilestones: any[]) => {
        return flatMilestones.map((m, index) => ({
            id: m.id, // Use milestone ID for the container too? Or index? 
            title: `Phase ${index + 1}: ${m.title}`, // Composite title or just "Phase N"
            isCompleted: m.isCompleted,
            isLocked: false, // Implement lock logic if needed (e.g. previous not completed)
            tasks: [
                {
                    id: m.id,
                    title: m.title, // The actual actionable item
                    isCompleted: m.isCompleted,
                    dueDate: m.dueDate
                }
            ]
        }));
    };

    const [items, setItems] = useState(adaptMilestones(initialMilestones));

    const handleTaskToggle = async (taskId: number) => {
        // Optimistic Update
        setItems(prev => prev.map(item => ({
            ...item,
            tasks: item.tasks.map(t =>
                t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t
            ),
            // Update parent completeness if needed, though simpler verification is just task toggle
            isCompleted: item.tasks.some(t => t.id === taskId && !t.isCompleted) // simplistic logic, assumes single task
        })));

        // Server Action
        await toggleTask(taskId, userId, false);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <GoalHeader
                {...goal}
                personaName={(goal.personaSnapshot as any)?.name || goal.userPersona?.name || "Unknown"}
            />

            <div className="space-y-6">
                <h2 className="text-2xl font-bold px-4 md:px-0">나의 로드맵</h2>
                <RoadmapView
                    items={items}
                    onTaskToggle={handleTaskToggle}
                />
            </div>
        </div>
    );
}
