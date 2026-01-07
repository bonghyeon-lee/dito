"use client";

import { useUserStore } from "@/entities/user";
import { PersonaCard } from "@/features/onboarding/ui/PersonaCard";
import { switchPersona } from "@/features/profile/api/switchPersona";
import { Button } from "@/shared/ui";
import { Plus, List as ListIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition, useState } from "react";
import { PersonaDetailDialog } from "@/features/profile/ui/PersonaDetailDialog";
import { Persona } from "@/shared/model/types";

export function PersonaList() {
    const { id: userId, personas, activePersonaId, setActivePersonaId } = useUserStore();
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [selectedPersona, setSelectedPersona] = useState<Persona | null>(null);

    const handleSwitch = (personaId: number) => {
        if (!userId) return;
        startTransition(async () => {
            const result = await switchPersona(userId, personaId);
            if (result.success) {
                setActivePersonaId(personaId);
            }
        });
    };

    if (!personas || personas.length === 0) {
        return (
            <div className="text-center py-10">
                <p className="text-zinc-500 mb-4">아직 분석된 페르소나가 없습니다.</p>
                <Button onClick={() => router.push("/onboarding/test?mode=new")}>
                    <Plus className="mr-2 h-4 w-4" /> 첫 페르소나 만들기
                </Button>
            </div>
        );
    }

    return (
        <>
            <div className="w-full space-y-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <ListIcon className="h-5 w-5 text-violet-400" />
                        내 페르소나 목록
                    </h3>
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => router.push("/onboarding/test?mode=new")}
                        className="border-white/10 hover:bg-white/5"
                    >
                        <Plus className="mr-2 h-4 w-4" /> 새 페르소나 추가
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {personas.map((persona) => (
                        <div key={persona.id} className="relative">
                            <PersonaCard
                                persona={persona}
                                compact
                                isActive={persona.id === activePersonaId}
                                onSelect={() => setSelectedPersona(persona)}
                            />
                            {isPending && persona.id !== activePersonaId && (
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20 rounded-xl backdrop-blur-sm">
                                    <span className="text-sm font-medium animate-pulse">Switching...</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <PersonaDetailDialog
                persona={selectedPersona}
                isOpen={!!selectedPersona}
                onClose={() => setSelectedPersona(null)}
                onSwitch={handleSwitch}
                isActive={selectedPersona?.id === activePersonaId}
            />
        </>
    );
}
