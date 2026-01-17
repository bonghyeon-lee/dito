"use client";

import { GoalHeader } from "@/entities/goal";
import { RoadmapView } from "@/features/roadmap";
import { useState, useEffect } from "react";
import { toggleTask } from "@/features/dashboard/api/toggleTask";
import { RecordingModal } from "@/features/recording/ui/RecordingModal";
import { updateTask } from "@/features/dashboard/api/updateTask";
import { deleteTask } from "@/features/dashboard/api/deleteTask";
import { updateGoal } from "@/features/goals/api/updateGoal";
import { deleteGoal } from "@/features/goals/api/deleteGoal";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";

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

    const [noteContent, setNoteContent] = useState((goal as any).noteContent || "");
    const [isSavingNote, setIsSavingNote] = useState(false);
    const [isEditing, setIsEditing] = useState(!noteContent); // Default to edit if empty

    // Sync local state when server content updates (e.g. after AI generation)
    useEffect(() => {
        if ((goal as any).noteContent !== undefined) {
            setNoteContent((goal as any).noteContent);
        }
    }, [(goal as any).noteContent]);


    const handleNoteBlur = async () => {
        setIsSavingNote(true);
        try {
            await updateGoal(goal.id, { noteContent });
            router.refresh();
        } catch (e) {
            console.error("Failed to save note", e);
        } finally {
            setIsSavingNote(false);
        }
    };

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

            {/* Goal Guide / Manual Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between px-4 md:px-0">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <span className="text-blue-400">📘</span> Goal Manual
                    </h2>
                    <div className="flex items-center gap-3">
                        {isSavingNote && <span className="text-xs text-zinc-500 animate-pulse">Saving...</span>}

                        <div className="bg-zinc-800 p-1 rounded-lg flex text-xs font-medium">
                            <button
                                onClick={() => setIsEditing(true)}
                                className={`px-3 py-1.5 rounded-md transition-all ${isEditing ? "bg-zinc-600 text-white shadow-sm" : "text-zinc-400 hover:text-white"}`}
                            >
                                Write
                            </button>
                            <button
                                onClick={() => setIsEditing(false)}
                                className={`px-3 py-1.5 rounded-md transition-all ${!isEditing ? "bg-blue-600 text-white shadow-sm" : "text-zinc-400 hover:text-white"}`}
                            >
                                Preview
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-zinc-900/50 rounded-2xl border border-white/5 p-4 md:p-6 transition-colors focus-within:border-blue-500/30 min-h-[400px]">
                    {isEditing ? (
                        <>
                            <textarea
                                className="w-full h-[400px] bg-transparent text-zinc-300 resize-none focus:outline-none font-mono text-sm leading-relaxed"
                                placeholder="# Goal Guide\n\nThis document will evolve as you complete milestones."
                                value={noteContent}
                                onChange={(e) => setNoteContent(e.target.value)}
                                onBlur={handleNoteBlur}
                            />
                            <p className="text-right text-xs text-zinc-600 mt-2">Supports Markdown. Auto-saves on blur.</p>
                        </>
                    ) : (
                        <div className="prose prose-invert prose-blue max-w-none prose-p:leading-relaxed prose-li:marker:text-zinc-500">
                            {/* Dynamic Import or standard import if server/client split allow */}
                            {/* Since this is client component, standard import works if installed */}
                            <ReactMarkdown>{noteContent || "*No content yet. Click Write to start!*"}</ReactMarkdown>
                        </div>
                    )}
                </div>
            </div>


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
