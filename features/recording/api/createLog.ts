export async function createLog(data: {
    goalId: number;
    taskId?: number;
    content: string;
    imageUrl?: string;
    sentiment?: string;
    durationMinutes?: number;
}) {
    const response = await fetch(`/api/goals/${data.goalId}/logs`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("Failed to create log");
    }

    return response.json();
}
