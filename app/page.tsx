"use client";

import { useUserStore } from "@/entities/user";
import { DailyBriefing, GoalList, TodayTasks } from "@/features/dashboard";
import { ActivityLogFeed } from "@/widgets/activity-log";
import { UserInitializer } from "@/entities/user/ui/UserInitializer";
import Link from "next/link";
import { ArrowRight, Sparkles, Plus } from "lucide-react";
import { useState, useEffect } from "react";
import { OnboardingGuard } from "@/features/onboarding/ui/OnboardingGuard";

// Mock Data
const MOCK_GOALS = [
  { id: 1, title: "풀스택 개발 마스터하기", progress: 35, daysLeft: 84, coachName: "오리온" },
  { id: 2, title: "매일 아침 6시 기상 챌린지", progress: 80, daysLeft: 12, coachName: "드라코" },
];

const MOCK_TASKS = [
  { id: 101, title: "Next.js 14 App Router 문서 읽기", isCompleted: true, goalTitle: "풀스택 마스터" },
  { id: 102, title: "Supabase DB 스키마 설계하기", isCompleted: false, goalTitle: "풀스택 마스터" },
  { id: 201, title: "기상 인증 사진 업로드", isCompleted: false, goalTitle: "미라클 모닝" },
];

export default function Home() {
  const { id, name, nickname, isAuthenticated } = useUserStore();
  const [isHydrated, setIsHydrated] = useState(false);
  const [tasks, setTasks] = useState(MOCK_TASKS);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleTaskToggle = (id: number) => {
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, isCompleted: !t.isCompleted } : t
    ));
  };

  if (!isHydrated) return null;

  // Show landing page if not logged in
  if (!isAuthenticated) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white p-6 relative overflow-hidden">
        <UserInitializer />

        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[128px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px]" />
        </div>

        <div className="relative z-10 max-w-3xl w-full text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-violet-500 animate-pulse" />
            <span className="text-xs font-medium text-zinc-300">AI Persona Goal Manager</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tighter bg-gradient-to-br from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent pb-2">
            Dito.
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 max-w-lg mx-auto leading-relaxed">
            당신만의 AI 페르소나와 함께<br />
            목표를 설계하고, 실행하고, 달성하세요.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link
              href="/auth/login"
              className="group h-12 px-8 rounded-full bg-white text-black font-bold text-lg flex items-center gap-2 hover:bg-zinc-200 transition-all"
            >
              시작하기
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="#features"
              className="h-12 px-8 rounded-full text-zinc-400 font-medium hover:text-white transition-colors flex items-center justify-center"
            >
              더 알아보기
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-8 text-zinc-600 text-xs text-center w-full">
          <p>© 2024 Dito. All rights reserved.</p>
        </div>
      </main>
    );
  }

  // Authenticated Dashboard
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
            <span className="text-sm font-bold">{nickname?.[0] || name?.[0]}</span>
          </Link>
        </div>

        {/* Daily Briefing */}
        <DailyBriefing
          userName={nickname || name || "User"}
          summary="오늘은 '풀스택 마스터' 목표에 집중하는 날입니다. 어제보다 15% 더 높은 집중력을 발휘해보세요."
          quote={{
            text: "시작이 반이다. 하지만 나머지 반은 끝까지 해내는 것이다.",
            author: "Aristotle"
          }}
        />

        {/* Active Goals */}
        <section>
          <GoalList goals={MOCK_GOALS} />
        </section>

        {/* Today's Tasks */}
        <section className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <TodayTasks
              tasks={tasks}
              onToggle={handleTaskToggle}
            />
          </div>

          {/* Side Widgets (Placeholder) */}
          <div className="hidden md:block space-y-6">
            <div className="p-6 rounded-3xl bg-zinc-900/30 border border-white/5 space-y-4">
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="h-3 w-3" /> Streak
              </h3>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-black text-white">12</span>
                <span className="text-sm font-medium text-zinc-500 mb-1">days</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 w-[60%]" />
              </div>
            </div>

            {id && <ActivityLogFeed userId={id} />}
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
