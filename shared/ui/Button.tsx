import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "secondary" | "ghost" | "danger";
    size?: "sm" | "md" | "lg";
}

export function Button({
    children,
    className,
    variant = "primary",
    size = "md",
    ...props
}: ButtonProps) {
    const variants = {
        primary: "bg-violet-600 text-white hover:bg-violet-500 shadow-lg shadow-violet-500/20 active:scale-95",
        secondary: "bg-zinc-800 text-zinc-100 hover:bg-zinc-700 active:scale-95",
        ghost: "bg-transparent text-zinc-400 hover:bg-white/5 hover:text-white active:scale-95",
        danger: "bg-rose-600 text-white hover:bg-rose-500 shadow-lg shadow-rose-500/20 active:scale-95",
    };

    const sizes = {
        sm: "px-3 py-1.5 text-xs font-medium rounded-lg",
        md: "px-5 py-2.5 text-sm font-semibold rounded-xl",
        lg: "px-8 py-4 text-base font-bold rounded-2xl",
    };

    return (
        <button
            className={cn(
                "inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}
