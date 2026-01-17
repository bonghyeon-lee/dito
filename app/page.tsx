import { getSession } from "@/features/auth/api/getSession";
import { getDashboardData } from "@/features/dashboard/api/getDashboardData";
import { Button } from "@/shared/ui";
import { ArrowRight, Sparkles, Plus } from "lucide-react";
import Link from "next/link";
import { UserInitializer } from "@/entities/user/ui/UserInitializer";
import { OnboardingGuard } from "@/features/onboarding/ui/OnboardingGuard";
import { DailyBriefing, GoalList, TodayTasks } from "@/features/dashboard";
import { ActivityLogFeed } from "@/widgets/activity-log";
import { RoutineHeatmap } from "@/widgets/routine-heatmap";

export default async function Home() {
  const session = await getSession();
  // Fetch dashboard data regardless of session, but handle null inside
  const dashboardData = session?.user?.id ? await getDashboardData(session.user.id) : null;

  if (!dashboardData || !session?.user?.id) {
    // Landing Page Logic
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-zinc-950 text-white relative overflow-hidden">
        <UserInitializer />
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[128px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px]" />
        </div>

        <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
          <p className="fixed left-0 top-0 flex w-full justify-center border-b border-white/10 bg-zinc-950/50 pb-6 pt-8 backdrop-blur-2xl lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-zinc-900/50 lg:p-4">
            Get started by customizing your potential.
          </p>
          <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-zinc-950 via-zinc-950 lg:static lg:h-auto lg:w-auto lg:bg-none">
            <a
              className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0"
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              By Dito Team
            </a>
          </div>
        </div>

        <div className="relative flex place-items-center z-10 py-20">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-violet-500 animate-pulse" />
              <span className="text-xs font-medium text-zinc-300">AI Persona Goal Manager</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter bg-gradient-to-br from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent pb-2">
              Dito.
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 max-w-xl mx-auto leading-relaxed">
              AI 페르소나 분석 기반 목표 달성 코칭 서비스
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              {session ? (
                <Link href={(session.user as any).lastOnboardedAt ? "/goals/new" : "/onboarding"}>
                  <Button className="h-14 px-8 rounded-full text-lg bg-white text-black hover:bg-zinc-200 font-bold">
                    <Sparkles className="mr-2 h-5 w-5" />
                    {(session.user as any).lastOnboardedAt ? "New Goal" : "Start Journey"}
                  </Button>
                </Link>
              ) : (
                <Link href="/login">
                  <Button className="h-14 px-8 rounded-full text-lg bg-white text-black hover:bg-zinc-200 font-bold">
                    Login to Start
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              )}
              <a
                href="#features"
                className="h-14 px-8 rounded-full text-zinc-400 font-medium hover:text-white transition-colors flex items-center justify-center"
              >
                더 알아보기
              </a>
            </div>
          </div>
        </div>

        <div className="mb-32 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-4 lg:text-left mt-12 gap-4">
          {/* Feature placeholders could go here */}
        </div>
      </main>
    );
  }

  // Authenticated Dashboard with Legacy Layout restored
  const { goals, todayTasks, briefing, gamification } = dashboardData;
  const userName = session.user.name || "User";
  const userNickname = (session.user as any).nickname || userName;

  return (
    <main className="min-h-screen bg-zinc-950 text-white pb-24 md:pb-12">
      <UserInitializer />
      <OnboardingGuard />

      <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-10">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-zinc-500 text-xs">Today, {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
          </div>
          <Link href="/settings/profile" className="h-10 w-10 rounded-full bg-zinc-800 border border-white/5 flex items-center justify-center hover:bg-zinc-700 transition-colors">
            <span className="text-sm font-bold">{userNickname?.[0]?.toUpperCase()}</span>
          </Link>
        </div>

        {/* Daily Briefing */}
        <DailyBriefing
          userName={userNickname}
          summary={briefing?.content || "오늘도 힘찬 하루 보내세요!"}
          quote={briefing?.quote || {
            text: "시작이 반이다.",
            author: "속담"
          }}
        />

        {/* Active Goals List */}
        <section>
          <GoalList goals={goals} />
        </section>

        {/* Routine Heatmap - Moved to Main Width */}
        <section>
          <div className="p-6 rounded-3xl bg-zinc-900/30 border border-white/5 space-y-4">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="h-3 w-3 text-emerald-500" /> Routine Consistency
            </h3>
            <RoutineHeatmap data={gamification.heatmap} className="w-full" />
          </div>
        </section>

        {/* Today's Tasks & Side Widgets */}
        <section className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <TodayTasks tasks={todayTasks} userId={session.user.id} />
          </div>

          {/* Side Widgets */}
          <div className="hidden md:block space-y-6">
            {/* Level & XP Widget */}
            <div className="p-6 rounded-3xl bg-zinc-900/30 border border-white/5 space-y-4">
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="h-3 w-3 text-violet-500" /> Level {gamification.level}
              </h3>
              <div className="flex items-end justify-between gap-2">
                <span className="text-2xl font-bold text-white">{gamification.xp % 100} <span className="text-base text-zinc-500 font-normal">/ 100 XP</span></span>
              </div>
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-violet-500 transition-all duration-500" style={{ width: `${gamification.xp % 100}%` }} />
              </div>
            </div>



            {/* Streak Widget */}
            <div className="p-6 rounded-3xl bg-zinc-900/30 border border-white/5 space-y-4">
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="h-3 w-3 text-orange-500" /> Streak
              </h3>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-black text-white">{gamification.streak}</span>
                <span className="text-sm font-medium text-zinc-500 mb-1">days</span>
              </div>
              {/* Simple visual for streak: generic progress or just static for now */}
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 w-full opacity-20" />
                <div className="h-full bg-orange-500 transition-all duration-500" style={{ width: `${Math.min(gamification.streak * 10, 100)}%` }} />
              </div>
            </div>

            <ActivityLogFeed userId={session.user.id} initialLogs={dashboardData.activityLogs} />
          </div>
        </section>
      </div>

      {/* Mobile Floating Action Button */}
      <div className="fixed bottom-6 right-6 md:hidden">
        <Link href="/goals/new" className="h-14 w-14 rounded-full bg-violet-600 shadow-lg shadow-violet-600/30 flex items-center justify-center text-white">
          <Plus className="h-6 w-6" />
        </Link>
      </div>
    </main>
  );
}
