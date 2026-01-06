"use client";

import { GoalHeader } from "@/entities/goal";
import { RoadmapView } from "@/features/roadmap";
import { useState } from "react";

// Mock Data
const MOCK_GOAL = {
    title: "풀스택 개발 마스터하기",
    description: "프론트엔드부터 백엔드, 배포까지 스스로 서비스를 만들 수 있는 능력 갖추기",
    coachName: "설계자 오리온",
    daysLeft: 84,
    progress: 35
};

const INITIAL_MILESTONES = [
    {
        id: 1,
        title: "기초 다지기: Frontend Core",
        isCompleted: true,
        isLocked: false,
        tasks: [
            { id: 101, title: "HTML/CSS 시맨틱 마크업 이해하기", isCompleted: true, dueDate: "2024-01-15" },
            { id: 102, title: "Javascript ES6+ 핵심 문법 정복", isCompleted: true, dueDate: "2024-01-20" },
            { id: 103, title: "React 컴포넌트 생명주기 및 Hooks", isCompleted: true, dueDate: "2024-01-25" },
        ]
    },
    {
        id: 2,
        title: "서버 사이드 렌더링과 Next.js",
        isCompleted: false,
        isLocked: false,
        tasks: [
            { id: 201, title: "Next.js 14 App Router 구조 파악", isCompleted: true, dueDate: "2024-02-01" },
            { id: 202, title: "Server Component vs Client Component", isCompleted: false, dueDate: "2024-02-05" },
            { id: 203, title: "API Route Handlers 구현하기", isCompleted: false, dueDate: "2024-02-10" },
        ]
    },
    {
        id: 3,
        title: "백엔드 구축 및 데이터베이스",
        isCompleted: false,
        isLocked: true,
        tasks: [
            { id: 301, title: "Supabase 인증 및 DB 설계", isCompleted: false, dueDate: "2024-02-20" },
            { id: 302, title: "Prisma/Drizzle ORM 활용", isCompleted: false, dueDate: "2024-02-25" },
        ]
    },
    {
        id: 4,
        title: "배포 및 최적화",
        isCompleted: false,
        isLocked: true,
        tasks: [
            { id: 401, title: "Vercel 배포 및 도메인 연결", isCompleted: false, dueDate: "2024-03-05" },
            { id: 402, title: "웹 성능 최적화 (Lighthouse)", isCompleted: false, dueDate: "2024-03-10" },
        ]
    }
];

export default function GoalDetailPage({ params }: { params: { id: string } }) {
    const [milestones, setMilestones] = useState(INITIAL_MILESTONES);

    const handleTaskToggle = (taskId: number) => {
        setMilestones(prev => prev.map(m => ({
            ...m,
            tasks: m.tasks.map(t =>
                t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t
            )
        })));
    };

    return (
        <main className="min-h-screen bg-zinc-950 text-white p-6 md:p-12 lg:p-24 pb-32">
            <div className="max-w-4xl mx-auto space-y-12">
                <GoalHeader {...MOCK_GOAL} />

                <div className="space-y-6">
                    <h2 className="text-2xl font-bold px-4 md:px-0">나의 로드맵</h2>
                    <RoadmapView
                        items={milestones}
                        onTaskToggle={handleTaskToggle}
                    />
                </div>
            </div>
        </main>
    );
}
