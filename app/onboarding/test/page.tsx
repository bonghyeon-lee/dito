"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ONBOARDING_QUESTIONS } from "@/features/onboarding/model/questions";
import { Button, Card } from "@/shared/ui";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ArrowLeft } from "lucide-react";

export default function OnboardingTestPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [isFinishing, setIsFinishing] = useState(false);

    const question = ONBOARDING_QUESTIONS[currentStep];
    const progress = ((currentStep + 1) / ONBOARDING_QUESTIONS.length) * 100;

    const handleAnswer = (questionId: string, value: string) => {
        setAnswers((prev) => ({ ...prev, [questionId]: value }));

        if (currentStep < ONBOARDING_QUESTIONS.length - 1) {
            setCurrentStep((prev) => prev + 1);
        } else {
            // Last question answered
            setIsFinishing(true);
            // In a real app, we'd save this to a store or DB
            setTimeout(() => {
                router.push("/onboarding/interview");
            }, 1000);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep((prev) => prev - 1);
        } else {
            router.push("/onboarding");
        }
    };

    return (
        <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6 pb-24">
            <div className="max-w-xl w-full space-y-8">
                {/* Header & Progress */}
                <div className="space-y-4">
                    <button
                        onClick={handleBack}
                        className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors group"
                    >
                        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                        뒤로
                    </button>

                    <div className="flex justify-between items-end">
                        <div>
                            <h2 className="text-zinc-500 text-sm font-medium uppercase tracking-wider">단계 {currentStep + 1} / {ONBOARDING_QUESTIONS.length}</h2>
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">페르소나 분석</h1>
                        </div>
                        <span className="text-violet-500 font-bold">{Math.round(progress)}%</span>
                    </div>

                    <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                        <motion.div
                            className="h-full bg-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.5)]"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                        />
                    </div>
                </div>

                {/* Question Area */}
                <div className="relative min-h-[400px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -20, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-6"
                        >
                            <h3 className="text-2xl font-medium leading-tight">
                                {question.text}
                            </h3>

                            <div className="grid gap-3">
                                {question.options.map((option) => (
                                    <button
                                        key={option.value}
                                        onClick={() => handleAnswer(question.id, option.value)}
                                        className="group relative flex items-center justify-between p-5 rounded-2xl bg-zinc-900/50 border border-white/5 hover:border-violet-500/50 hover:bg-zinc-900 transition-all text-left"
                                    >
                                        <div className="flex-1">
                                            <p className="text-zinc-300 group-hover:text-white transition-colors">{option.text}</p>
                                        </div>
                                        <ChevronRight className="h-5 w-5 text-zinc-700 group-hover:text-violet-500 group-hover:translate-x-1 transition-all" />

                                        {/* Hover Glow */}
                                        <div className="absolute inset-0 rounded-2xl bg-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {isFinishing && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950/80 backdrop-blur-sm z-10 rounded-2xl">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-500 mb-4"></div>
                            <p className="text-zinc-400">초기 성향을 분석 중입니다...</p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
