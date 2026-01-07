import { Persona } from "@/shared/model/types";
import { Card } from "@/shared/ui";
import { Zap, Target, Shield, Check } from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface PersonaCardProps {
    persona: Persona;
    isActive?: boolean;
    onSelect?: () => void;
    compact?: boolean;
}

export function PersonaCard({ persona, isActive, onSelect, compact = false }: PersonaCardProps) {
    if (!persona) return null;

    return (
        <div
            onClick={onSelect}
            className={cn("relative", onSelect && "cursor-pointer")}
        >
            <Card
                className={cn(
                    "relative overflow-hidden group transition-all duration-300",
                    onSelect ? "hover:ring-2 hover:ring-violet-500/50" : "",
                    isActive ? "ring-2 ring-violet-500 bg-violet-500/5" : "bg-zinc-900/40 border-white/10",
                    compact ? "p-4" : "p-0 backdrop-blur-2xl"
                )}
            >
                {/* Active Indicator */}
                {isActive && (
                    <div className="absolute top-3 right-3 z-10 bg-violet-500 text-white rounded-full p-1 shadow-lg shadow-violet-500/20">
                        <Check className="w-3 h-3" />
                    </div>
                )}

                {/* Header */}
                <div className={cn(
                    "bg-gradient-to-br from-violet-600 to-indigo-700 flex items-end",
                    compact ? "h-20 p-4 rounded-lg mb-4" : "h-32 p-8"
                )}>
                    <h2 className={cn("font-black italic tracking-tighter text-white", compact ? "text-xl" : "text-3xl")}>
                        {persona.name || persona.title}
                    </h2>
                </div>

                <div className={cn("space-y-6", compact ? "p-0" : "p-8")}>
                    {!compact && (
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">핵심 동기</p>
                                <p className="text-zinc-200 font-medium">{persona.traits?.core_motivation || persona.core_motivation}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">성장 방식</p>
                                <p className="text-zinc-200 font-medium">{persona.traits?.growth_style || persona.growth_style}</p>
                            </div>
                        </div>
                    )}

                    {!compact && (
                        <div className="space-y-4">
                            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest">동적 특성</h3>
                            <div className="grid gap-3">
                                {(Array.isArray(persona.traits) ? persona.traits : persona.traits?.traits || []).map((trait: any, i: number) => {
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
                    )}

                    <div className={cn(
                        "rounded-xl bg-violet-500/5 border border-violet-500/10 italic text-zinc-400 leading-relaxed",
                        compact ? "text-xs p-3 line-clamp-3" : "text-sm p-4"
                    )}>
                        &quot;{persona.summary || persona.description}&quot;
                    </div>
                </div>
            </Card>
        </div>
    );
}
