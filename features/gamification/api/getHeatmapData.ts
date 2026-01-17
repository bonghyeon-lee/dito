"use server";

import { db } from "@/shared/api/db";
import { taskHistory, tasks } from "@/shared/api/db/schema";
import { eq, and, gte, sql } from "drizzle-orm";

export async function getHeatmapData(userId: string) {
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    const dateStr = oneYearAgo.toISOString().split('T')[0];

    try {
        const history = await db.select({
            date: taskHistory.completionDate,
            count: sql<number>`cast(count(*) as int)`
        })
            .from(taskHistory)
            .innerJoin(tasks, eq(taskHistory.taskId, tasks.id))
            .where(and(
                eq(taskHistory.userId, userId),
                eq(tasks.type, "ROUTINE"),
                eq(taskHistory.isCompleted, true),
                gte(taskHistory.completionDate, dateStr)
            ))
            .groupBy(taskHistory.completionDate);

        return history.map(h => ({ date: h.date, count: h.count }));
    } catch (error) {
        console.error("Failed to fetch heatmap data:", error);
        return [];
    }
}
