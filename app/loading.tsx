import { Skeleton } from "@/shared/ui";

export default function Loading() {
    return (
        <main className="min-h-screen bg-zinc-950 text-white pb-24 md:pb-12">
            <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-10">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div className="space-y-2">
                        <Skeleton className="h-6 w-32" />
                        <Skeleton className="h-4 w-48" />
                    </div>
                    <Skeleton className="h-10 w-10 rounded-full" />
                </div>

                {/* Daily Briefing Skeleton */}
                <div className="relative overflow-hidden rounded-3xl bg-zinc-900/50 border border-white/5 p-8">
                    <div className="space-y-6">
                        <Skeleton className="h-4 w-24" />
                        <div className="space-y-2">
                            <Skeleton className="h-8 w-64" />
                            <Skeleton className="h-8 w-48" />
                            <Skeleton className="h-16 w-full max-w-2xl" />
                        </div>
                        <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                            <Skeleton className="h-5 w-5 rounded-full" />
                            <div className="space-y-2 flex-1">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-3 w-24" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Active Goals Skeleton */}
                <div className="flex gap-4 overflow-hidden">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="min-w-[280px] h-[160px] rounded-3xl bg-zinc-900/50 border border-white/5 p-6 space-y-4">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-6 w-40" />
                            <Skeleton className="h-2 w-full rounded-full" />
                        </div>
                    ))}
                </div>

                {/* Tasks & Widgets Skeleton */}
                <section className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-6">
                        <Skeleton className="h-8 w-40" />
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="p-4 rounded-2xl bg-zinc-900/50 border border-white/5 flex items-center gap-4">
                                    <Skeleton className="h-6 w-6 rounded-md" />
                                    <div className="flex-1 space-y-2">
                                        <Skeleton className="h-4 w-3/4" />
                                        <Skeleton className="h-3 w-1/4" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:block space-y-6">
                        <Skeleton className="h-40 w-full rounded-3xl" />
                        <Skeleton className="h-40 w-full rounded-3xl" />
                        <Skeleton className="h-64 w-full rounded-3xl" />
                    </div>
                </section>
            </div>
        </main>
    );
}
