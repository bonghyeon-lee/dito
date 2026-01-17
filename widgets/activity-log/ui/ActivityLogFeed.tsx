"use client";

import { useEffect, useState } from "react";
import { getRecentActivities } from "@/shared/api/activity-logs";
import { ActivityLogItem } from "./ActivityLogItem";
import { Card } from "@/shared/ui";
import { Loader2, Activity } from "lucide-react";

interface ActivityLogFeedProps {
    userId: string;
    limit?: number;
    className?: string;
    initialLogs?: any[];
}

export function ActivityLogFeed({ userId, limit = 10, className, initialLogs = [] }: ActivityLogFeedProps) {
    const [logs, setLogs] = useState<any[]>(initialLogs);
    const [isLoading, setIsLoading] = useState(initialLogs.length === 0);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Only fetch if no initial logs provided (e.g. client-side mounting without server data)
        // Or we could fetch to update? For now, assume revalidatePath handles updates via page reload.
        if (initialLogs.length > 0) {
            setLogs(initialLogs);
            setIsLoading(false);
            return;
        }

        const fetchLogs = async () => {
            setIsLoading(true);
            const result = await getRecentActivities(userId, limit);
            if (result.success && result.data) {
                setLogs(result.data);
            } else {
                setError(result.error || "Failed to load activities");
            }
            setIsLoading(false);
        };

        if (userId) {
            fetchLogs();
        }
    }, [userId, limit, initialLogs]); // Added initialLogs dependency to update when props change

    return (
        <Card className={className}>
            <div className="flex items-center gap-2 mb-4">
                <Activity className="h-5 w-5 text-indigo-400" />
                <h3 className="font-semibold text-lg text-white">Recent Activity</h3>
            </div>

            {isLoading ? (
                <div className="flex justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-zinc-500" />
                </div>
            ) : error ? (
                <div className="text-center py-4 text-sm text-rose-400 bg-rose-500/5 rounded-lg border border-rose-500/10">
                    {error}
                </div>
            ) : logs.length === 0 ? (
                <div className="text-center py-8 text-zinc-500 text-sm bg-zinc-800/30 rounded-lg border border-white/5 border-dashed">
                    No recent activity found.
                </div>
            ) : (
                <div className="space-y-1">
                    {logs.map((log) => (
                        <ActivityLogItem key={log.id} activity={log} />
                    ))}
                </div>
            )}
        </Card>
    );
}
