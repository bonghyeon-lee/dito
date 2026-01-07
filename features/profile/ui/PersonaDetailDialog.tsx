"use client";

import { Dialog, DialogContent, Button } from "@/shared/ui";
import { Persona } from "@/shared/model/types";
import { PersonaCard } from "@/features/onboarding/ui/PersonaCard";
import { Trash2, Check, ArrowRight } from "lucide-react";
import { useState } from "react";
import { deletePersona } from "@/features/profile/api/deletePersona";
import { useUserStore } from "@/entities/user";


interface PersonaDetailDialogProps {
    persona: Persona | null;
    isOpen: boolean;
    onClose: () => void;
    onSwitch: (id: number) => void;
    isActive: boolean;
}

export function PersonaDetailDialog({ persona, isOpen, onClose, onSwitch, isActive }: PersonaDetailDialogProps) {
    const { id: userId, setPersonas, personas } = useUserStore();
    const [isDeleting, setIsDeleting] = useState(false);

    if (!persona) return null;

    const handleDelete = async () => {
        if (!userId) return;
        if (!confirm("정말 이 페르소나를 삭제하시겠습니까? 복구할 수 없습니다.")) return;

        setIsDeleting(true);
        try {
            const result = await deletePersona(userId, persona.id);
            if (result.success) {
                // Update local store
                setPersonas(personas.filter(p => p.id !== persona.id));
                onClose();
            } else {
                alert(result.error || "삭제에 실패했습니다.");
            }
        } catch (error) {
            console.error(error);
            alert("오류가 발생했습니다.");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl bg-zinc-950 border-zinc-800 p-0 overflow-hidden rounded-3xl">
                <div className="relative">
                    <PersonaCard persona={persona} /> {/* Full view, not compact */}

                    {/* Actions Overlay or Footer */}
                    <div className="p-6 bg-zinc-900 border-t border-white/5 flex gap-4 md:flex-row flex-col justify-end">
                        <Button
                            variant="ghost"
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                            onClick={handleDelete}
                            disabled={isDeleting || isActive} // Prevent deleting active persona for safety
                        >
                            <Trash2 className="w-4 h-4 mr-2" />
                            {isActive ? "사용 중인 페르소나" : "삭제하기"}
                        </Button>

                        {!isActive && (
                            <Button
                                className="bg-white text-black hover:bg-zinc-200"
                                onClick={() => {
                                    onSwitch(persona.id);
                                    onClose();
                                }}
                            >
                                이 페르소나로 전환 <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        )}

                        {isActive && (
                            <Button disabled className="bg-violet-500/20 text-violet-300 border mb-0 border-violet-500/50">
                                <Check className="mr-2 w-4 h-4" /> 현재 사용 중
                            </Button>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
