import { ReactNode } from "react";
import { cn } from "../lib/utils";

interface CardProps {
    children: ReactNode;
    className?: string;
    hoverable?: boolean;
}

export function Card({ children, className, hoverable = true }: CardProps) {
    return (
        <div
            className={cn(
                "relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 p-6 backdrop-blur-md transition-all duration-300",
                hoverable && "hover:scale-[1.02] hover:border-white/20 hover:bg-zinc-800/60 hover:shadow-2xl hover:shadow-violet-500/10",
                className
            )}
        >
            <div className="relative z-10">{children}</div>
            {/* Subtle glow effect */}
            <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-violet-500/5 blur-[80px]" />
        </div>
    );
}
