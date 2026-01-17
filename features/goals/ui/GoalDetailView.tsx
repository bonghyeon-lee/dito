"use client";

import { GoalHeader } from "@/entities/goal";
import { RoadmapView } from "@/features/roadmap";
import { useState } from "react";
import { toggleTask } from "@/features/dashboard/api/toggleTask";
import { RecordingModal } from "@/features/recording/ui/RecordingModal";
import { updateTask } from "@/features/dashboard/api/updateTask";
import { deleteTask } from "@/features/dashboard/api/deleteTask";
import { updateGoal } from "@/features/goals/api/updateGoal";
import { deleteGoal } from "@/features/goals/api/deleteGoal";
import { useRouter } from "next/navigation";

interface Props {
    goal: any;
    milestones: any[];
    routines: any[];
    userId: string;
}

export function GoalDetailView({ goal, milestones: initialMilestones, routines: initialRoutines, userId }: Props) {
    const router = useRouter(); // For refresh if needed

    // Adapt flat milestones to nested UI structure
    // DB Milestone -> UI Item (Phase) -> UI Task (The Milestone)
    const adaptMilestones = (milestones: any[]) => {
        return milestones.map((m, index) => ({
            id: m.id,
            title: `Phase ${index + 1}: ${m.title}`,
            isCompleted: m.isCompleted,
            isLocked: false,
            tasks: (m.tasks && m.tasks.length > 0) ? m.tasks : [] // Use nested tasks if available
        }));
    };

    const [items, setItems] = useState(adaptMilestones(initialMilestones));

    // Adapt Routines similarly
    const adaptRoutines = (routines: any[]) => {
        return routines.map((r) => ({
            id: r.id,
            title: (r.frequency as any)?.value || "Daily Routine",
            isCompleted: r.isCompleted,
            isLocked: false,
            tasks: [{
                id: r.id,
                title: r.title,
                isCompleted: r.isCompleted,
                dueDate: null
            }]
        }));
    };
    const [routineItems, setRoutineItems] = useState(adaptRoutines(initialRoutines));
    const [recordingModalState, setRecordingModalState] = useState<{
        isOpen: boolean;
        taskId: number;
        taskTitle: string;
    }>({ isOpen: false, taskId: 0, taskTitle: "" });

    const handleTaskToggle = async (taskId: number) => {
        // Find task details
        let taskTitle = "";
        let isCompleting = false;
        let isRoutine = false;

        // Check Milestones
        const newItems = items.map(item => ({
            ...item,
            tasks: item.tasks.map((t: any) => {
                if (t.id === taskId) {
                    isCompleting = !t.isCompleted;
                    taskTitle = t.title;
                    return { ...t, isCompleted: !t.isCompleted };
                }
                return t;
            }),
            isCompleted: item.tasks.some((t: any) => t.id === taskId && !t.isCompleted)
        }));
        setItems(newItems);

        // Check Routines
        const newRoutineItems = routineItems.map(item => ({
            ...item,
            tasks: item.tasks.map((t: any) => {
                if (t.id === taskId) {
                    isRoutine = true; // Found in routines
                    isCompleting = !t.isCompleted;
                    taskTitle = t.title;
                    return { ...t, isCompleted: !t.isCompleted };
                }
                return t;
            })
        }));
        setRoutineItems(newRoutineItems);

        // Server Action
        await toggleTask(taskId, userId, isRoutine);

        // If completing, show celebration/recording modal
        if (isCompleting) {
            setRecordingModalState({
                isOpen: true,
                taskId,
                taskTitle
            });
        }
    };

    const handleTaskUpdate = async (taskId: number, newTitle: string, newDueDate: string | null) => {
        // Optimistic Update
        const newItems = items.map(item => ({
            ...item,
            tasks: item.tasks.map((t: any) => t.id === taskId ? { ...t, title: newTitle, dueDate: newDueDate } : t)
        }));
        setItems(newItems);

        const newRoutineItems = routineItems.map(item => ({
            ...item,
            tasks: item.tasks.map((t: any) => t.id === taskId ? { ...t, title: newTitle, dueDate: newDueDate } : t)
        }));
        setRoutineItems(newRoutineItems);

        // Server Action
        await updateTask(taskId, { title: newTitle, dueDate: newDueDate });
    };

    const handleTaskDelete = async (taskId: number) => {
        if (!confirm("정말 이 작업을 삭제하시겠습니까?")) return;

        // Optimistic Update
        const newItems = items.map(item => ({
            ...item,
            tasks: item.tasks.filter((t: any) => t.id !== taskId)
        }));
        setItems(newItems);

        const newRoutineItems = routineItems.map(item => ({
            ...item,
            tasks: item.tasks.filter((t: any) => t.id !== taskId)
        }));
        setRoutineItems(newRoutineItems);

        // Server Action
        await deleteTask(taskId);
    };

    const handleGoalUpdate = async (title: string, description: string) => {
        // Optimistic update for UI? Goal prop is passed from server, so a refresh is best or local state wrap.
        // For simplicity, we just call server action and router.refresh() (implied by revalidatePath in action)

        await updateGoal(goal.id, { title, description });
        router.refresh();
    };

    const handleGoalDelete = async () => {
        if (!confirm("정말 이 목표를 삭제하시겠습니까?\n이 작업은 되돌릴 수 없으며, 모든 기록과 피드백이 삭제됩니다.")) return;

        const result = await deleteGoal(goal.id, userId);
        if (result.success) {
            router.push("/");
        } else {
            alert("목표 삭제에 실패했습니다.");
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <GoalHeader
                {...goal}
                personaName={(goal.personaSnapshot as any)?.name || goal.userPersona?.name || "Unknown"}
                onUpdate={handleGoalUpdate}
                onDelete={handleGoalDelete}
            />

            <div className="space-y-6">
                <h2 className="text-2xl font-bold px-4 md:px-0">나의 로드맵</h2>
                <RoadmapView
                    items={items}
                    onTaskToggle={handleTaskToggle}
                    onTaskUpdate={handleTaskUpdate}
                    onTaskDelete={handleTaskDelete}
                />
            </div>

            {routineItems.length > 0 && (
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold px-4 md:px-0 flex items-center gap-2">
                        <span className="text-emerald-400">⚡️</span> Daily Routines
                    </h2>
                    <RoadmapView
                        items={routineItems}
                        onTaskToggle={handleTaskToggle}
                        onTaskUpdate={handleTaskUpdate}
                        onTaskDelete={handleTaskDelete}
                    />
                </div>
            )}


            <RecordingModal
                isOpen={recordingModalState.isOpen}
                onClose={() => setRecordingModalState(prev => ({ ...prev, isOpen: false }))}
                goalId={goal.id}
                taskId={recordingModalState.taskId}
                taskTitle={recordingModalState.taskTitle}
            />
        </div >
    );
}
