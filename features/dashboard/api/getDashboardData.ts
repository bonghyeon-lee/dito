"use server";

import { db } from "@/shared/api/db";
import { goals, tasks, taskHistory } from "@/shared/api/db/schema";
import { eq, and, desc } from "drizzle-orm";
import { user } from "@/shared/api/db/schema";

import { generateDailyBriefing } from "@/features/dashboard/api/generateDailyBriefing";
import { getStreak } from "@/features/gamification/api/getStreak";
import { getRecentActivities } from "@/shared/api/activity-logs";
import { getHeatmapData } from "@/features/gamification/api/getHeatmapData";

export async function getDashboardData(userId: string) {
    if (!userId) return null;

    // 1. Get ALL Active Goals
    const activeGoals = await db.query.goals.findMany({
        where: and(
            eq(goals.userId, userId),
            eq(goals.status, "ACTIVE")
        ),
        with: {
            coachPreset: true,
        },
        orderBy: [desc(goals.createdAt)]
    });



    // 2. Get Tasks for ALL Active Goals


    // Using simple loop or Promise.all for now, or "inArray" query if preferred
    // For MVP, let's fetch all tasks where goalId in goalIds
    // Note: Drizzle's "inArray" needs to be imported

    // Let's rely on finding all tasks for these goals
    // But since we need to aggregate them for "Today's Tasks", we specifically want Routines for today.
    // However, GoalList also shows "Progress" per goal, so we need milestones too.

    // Let's fetch ALL tasks belonging to these goals
    /* 
       Ideally: 
       const allTasks = await db.select().from(tasks).where(inArray(tasks.goalId, goalIds));
    */

    // Let's implement getting tasks individually for cleaner verification or just use raw query if easier.
    // For now, let's map over goals to get their progress, and aggregate routines.

    const todayStr = new Date().toISOString().split('T')[0];

    const goalsWithProgress = await Promise.all(activeGoals.map(async (goal) => {
        const goalTasks = await db.select().from(tasks).where(eq(tasks.goalId, goal.id));

        // Fetch history
        const history = await db.select().from(taskHistory).where(eq(taskHistory.userId, userId)); // Optimization opportunity later

        const milestones = goalTasks.filter(t => t.type === "MILESTONE");
        const completedMilestones = milestones.filter(m => history.some(h => h.taskId === m.id && h.isCompleted)).length;
        const progress = milestones.length > 0 ? Math.round((completedMilestones / milestones.length) * 100) : 0;

        // Calculate days left
        const endDate = goal.endDate ? new Date(goal.endDate) : new Date(new Date().setDate(new Date().getDate() + 90)); // Default 90 days if null
        const daysLeft = Math.ceil((endDate.getTime() - new Date().getTime()) / (1000 * 3600 * 24));

        return {
            id: goal.id,
            title: goal.title,
            progress,
            daysLeft,
            coachName: goal.coachPreset.name,
            original: goal, // Keep original data if needed
            milestones // Pass milestones if needed for drill-down later
        };
    }));

    // Aggregate Today's Routines from ALL goals
    // We need to fetch routines for all these goals. 
    // We can reuse the loop above, but let's separate "Today's Focus" list.

    // We need a list of ALL routines from active goals.
    // Optimally, we fetch all tasks for goalIds.
    // For simplified code without 'inArray' import yet (need to check if imported), assuming strict mode:

    // We need a type that matches what we select + goalTitle
    type RoutineWithContext = typeof tasks.$inferSelect & { goalTitle: string };
    let allRoutines: RoutineWithContext[] = [];

    // Re-iterate or do it inside the map above. Let's do it inside the map above to save queries if we were fetching per goal.
    // But actually, unrelated to progress calculation, we just need "Today's Routines".

    for (const goal of activeGoals) {
        // 1. Find all parent Routines for this goal
        const parentRoutines = await db.select().from(tasks)
            .where(and(eq(tasks.goalId, goal.id), eq(tasks.type, "ROUTINE")));

        for (const routine of parentRoutines) {
            // 2. For each routine, find the current "Active" sub-task (ROUTINE_TASK)
            // Strategy: Find the first incomplete task, OR the latest created one if all completed for history?
            // Actually, simplified: Get all ROUTINE_TASKs for this parent that are NOT completed?
            // But we might want to show today's if it IS completed.

            // Let's fetch the LATEST by orderIndex.
            const subTasks = await db.select().from(tasks)
                .where(and(eq(tasks.parentId, routine.id), eq(tasks.type, "ROUTINE_TASK")))
                .orderBy(desc(tasks.orderIndex))
                .limit(1);

            if (subTasks.length > 0) {
                const currentTask = subTasks[0];
                allRoutines.push({ ...currentTask, goalTitle: goal.title });
            }
        }
    }

    // Check completion for today
    const history = await db.select().from(taskHistory).where(eq(taskHistory.userId, userId));
    const todayTasks = allRoutines.map(r => {
        const isCompleted = history.some(h => h.taskId === r.id && h.isCompleted && h.completionDate === todayStr);
        return {
            id: r.id,
            title: r.title,
            isCompleted,
            goalTitle: r.goalTitle,
            goalId: r.goalId,
            type: r.type
        };
    });

    // 4. Generate Daily Briefing
    const briefing = await generateDailyBriefing(userId);

    // 5. Gamification Data
    const streak = await getStreak(userId);
    const userData = await db.query.user.findFirst({
        where: eq(user.id, userId)
    });

    // 6. Recent Logs
    const recentLogs = await getRecentActivities(userId, 10);

    // 7. Routine Heatmap
    const heatmap = await getHeatmapData(userId);

    return {
        goals: goalsWithProgress,
        todayTasks,
        briefing,
        gamification: {
            streak,
            xp: userData?.xp || 0,
            level: userData?.level || 1,
            heatmap
        },
        activityLogs: recentLogs.success ? recentLogs.data : []
    };
}
