import { db } from "@/shared/api/db";
import { taskHistory, tasks } from "@/shared/api/db/schema";
import { eq, and, desc, gte } from "drizzle-orm";

export async function getStreak(userId: string) {
    // Get all completed history for this user, joining with tasks to check type if needed
    // For now, let's count ANY completion as maintaining the streak?
    // PRD FR-014 says "Routine Streak".

    // We need to fetch completion dates unique per day.
    const history = await db.select({
        completionDate: taskHistory.completionDate
    })
        .from(taskHistory)
        .where(and(
            eq(taskHistory.userId, userId),
            eq(taskHistory.isCompleted, true)
        ))
        .orderBy(desc(taskHistory.completionDate));

    if (history.length === 0) return 0;

    // Extract unique dates (YYYY-MM-DD strings)
    const dates = Array.from(new Set(history.map(h => h.completionDate)));

    if (dates.length === 0) return 0;

    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    // Check if the most recent completion is today or yesterday
    // If last completion was older than yesterday, streak is broken (0).
    const lastDate = dates[0];

    if (lastDate !== today && lastDate !== yesterday) {
        return 0;
    }

    let streak = 0;
    let currentDate = new Date(lastDate); // Start from the valid last date

    for (const dateStr of dates) {
        // Compare dateStr with expected currentDate
        const expectedDateStr = currentDate.toISOString().split('T')[0];

        if (dateStr === expectedDateStr) {
            streak++;
            // Move to previous day
            currentDate.setDate(currentDate.getDate() - 1);
        } else {
            // Gap found
            break;
        }
    }

    return streak;
}
