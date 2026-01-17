"use client";

import { cn } from "@/shared/lib/utils";


interface HeatmapData {
    date: string;
    count: number;
}

interface RoutineHeatmapProps {
    data: HeatmapData[];
    className?: string;
}

export function RoutineHeatmap({ data, className }: RoutineHeatmapProps) {
    // Generate dates for the last 365 days
    const today = new Date();
    const dates: { date: string; count: number }[] = [];
    const dataMap = new Map(data.map(d => [d.date, d.count]));

    // Start from 52 weeks ago (approx) to fill a grid
    // For a nice grid, let's just do last ~160 days for desktop constrained width, or full year if space allows.
    // Let's do roughly 365 days but visualized in columns of 7 days (weeks).
    // 52 cols * 7 rows = 364 days.

    // Align end date to today.
    for (let i = 364; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        dates.push({
            date: dateStr,
            count: dataMap.get(dateStr) || 0
        });
    }

    const getColor = (count: number) => {
        if (count === 0) return "bg-zinc-900";
        if (count === 1) return "bg-emerald-900/40";
        if (count === 2) return "bg-emerald-700/60";
        if (count === 3) return "bg-emerald-600";
        return "bg-emerald-500";
    };

    return (
        <div className={cn("flex flex-col gap-2", className)}>
            <div className="flex bg-zinc-950/50 p-4 rounded-2xl border border-white/5 overflow-x-auto scrollbar-hide">
                {/* Day Labels */}
                <div className="flex flex-col gap-1 mr-2 pt-[18px]">
                    <span className="h-3 text-[10px] text-zinc-600 leading-3">Mon</span>
                    <span className="h-3 text-[10px] leading-3"></span>
                    <span className="h-3 text-[10px] text-zinc-600 leading-3">Wed</span>
                    <span className="h-3 text-[10px] leading-3"></span>
                    <span className="h-3 text-[10px] text-zinc-600 leading-3">Fri</span>
                </div>

                <div className="flex flex-col gap-1">
                    {/* Month Labels */}
                    {/* Month Labels */}
                    <div className="flex gap-1 mb-1 h-4 relative">
                        {Array.from({ length: 53 }).map((_, colIndex) => {
                            // Check if this column starts a new month or is the first column
                            const date = new Date(dates[colIndex * 7].date);
                            const prevDate = colIndex > 0 ? new Date(dates[(colIndex - 1) * 7].date) : null;

                            const isNewMonth = !prevDate || date.getMonth() !== prevDate.getMonth();

                            // Only show label if it's a new month and distinct enough (simplified logic)
                            if (isNewMonth) {
                                return (
                                    <span
                                        key={`month-${colIndex}`}
                                        className="absolute text-[10px] text-zinc-500 whitespace-nowrap"
                                        style={{ left: `${colIndex * 16}px` }} // 12px width + 4px gap = 16px per col
                                    >
                                        {date.toLocaleString('default', { month: 'short' })}
                                    </span>
                                );
                            }
                            return null;
                        })}
                    </div>

                    {/* Grid */}
                    <div className="flex gap-1">
                        {Array.from({ length: 53 }).map((_, colIndex) => (
                            <div key={colIndex} className="flex flex-col gap-1">
                                {Array.from({ length: 7 }).map((_, rowIndex) => {
                                    const index = colIndex * 7 + rowIndex;
                                    const item = dates[index];
                                    if (!item) return <div key={rowIndex} className="h-3 w-3" />; // Placeholder if out of bounds

                                    return (
                                        <div
                                            key={item.date}
                                            title={`${item.date}: ${item.count} routines`}
                                            className={cn(
                                                "h-3 w-3 rounded-sm transition-colors cursor-default",
                                                getColor(item.count)
                                            )}
                                        />
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end gap-2 text-[10px] text-zinc-500 pr-2">
                <span>Less</span>
                <div className="flex gap-1">
                    <div className="h-2.5 w-2.5 rounded-sm bg-zinc-900" />
                    <div className="h-2.5 w-2.5 rounded-sm bg-emerald-900/40" />
                    <div className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />
                    <div className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
                </div>
                <span>More</span>
            </div>
        </div>
    );
}
