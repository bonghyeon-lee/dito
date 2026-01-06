"use client";

import { Card } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { User, ShieldAlert, Heart, Zap } from "lucide-react";

export type CoachStyle = "SPARTAN" | "SUPPORTIVE" | "STRATEGIC";

interface CoachCardProps {
    id: string;
    name: string;
    description: string;
    style: CoachStyle;
    isSelected?: boolean;
    onClick?: () => void;
}

const STYLE_CONFIG = {
    SPARTAN: {
        icon: ShieldAlert,
        color: "text-rose-400",
        bg: "bg-rose-500/10",
        border: "border-rose-500/20",
        glow: "group-hover:bg-rose-500/5",
    },
    SUPPORTIVE: {
        icon: Heart,
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/20",
        glow: "group-hover:bg-emerald-500/5",
    },
    STRATEGIC: {
        icon: Zap,
        color: "text-violet-400",
        bg: "bg-violet-500/10",
        border: "border-violet-500/20",
        glow: "group-hover:bg-violet-500/5",
    },
};

export function CoachCard({ name, description, style, isSelected, onClick }: CoachCardProps) {
    const config = STYLE_CONFIG[style];
    const Icon = config.icon;

    return (
        <button
            onClick={onClick}
            className={cn(
                "w-full text-left transition-all duration-300 group",
                isSelected ? "scale-[1.02]" : "hover:scale-[1.01]"
            )}
        >
            <Card className={cn(
                "h-full p-6 border-white/5 bg-zinc-900/40 backdrop-blur-xl relative overflow-hidden",
                isSelected && "border-white/20 bg-zinc-800/50 shadow-[0_0_30px_rgba(255,255,255,0.05)]"
            )}>
                <div className="flex items-start gap-4">
                    <div className={cn(
                        "h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 border",
                        config.bg,
                        config.border
                    )}>
                        <Icon className={cn("h-6 w-6", config.color)} />
                    </div>

                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <h3 className="font-bold text-lg text-white">{name}</h3>
                            {isSelected && (
                                <div className="h-2 w-2 rounded-full bg-white animate-pulse" />
                            )}
                        </div>
                        <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
                    </div>
                </div>

                {/* Hover/Selection Effects */}
                <div className={cn(
                    "absolute inset-0 transition-opacity pointer-events-none opacity-0 group-hover:opacity-100",
                    config.glow
                )} />
            </Card>
        </button>
    );
}
