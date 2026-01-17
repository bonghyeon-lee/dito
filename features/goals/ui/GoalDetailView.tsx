"use client";

import { GoalHeader } from "@/entities/goal";
import { RoadmapView } from "@/features/roadmap";
import { useState } from "react";
import { toggleTask } from "@/features/dashboard/api/toggleTask";
import { RecordingModal } from "@/features/recording/ui/RecordingModal";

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
    const [recordingModalState, setRecordingModalState] = useState<{
        isOpen: boolean;
        taskId: number;
        taskTitle: string;
    }>({ isOpen: false, taskId: 0, taskTitle: "" });

    const handleTaskToggle = async (taskId: number) => {
        // Find task details
        let taskTitle = "";
        let isCompleting = false;

        const newItems = items.map(item => ({
            ...item,
            tasks: item.tasks.map(t => {
                if (t.id === taskId) {
                    isCompleting = !t.isCompleted; // If it was false, it becomes true (completing)
                    taskTitle = t.title;
                    return { ...t, isCompleted: !t.isCompleted };
                }
                return t;
            }),
            isCompleted: item.tasks.some(t => t.id === taskId && !t.isCompleted) // This logic was simplified in original, keeping it consistent
        }));

        setItems(newItems);

        // Server Action
        await toggleTask(taskId, userId, false);

        // If completing, show celebration/recording modal
        if (isCompleting) {
            setRecordingModalState({
                isOpen: true,
                taskId,
                taskTitle
            });
        }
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

            <RecordingModal
                isOpen={recordingModalState.isOpen}
                onClose={() => setRecordingModalState(prev => ({ ...prev, isOpen: false }))}
                goalId={goal.id}
                taskId={recordingModalState.taskId}
                taskTitle={recordingModalState.taskTitle}
            />
        </div>
    );
}
