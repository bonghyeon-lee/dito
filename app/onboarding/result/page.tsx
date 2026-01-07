"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/entities/user";
import { Button, Card } from "@/shared/ui";
import { motion } from "framer-motion";
import { Sparkles, Target, Zap, Shield, ChevronRight } from "lucide-react";
import { PersonaCard } from "@/features/onboarding/ui/PersonaCard";

import { completeOnboarding } from "@/features/onboarding/api/completeOnboarding";

export default function OnboardingResultPage() {
    const router = useRouter();
    const { id: userId, setUser, draftPersona: persona } = useUserStore();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleFinish = async () => {
        if (!userId) return;

        setIsSubmitting(true);
        // Pass the persona to save it in DB
        const result = await completeOnboarding(userId, persona);

        if (result.success) {
            // No need to set activePersonaId here manually if we reload from server, 
            // but we can update client store optimistically if we want.
            // For now, let's rely on redirection or re-fetch.
            // window.location.href = "/"; 
            router.push("/");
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
                    <PersonaCard persona={persona} />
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
