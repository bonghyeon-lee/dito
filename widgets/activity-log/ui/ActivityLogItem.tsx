import { ActivityLogData } from "@/shared/api/activity-logs";
import { cn } from "@/shared/lib/utils";
import { CheckCircle2, Trophy, User, FileText, Calendar } from "lucide-react";

interface ActivityLogItemProps {
    activity: {
        id: number;
        content: string | null;
        createdAt: Date;
        sentiment?: string | null;
        goalId?: number; // Added to match inferred type, though strict type coming from DB might differ
        taskId?: number | null;
        aiFeedback?: { content: string } | null;
    };
}

export function ActivityLogItem({ activity }: ActivityLogItemProps) {
    // Simple helper for icon selection based on content or other props
    // Real implementation might depend on a explicit 'type' field which we might add later.
    const getIcon = () => {
        if (activity.content?.toLowerCase().includes("completed")) return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
        if (activity.content?.toLowerCase().includes("goal")) return <Trophy className="h-4 w-4 text-amber-500" />;
        if (activity.content?.toLowerCase().includes("profile")) return <User className="h-4 w-4 text-violet-500" />;
        return <FileText className="h-4 w-4 text-zinc-500" />;
    };

    const timeAgo = (date: Date) => {
        const now = new Date();
        const diffInSeconds = Math.floor((now.getTime() - new Date(date).getTime()) / 1000);

        if (diffInSeconds < 60) return "Just now";
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
        return new Date(date).toLocaleDateString();
    };

    return (
        <div className="flex items-start gap-3 py-3 border-b border-white/5 last:border-0 group hover:bg-white/5 rounded-lg px-2 -mx-2 transition-colors">
            <div className="mt-1 bg-zinc-800/50 p-1.5 rounded-full border border-white/5 shadow-sm">
                {getIcon()}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm text-zinc-200 line-clamp-2 leading-relaxed">
                    {activity.content}
                </p>
                <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-zinc-500 flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {timeAgo(activity.createdAt)}
                    </span>
                    {/* Placeholder for sentiment or other metadata */}
                    {activity.sentiment && (
                        <span className="text-xs bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded-md border border-white/5">
                            {activity.sentiment}
                        </span>
                    )}
                </div>
                {activity.aiFeedback && (
                    <div className="mt-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3 text-xs text-indigo-200">
                        <span className="font-bold text-indigo-400 mr-1">AI Coach:</span>
                        {activity.aiFeedback.content}
                    </div>
                )}
            </div>
        </div>
    );
}
