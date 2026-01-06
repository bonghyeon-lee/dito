"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card } from "@/shared/ui";
import { CoachCard, type CoachStyle } from "@/entities/coach";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Target, Calendar, Sparkles, ChevronRight, Check, User } from "lucide-react";

const COACH_PRESETS = [
    {
        id: "spartan-1",
        name: "커맨더 드라코",
        description: "변명은 통하지 않습니다. 강력한 규율과 책임감으로 당신을 한계 너머로 밀어붙입니다.",
        style: "SPARTAN" as CoachStyle,
    },
    {
        id: "supportive-1",
        name: "코치 루나",
        description: "멘탈 케어가 최우선입니다. 부드러운 격려와 함께 과정 속에서 즐거움을 찾도록 도와드립니다.",
        style: "SUPPORTIVE" as CoachStyle,
    },
    {
        id: "strategic-1",
        name: "설계자 오리온",
        description: "노력보다 시스템이 중요합니다. 최적화된 루틴과 견고한 프레임워크를 설계해드립니다.",
        style: "STRATEGIC" as CoachStyle,
    }
];

export default function NewGoalPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        coachId: "",
        duration: "30",
    });

    const handleNext = () => setStep((s) => s + 1);
    const handleBack = () => {
        if (step === 1) router.back();
        else setStep((s) => s - 1);
    };

    const isStep1Valid = formData.title.trim().length > 0;
    const isStep2Valid = formData.coachId !== "";

    return (
        <main className="min-h-screen bg-zinc-950 text-white p-6 md:p-12 lg:p-24">
            <div className="max-w-4xl mx-auto space-y-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-4">
                        <button
                            onClick={handleBack}
                            className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors group"
                        >
                            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                            뒤로
                        </button>
                        <h1 className="text-4xl font-black tracking-tighter italic">미션 정의하기</h1>
                    </div>

                    {/* Stepper */}
                    <div className="flex gap-2">
                        {[1, 2, 3].map((s) => (
                            <div
                                key={s}
                                className={cn(
                                    "h-1.5 w-12 rounded-full transition-all duration-500",
                                    step >= s ? "bg-white" : "bg-zinc-800"
                                )}
                            />
                        ))}
                    </div>
                </div>

                <div className="grid lg:grid-cols-[1fr,320px] gap-12 items-start">
                    <div className="space-y-12">
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: -20, opacity: 0 }}
                                    className="space-y-8"
                                >
                                    <div className="space-y-2">
                                        <label className="text-zinc-500 text-xs font-bold uppercase tracking-widest">목표 제목</label>
                                        <input
                                            type="text"
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            placeholder="예: 양자컴퓨팅 마스터하기, 마라톤 완주"
                                            className="w-full bg-transparent border-b-2 border-zinc-800 focus:border-white outline-none py-4 text-2xl font-medium transition-colors placeholder:text-zinc-800"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-zinc-500 text-xs font-bold uppercase tracking-widest">동기 / 맥락 (선택사항)</label>
                                        <textarea
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            placeholder="왜 지금 이 목표가 중요한가요?"
                                            className="w-full bg-zinc-900/50 border border-white/5 rounded-2xl p-6 h-40 outline-none focus:border-white/20 transition-colors resize-none"
                                        />
                                    </div>

                                    <Button
                                        size="lg"
                                        onClick={handleNext}
                                        disabled={!isStep1Valid}
                                        className="h-14 px-8 rounded-2xl font-bold bg-white text-black hover:bg-zinc-200"
                                    >
                                        코치 선택하기
                                        <ChevronRight className="ml-2 h-5 w-5" />
                                    </Button>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: -20, opacity: 0 }}
                                    className="space-y-8"
                                >
                                    <div className="grid gap-4">
                                        {COACH_PRESETS.map((coach) => (
                                            <CoachCard
                                                key={coach.id}
                                                {...coach}
                                                isSelected={formData.coachId === coach.id}
                                                onClick={() => setFormData({ ...formData, coachId: coach.id })}
                                            />
                                        ))}
                                    </div>

                                    <Button
                                        size="lg"
                                        onClick={handleNext}
                                        disabled={!isStep2Valid}
                                        className="h-14 px-8 rounded-2xl font-bold bg-white text-black hover:bg-zinc-200"
                                    >
                                        최종 점검
                                        <ChevronRight className="ml-2 h-5 w-5" />
                                    </Button>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    key="step3"
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: -20, opacity: 0 }}
                                    className="space-y-8 text-center py-12"
                                >
                                    <div className="h-24 w-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(255,255,255,0.2)]">
                                        <Check className="h-12 w-12 text-black" />
                                    </div>
                                    <h2 className="text-3xl font-bold">준비되셨나요?</h2>
                                    <p className="text-zinc-500 max-w-sm mx-auto">
                                        선택하신 목표와 코치를 바탕으로 AI가 최적화된 로드맵을 생성할 준비가 되었습니다.
                                    </p>

                                    <Button
                                        size="lg"
                                        className="h-16 px-12 rounded-full font-black text-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 border-none shadow-xl"
                                        onClick={() => router.push("/")}
                                    >
                                        로드맵 생성하기
                                        <Sparkles className="ml-3 h-6 w-6" />
                                    </Button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Sidebar / Summary */}
                    <div className="hidden lg:block space-y-6">
                        <div className="p-8 rounded-3xl border border-white/5 bg-zinc-900/20 backdrop-blur-md space-y-6">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-600">미션 요약</h3>

                            <div className="space-y-4">
                                <div className="flex gap-3">
                                    <Target className="h-4 w-4 text-zinc-500 shrink-0 mt-1" />
                                    <div className="space-y-1">
                                        <p className="text-[10px] text-zinc-700 font-bold uppercase">목표</p>
                                        <p className="text-sm font-medium text-zinc-300">{formData.title || "미입력"}</p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <User className="h-4 w-4 text-zinc-500 shrink-0 mt-1" />
                                    <div className="space-y-1">
                                        <p className="text-[10px] text-zinc-700 font-bold uppercase">전담 코치</p>
                                        <p className="text-sm font-medium text-zinc-300">
                                            {COACH_PRESETS.find(c => c.id === formData.coachId)?.name || "선택 안함"}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <Calendar className="h-4 w-4 text-zinc-500 shrink-0 mt-1" />
                                    <div className="space-y-1">
                                        <p className="text-[10px] text-zinc-700 font-bold uppercase">기간</p>
                                        <p className="text-sm font-medium text-zinc-300">{formData.duration}일</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

import { cn } from "@/shared/lib/utils";
