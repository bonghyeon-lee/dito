"use client";

import { useState } from "react";
import { useUserStore } from "@/entities/user";
import { PersonaCard } from "@/features/onboarding/ui/PersonaCard";
import { Button } from "@/shared/ui";
import { Plus, Sparkles, Loader2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { createPersona } from "@/features/profile/api/createPersona";

interface PersonaSelectorProps {
    selectedPersonaId: number | null;
    selectedPersona?: import("@/shared/model/types").Persona | null;
    onSelect: (personaId: number, persona: import("@/shared/model/types").Persona) => void;
}

export function PersonaSelector({ selectedPersonaId, selectedPersona, onSelect }: PersonaSelectorProps) {
    const { id: userId, personas, setPersonas } = useUserStore();
    const [mode, setMode] = useState<"select" | "create">("select");

    // Create Mode State
    const [name, setName] = useState("");
    const [keywords, setKeywords] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedPersona, setGeneratedPersona] = useState<import("@/shared/model/types").Persona | null>(null);

    const handleCreate = async () => {
        if (!name || !keywords) return;
        setIsGenerating(true);
        try {
            const response = await fetch("/api/personas/generate-simple", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, keywords }),
            });
            const data = await response.json();
            setGeneratedPersona({ ...data, name }); // Ensure name is included
        } catch (error) {
            console.error("Failed to generate persona:", error);
            alert("Failed to generate persona. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleConfirmCreation = async () => {
        if (!generatedPersona || !generatedPersona.name) return;

        // Skip saving to DB. Just pass it up.
        // We use -1 to indicate "Transient/Instant" ID
        const tempPersona = {
            ...generatedPersona,
            id: -1, // Virtual ID
            name: generatedPersona.name!,
            summary: generatedPersona.summary || generatedPersona.description || "",
        } as import("@/shared/model/types").Persona;

        onSelect(-1, tempPersona);
        setMode("select");
        setGeneratedPersona(null);
        setName("");
        setKeywords("");
    };

    return (
        <div className="space-y-6">
            <AnimatePresence mode="wait">
                {mode === "select" ? (
                    <motion.div
                        key="select"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {/* New Persona Button */}
                        <button
                            onClick={() => setMode("create")}
                            className="relative min-h-[200px] rounded-2xl border-2 border-dashed border-zinc-700 hover:border-violet-500/50 hover:bg-violet-500/5 flex flex-col items-center justify-center gap-4 group transition-all"
                        >
                            <div className="w-12 h-12 rounded-full bg-zinc-800 group-hover:bg-violet-500/20 flex items-center justify-center transition-colors">
                                <Plus className="w-6 h-6 text-zinc-400 group-hover:text-violet-400" />
                            </div>
                            <span className="font-bold text-zinc-400 group-hover:text-violet-300">새 페르소나 만들기</span>
                        </button>

                        {/* Transient Persona (if selected) */}
                        {selectedPersonaId === -1 && selectedPersona && (
                            <PersonaCard
                                persona={selectedPersona}
                                compact
                                isActive={true}
                                onSelect={() => onSelect(-1, selectedPersona)}
                            />
                        )}

                        {/* Existing Personas */}
                        {personas.map((persona) => (
                            <PersonaCard
                                key={persona.id}
                                persona={persona}
                                compact
                                isActive={selectedPersonaId === persona.id}
                                onSelect={() => onSelect(persona.id, persona)}
                            />
                        ))}
                    </motion.div>
                ) : (
                    <motion.div
                        key="create"
                        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                        className="max-w-xl mx-auto space-y-6 bg-zinc-900/50 p-8 rounded-3xl border border-white/5"
                    >
                        <div className="text-center space-y-2">
                            <h3 className="text-2xl font-black italic">새 페르소나 정의</h3>
                            <p className="text-zinc-500 text-sm">이 미션을 수행할 때 당신은 어떤 모습인가요?</p>
                        </div>

                        {!generatedPersona ? (
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase">페르소나 이름</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="예: 러너, 새벽형 인간, 독서가"
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-500/50 transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase">키워드 (성격, 태도)</label>
                                    <input
                                        type="text"
                                        value={keywords}
                                        onChange={(e) => setKeywords(e.target.value)}
                                        placeholder="예: 꾸준함, 숨이 차도 멈추지 않음, 아침 6시 기상"
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-500/50 transition-colors"
                                    />
                                </div>
                                <div className="flex gap-3 pt-4">
                                    <Button variant="ghost" className="flex-1" onClick={() => setMode("select")}>취소</Button>
                                    <Button
                                        className="flex-[2] bg-violet-600 hover:bg-violet-700"
                                        disabled={!name || !keywords || isGenerating}
                                        onClick={handleCreate}
                                    >
                                        {isGenerating ? <Loader2 className="animate-spin" /> : <><Sparkles className="mr-2 h-4 w-4" /> 생성하기</>}
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <PersonaCard persona={generatedPersona} compact />
                                <div className="flex gap-3 pt-4">
                                    <Button variant="ghost" className="flex-1" onClick={() => setGeneratedPersona(null)}>다시 설정</Button>
                                    <Button
                                        className="flex-[2] bg-white text-black hover:bg-zinc-200"
                                        onClick={handleConfirmCreation}
                                    >
                                        이 페르소나 사용하기 <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
