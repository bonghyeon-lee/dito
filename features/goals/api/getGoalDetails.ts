"use server";

import { db } from "@/shared/api/db";
import { goals, tasks, taskHistory, coachPresets } from "@/shared/api/db/schema";
import { eq, and, asc } from "drizzle-orm";

export async function getGoalDetails(goalId: number, userId: string) {
    if (!userId) return null;

    // 1. Fetch Goal
    const goal = await db.query.goals.findFirst({
        where: and(
            eq(goals.id, goalId),
            eq(goals.userId, userId)
        ),
        with: {
            coachPreset: true
        }
    });

    if (!goal) return null;

    // 2. Fetch All Tasks
    const allTasks = await db.select().from(tasks)
        .where(eq(tasks.goalId, goalId))
        .orderBy(asc(tasks.orderIndex)); // Assuming orderIndex is set correctly

    // 3. Fetch History for Completion Status
    const history = await db.select().from(taskHistory)
        .where(eq(taskHistory.userId, userId)); // Optimize query later to filter by task IDs

    // 4. Transform Data for View
    // Structure expected:
    // Milestones (Top Level) -> Subtasks (Nested)
    // Current DB: Flat Milestones, Flat Routines.

    // Strategy: 
    // - Milestones from DB become the "Phases/Milestones".
    // - Since we don't have subtasks in DB yet, we will map them as "Milestones" with NO subtasks, 
    //   OR we can treat the "Routines" as tasks? No, Routines are daily.

    // Let's return the raw milestones and handle the visual adaptation in the UI component.
    // We will mark them as "tasks" for the UI adapter if needed.

    const todayStr = new Date().toISOString().split('T')[0];

    const mappedTasks = allTasks.map(t => {
        let isCompleted = false;

        if (t.type === 'ROUTINE') {
            isCompleted = history.some(h => h.taskId === t.id && h.isCompleted && h.completionDate === todayStr);
        } else {
            isCompleted = history.some(h => h.taskId === t.id && h.isCompleted);
        }

        return {
            ...t,
            isCompleted
        };
    });

    // Filter hierarchies
    const milestones = mappedTasks
        .filter(t => t.type === "MILESTONE")
        .map(m => {
            const subTasks = mappedTasks.filter(t => t.parentId === m.id);
            if (subTasks.length > 0) {
                return { ...m, tasks: subTasks };
            } else {
                return {
                    ...m,
                    tasks: [{
                        ...m,
                        parentId: m.id
                    }]
                };
            }
        });

    // Routines are now standalone
    const routines = mappedTasks.filter(t => t.type === "ROUTINE");

    // Calculate Progress
    const totalMilestones = milestones.length;
    const completedMilestones = milestones.filter(m => m.isCompleted).length;
    const progress = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;

    return {
        goal: {
            ...goal,
            progress, // Calculated progress
            daysLeft: Math.ceil(((goal.endDate ? new Date(goal.endDate).getTime() : Date.now()) - Date.now()) / (1000 * 3600 * 24))
        },
        milestones,
        routines
    };
}
