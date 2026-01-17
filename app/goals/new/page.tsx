"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDeepSearchStore } from "@/features/goals/model/deepSearchStore";
import { useUserStore } from "@/entities/user";
import { Button, Card } from "@/shared/ui";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Calendar, Zap, ArrowRight, ArrowLeft, Check, User, Target, ChevronRight, Plus, Trash2 } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { cn } from "@/shared/lib/utils";
import { createGoal } from "@/features/goals/api/createGoal";
import { PersonaSelector } from "@/features/goals/ui/PersonaSelector";

// Mock Coach Presets (Move to DB later)
const COACH_PRESETS = [
    { id: "sparring", name: "스파르타 교관", desc: "강력한 규율과 팩트 폭격", color: "from-red-500 to-orange-600" },
    { id: "tender", name: "감성 멘토", desc: "따뜻한 위로와 긍정 에너지", color: "from-pink-500 to-rose-400" },
    { id: "logic", name: "데이터 분석가", desc: "냉철한 분석과 효율 극대화", color: "from-blue-500 to-cyan-400" },
];

export default function GoalCreationPage() {
    const router = useRouter();
    const {
        goalTitle, goalDescription, selectedCoach,
        setGoalInput, setCoach,
        isGenerating, setGenerating,
        generatedPlan, setPlan, reset
    } = useDeepSearchStore();
    const { activePersona: defaultPersona, id: userId, setActivePersonaId } = useUserStore();
    const [selectedPersonaId, setSelectedPersonaId] = useState<number | null>(defaultPersona?.id || null);
    const [selectedPersona, setSelectedPersona] = useState<any>(defaultPersona);
    const [isSaving, setIsSaving] = useState(false);

    const [step, setStep] = useState(1);

    const handleGenerate = async () => {
        if (!goalTitle || !selectedCoach) return;

        setGenerating(true);
        setGenerating(true);
        setStep(4); // Loading View

        try {
            const response = await fetch("/api/goals/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    goal_title: goalTitle,
                    goal_description: goalDescription,
                    user_persona: selectedPersona,
                    coach_style: selectedCoach,
                }),
            });

            if (!response.ok) throw new Error("Generation failed");

            const rawPlan = await response.json();

            // Add UUIDs for UI handling
            const planWithIds = {
                ...rawPlan,
                milestones: rawPlan.milestones.map((m: any) => ({
                    ...m,
                    id: uuidv4(),
                    tasks: m.tasks?.map((t: any) => ({ ...t, id: uuidv4() })) || []
                })),
                routines: rawPlan.routines.map((r: any) => ({ ...r, id: uuidv4() })),
            };

            setPlan(planWithIds);
            setStep(5); // Review View
        } catch (error) {
            console.error(error);
            alert("Failed to generate plan. Please try again.");
            setStep(3); // Go back to coach selection
        } finally {
            setGenerating(false);
        }
    };



    // ... handleConfirm
    const handleConfirm = async () => {
        if (!userId || !generatedPlan || !selectedCoach) return;

        setIsSaving(true);
        try {
            const result = await createGoal(
                userId,
                {
                    title: goalTitle,
                    description: goalDescription,
                    coachId: selectedCoach
                },
                selectedPersona,
                {
                    milestones: generatedPlan.milestones,
                    routines: generatedPlan.routines
                }
            );

            if (result.success) {
                reset(); // Reset store
                router.push("/");
            } else {
                throw new Error(result.error);
            }
        } catch (error) {
            console.error(error);
            alert("Failed to save goal. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <main className="min-h-screen bg-zinc-950 text-white p-6 md:p-12 lg:p-24 relative overflow-hidden">
            <div className="max-w-4xl mx-auto space-y-12 relative z-10">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-4">
                        <button
                            onClick={() => step > 1 && setStep(step - 1)}
                            className={`flex items-center gap-2 text-zinc-500 hover:text-white transition-colors group ${step === 1 ? 'invisible' : ''}`}
                        >
                            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                            뒤로
                        </button>
                        <h1 className="text-4xl font-black tracking-tighter italic">
                            {step === 5 ? "작전 계획 수립" : "미션 정의하기"}
                        </h1>
                    </div>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((s) => (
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

                <AnimatePresence mode="wait">
                    {/* Step 1: Goal Input */}
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="space-y-2">
                                <label className="text-zinc-500 text-xs font-bold uppercase tracking-widest">목표 제목</label>
                                <input
                                    type="text"
                                    placeholder="예: 3개월 안에 바디프로필 찍기"
                                    className="w-full bg-transparent border-b-2 border-zinc-800 focus:border-white outline-none py-4 text-2xl font-medium transition-colors placeholder:text-zinc-800"
                                    value={goalTitle}
                                    onChange={(e) => setGoalInput(e.target.value, goalDescription)}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-zinc-500 text-xs font-bold uppercase tracking-widest">동기 / 맥락 (선택사항)</label>
                                <textarea
                                    placeholder="현재 상황이나 특별한 제약사항이 있다면 알려주세요."
                                    className="w-full bg-zinc-900/50 border border-white/5 rounded-2xl p-6 h-40 outline-none focus:border-white/20 transition-colors resize-none"
                                    value={goalDescription}
                                    onChange={(e) => setGoalInput(goalTitle, e.target.value)}
                                />
                            </div>
                            <Button
                                size="lg"
                                className="h-14 px-8 rounded-2xl font-bold bg-white text-black hover:bg-zinc-200"
                                disabled={!goalTitle.trim()}
                                onClick={() => setStep(2)}
                            >
                                다음: 페르소나 선택 <ChevronRight className="ml-2 h-5 w-5" />
                            </Button>
                        </motion.div>
                    )}

                    {/* Step 2: Persona Selection */}
                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="space-y-4">
                                <h2 className="text-2xl font-bold">이 미션의 수행자는 누구인가요?</h2>
                                <p className="text-zinc-400">자신의 역할에 맞는 페르소나를 선택하거나 새로 정의하세요.</p>
                            </div>

                            <PersonaSelector
                                selectedPersonaId={selectedPersonaId}
                                selectedPersona={selectedPersona}
                                onSelect={(id, persona) => {
                                    setSelectedPersonaId(id);
                                    setSelectedPersona(persona);
                                }}
                            />

                            <div className="flex justify-end pt-8">
                                <Button
                                    size="lg"
                                    className="h-14 px-8 rounded-2xl font-bold bg-white text-black hover:bg-zinc-200"
                                    disabled={selectedPersonaId === null}
                                    onClick={() => setStep(3)}
                                >
                                    다음: 코치 선택 <ChevronRight className="ml-2 h-5 w-5" />
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {/* Step 3: Coach Selection */}
                    {step === 3 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="grid gap-4 md:grid-cols-3">
                                {COACH_PRESETS.map((coach) => (
                                    <button
                                        key={coach.id}
                                        onClick={() => setCoach(coach.id)}
                                        className={cn(
                                            "relative p-6 rounded-2xl border text-left transition-all h-60 flex flex-col justify-end group overflow-hidden",
                                            selectedCoach === coach.id
                                                ? "bg-zinc-100 border-white text-black"
                                                : "bg-zinc-900/50 border-white/10 hover:border-white/30 text-white"
                                        )}
                                    >
                                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${coach.color} opacity-20 filter blur-2xl -mr-10 -mt-10 transition-opacity group-hover:opacity-40`} />
                                        <h3 className="text-xl font-bold mb-2 relative z-10">{coach.name}</h3>
                                        <p className={cn("text-xs font-medium leading-relaxed relative z-10", selectedCoach === coach.id ? "text-zinc-600" : "text-zinc-400")}>{coach.desc}</p>
                                    </button>
                                ))}
                            </div>
                            <Button
                                size="lg"
                                className="h-14 px-8 rounded-2xl font-bold bg-violet-600 hover:bg-violet-700 text-white w-full md:w-auto"
                                disabled={!selectedCoach}
                                onClick={handleGenerate}
                            >
                                <Sparkles className="mr-2 h-5 w-5" /> Deep Search 실행
                            </Button>
                        </motion.div>
                    )}

                    {/* Step 4: Loading */}
                    {step === 4 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center py-20 text-center space-y-8"
                        >
                            <div className="relative w-32 h-32">
                                <div className="absolute inset-0 rounded-full border-4 border-violet-500/30"></div>
                                <div className="absolute inset-0 rounded-full border-4 border-t-violet-500 animate-spin"></div>
                                <Sparkles className="absolute inset-0 m-auto text-violet-400 h-10 w-10 animate-pulse" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold mb-2">최적의 경로를 설계 중입니다...</h2>
                                <p className="text-zinc-500">
                                    당신의 페르소나와 목표를 분석하여<br />
                                    실현 가능한 로드맵을 생성하고 있어요.
                                </p>
                            </div>
                        </motion.div>
                    )}

                    {/* Step 5: Plan Review */}
                    {step === 5 && generatedPlan && (
                        <motion.div
                            key="step4"
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                            className="space-y-8"
                        >
                            {/* Coach Comment Bubble */}
                            <div className="bg-gradient-to-r from-violet-600/20 to-indigo-600/20 border border-violet-500/30 p-6 rounded-2xl flex gap-4 items-start">
                                <div className="h-10 w-10 rounded-full bg-violet-500 flex items-center justify-center text-xl shrink-0">
                                    🤖
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs font-bold text-violet-400 uppercase tracking-widest">Coach's Message</p>
                                    <p className="text-zinc-200 leading-relaxed">"{generatedPlan.coach_comment}"</p>
                                </div>
                            </div>

                            <div className="grid gap-8">
                                <section>
                                    <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <Target className="h-4 w-4" /> Vision
                                    </h3>
                                    <input
                                        type="text"
                                        value={generatedPlan.vision}
                                        onChange={(e) => setPlan({ ...generatedPlan, vision: e.target.value })}
                                        className="text-2xl font-black italic tracking-tighter text-white bg-transparent border-b border-transparent focus:border-white/20 outline-none w-full transition-colors"
                                    />
                                </section>

                                <div className="h-px bg-white/10" />

                                <section>
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                                            <Calendar className="h-4 w-4" /> Milestones
                                        </h3>
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            className="h-8 text-xs text-violet-400 hover:text-violet-300 pointer-events-auto"
                                            onClick={() => {
                                                setPlan({
                                                    ...generatedPlan,
                                                    milestones: [
                                                        ...generatedPlan.milestones,
                                                        { id: uuidv4(), title: "새로운 마일스톤", deadline: "설정 필요", tasks: [] }
                                                    ]
                                                });
                                            }}
                                        >
                                            <Plus className="h-3 w-3 mr-1" /> 추가
                                        </Button>
                                    </div>
                                    <div className="space-y-3">
                                        {generatedPlan.milestones.map((m, i) => (
                                            <div key={m.id} className="bg-zinc-900 border border-white/5 p-4 rounded-xl group/item space-y-4">
                                                <div className="flex gap-4 items-start">
                                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-zinc-800 text-zinc-400 flex items-center justify-center text-sm font-bold mt-1">
                                                        {i + 1}
                                                    </div>
                                                    <div className="flex-1 space-y-3">
                                                        <div className="space-y-1">
                                                            <input
                                                                type="text"
                                                                value={m.title}
                                                                onChange={(e) => {
                                                                    const newMilestones = [...generatedPlan.milestones];
                                                                    newMilestones[i] = { ...m, title: e.target.value };
                                                                    setPlan({ ...generatedPlan, milestones: newMilestones });
                                                                }}
                                                                className="font-bold text-zinc-200 bg-transparent outline-none w-full border-b border-transparent focus:border-zinc-700 transition-colors placeholder:text-zinc-600"
                                                                placeholder="마일스톤 제목"
                                                            />
                                                            <input
                                                                type="text"
                                                                value={m.deadline}
                                                                onChange={(e) => {
                                                                    const newMilestones = [...generatedPlan.milestones];
                                                                    newMilestones[i] = { ...m, deadline: e.target.value };
                                                                    setPlan({ ...generatedPlan, milestones: newMilestones });
                                                                }}
                                                                className="text-xs text-zinc-500 bg-transparent outline-none w-full border-b border-transparent focus:border-zinc-700 transition-colors"
                                                                placeholder="기한 (예: 2주차)"
                                                            />
                                                        </div>

                                                        {/* Sub-tasks */}
                                                        <div className="space-y-2 pl-4 border-l border-zinc-800">
                                                            {m.tasks?.map((task, tIndex) => (
                                                                <div key={task.id} className="flex items-center gap-2 group/subitem">
                                                                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                                                                    <input
                                                                        type="text"
                                                                        value={task.title}
                                                                        onChange={(e) => {
                                                                            const newMilestones = [...generatedPlan.milestones];
                                                                            const newTasks = [...m.tasks];
                                                                            newTasks[tIndex] = { ...task, title: e.target.value };
                                                                            newMilestones[i] = { ...m, tasks: newTasks };
                                                                            setPlan({ ...generatedPlan, milestones: newMilestones });
                                                                        }}
                                                                        className="flex-1 text-sm text-zinc-400 bg-transparent outline-none border-b border-transparent focus:border-zinc-700 transition-colors"
                                                                        placeholder="세부 할 일"
                                                                    />
                                                                    <button
                                                                        onClick={() => {
                                                                            const newMilestones = [...generatedPlan.milestones];
                                                                            const newTasks = m.tasks.filter((_, idx) => idx !== tIndex);
                                                                            newMilestones[i] = { ...m, tasks: newTasks };
                                                                            setPlan({ ...generatedPlan, milestones: newMilestones });
                                                                        }}
                                                                        className="opacity-0 group-hover/subitem:opacity-100 text-zinc-600 hover:text-red-400 p-1"
                                                                    >
                                                                        <Trash2 className="h-3 w-3" />
                                                                    </button>
                                                                </div>
                                                            ))}
                                                            <button
                                                                onClick={() => {
                                                                    const newMilestones = [...generatedPlan.milestones];
                                                                    const newTasks = [...(m.tasks || []), { id: uuidv4(), title: "" }];
                                                                    newMilestones[i] = { ...m, tasks: newTasks };
                                                                    setPlan({ ...generatedPlan, milestones: newMilestones });
                                                                }}
                                                                className="flex items-center gap-1 text-xs text-zinc-600 hover:text-violet-400 mt-2 px-2 py-1 rounded hover:bg-white/5 transition-colors"
                                                            >
                                                                <Plus className="h-3 w-3" /> 세부 할 일 추가
                                                            </button>
                                                        </div>
                                                    </div>

                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="opacity-0 group-hover/item:opacity-100 text-zinc-600 hover:text-red-400 transition-opacity"
                                                        onClick={() => {
                                                            const newMilestones = generatedPlan.milestones.filter((_, idx) => idx !== i);
                                                            setPlan({ ...generatedPlan, milestones: newMilestones });
                                                        }}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <section>
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                                            <Zap className="h-4 w-4" /> Routines
                                        </h3>
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            className="h-8 text-xs text-emerald-400 hover:text-emerald-300"
                                            onClick={() => {
                                                setPlan({
                                                    ...generatedPlan,
                                                    routines: [
                                                        ...generatedPlan.routines,
                                                        { id: uuidv4(), title: "새로운 루틴", frequency: "매일" }
                                                    ]
                                                });
                                            }}
                                        >
                                            <Plus className="h-3 w-3 mr-1" /> 추가
                                        </Button>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {generatedPlan.routines.map((r, i) => (
                                            <div key={r.id} className="flex gap-4 items-center bg-zinc-900/50 border border-white/5 p-4 rounded-xl group/item">
                                                <div className="w-1.5 h-8 bg-emerald-500 rounded-full" />
                                                <div className="flex-1 space-y-1">
                                                    <input
                                                        type="text"
                                                        value={r.title}
                                                        onChange={(e) => {
                                                            const newRoutines = [...generatedPlan.routines];
                                                            newRoutines[i] = { ...r, title: e.target.value };
                                                            setPlan({ ...generatedPlan, routines: newRoutines });
                                                        }}
                                                        className="font-medium text-zinc-200 bg-transparent outline-none w-full border-b border-transparent focus:border-zinc-700 transition-colors placeholder:text-zinc-600"
                                                        placeholder="루틴 제목"
                                                    />
                                                    <input
                                                        type="text"
                                                        value={r.frequency}
                                                        onChange={(e) => {
                                                            const newRoutines = [...generatedPlan.routines];
                                                            newRoutines[i] = { ...r, frequency: e.target.value };
                                                            setPlan({ ...generatedPlan, routines: newRoutines });
                                                        }}
                                                        className="text-xs text-emerald-400/80 bg-transparent outline-none w-full border-b border-transparent focus:border-zinc-700 transition-colors"
                                                        placeholder="빈도"
                                                    />
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="opacity-0 group-hover/item:opacity-100 text-zinc-600 hover:text-red-400 transition-opacity p-0 h-8 w-8"
                                                    onClick={() => {
                                                        const newRoutines = generatedPlan.routines.filter((_, idx) => idx !== i);
                                                        setPlan({ ...generatedPlan, routines: newRoutines });
                                                    }}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </div>

                            <div className="pt-8 flex gap-4">
                                <Button
                                    variant="ghost"
                                    size="lg"
                                    className="flex-1 h-16 rounded-xl border-white/10 hover:bg-white/5 text-zinc-400 border"
                                    onClick={() => setStep(1)}
                                >
                                    다시 만들기
                                </Button>
                                <Button
                                    size="lg"
                                    className="flex-[2] h-16 rounded-xl font-bold text-lg bg-white text-black hover:bg-zinc-200"
                                    onClick={handleConfirm}
                                    disabled={isSaving}
                                >
                                    {isSaving ? "저장 중..." : "이대로 시작하기"}
                                    {!isSaving && <ArrowRight className="ml-2 h-5 w-5" />}
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </main>
    );
}
