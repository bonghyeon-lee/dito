"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/entities/user";
import { Button, Card } from "@/shared/ui";
import { motion } from "framer-motion";
import { Sparkles, Target, Zap, Shield, ChevronRight } from "lucide-react";
import { completeOnboarding } from "@/features/onboarding/api/completeOnboarding";

export default function OnboardingResultPage() {
    const router = useRouter();
    const { id: userId, setUser, persona } = useUserStore();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleFinish = async () => {
        if (!userId) return;

        setIsSubmitting(true);
        // Pass the persona to save it in DB
        const result = await completeOnboarding(userId, persona);

        if (result.success) {
            const now = new Date();
            setUser({ lastOnboardedAt: now });
            window.location.href = "/";
        } else {
            alert("Something went wrong. Please try again.");
            setIsSubmitting(false);
        }
    };

    if (!persona) {
        return (
            <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6">
                <div className="animate-pulse text-zinc-500">페르소나 데이터를 불러오는 중...</div>
                <button onClick={() => router.push('/onboarding/interview')} className="mt-4 text-violet-500 hover:underline">
                    인터뷰 다시 하기
                </button>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6 pb-24 overflow-hidden relative">
            {/* Background Decorative Elements */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 blur-[120px] rounded-full -z-10 animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/10 blur-[120px] rounded-full -z-10 animate-pulse [animation-delay:2s]" />

            <div className="max-w-4xl w-full flex flex-col items-center gap-12">
                <div className="text-center space-y-4">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, type: "spring" }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium mb-4"
                    >
                        <Sparkles className="h-4 w-4" />
                        분석 완료
                    </motion.div>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight">당신의 진짜 페르소나</h1>
                    <p className="text-zinc-400 max-w-lg mx-auto">
                        심층 인터뷰 결과를 바탕으로 당신만의 고유한 심리 프로필을 도출했습니다.
                        Dito와 함께 목표를 정복해나갈 당신의 모습입니다.
                    </p>
                </div>

                {/* Persona Card */}
                <motion.div
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="w-full max-w-lg"
                >
                    <Card className="relative overflow-hidden border-white/10 p-0 bg-zinc-900/40 backdrop-blur-2xl group">
                        {/* Gradient Header */}
                        <div className="h-32 bg-gradient-to-br from-violet-600 to-indigo-700 p-8 flex items-end">
                            <h2 className="text-3xl font-black italic tracking-tighter text-white">{persona.title}</h2>
                        </div>

                        <div className="p-8 space-y-8">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">핵심 동기</p>
                                    <p className="text-zinc-200 font-medium">{persona.core_motivation}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">성장 방식</p>
                                    <p className="text-zinc-200 font-medium">{persona.growth_style}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest">동적 특성</h3>
                                <div className="grid gap-3">
                                    {persona.traits.map((trait: any, i: number) => {
                                        const Icon = trait.icon === "Zap" ? Zap : trait.icon === "Target" ? Target : Shield;
                                        return (
                                            <div key={i} className="flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/5">
                                                <Icon className="h-4 w-4 text-violet-400" />
                                                <span className="text-sm text-zinc-300 flex-1">{trait.label}</span>
                                                <span className="text-sm font-mono text-zinc-500">{trait.level}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="p-4 rounded-xl bg-violet-500/5 border border-violet-500/10 italic text-sm text-zinc-400 leading-relaxed">
                                "{persona.description}"
                            </div>
                        </div>

                        {/* Card Glow */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                >
                    <Button
                        size="lg"
                        onClick={handleFinish}
                        disabled={isSubmitting}
                        className="h-14 px-12 text-lg font-bold rounded-full group bg-white text-black hover:bg-zinc-200"
                    >
                        {isSubmitting ? "동기화 중..." : "여정 시작하기"}
                        <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </motion.div>
            </div>
        </main>
    );
}
