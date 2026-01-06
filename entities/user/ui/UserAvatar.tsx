import Image from "next/image";
import { cn } from "@/shared/lib/utils";

interface UserAvatarProps {
    src?: string | null;
    name?: string | null;
    size?: "sm" | "md" | "lg" | "xl";
    className?: string;
}

export function UserAvatar({ src, name, size = "md", className }: UserAvatarProps) {
    const sizes = {
        sm: "h-8 w-8",
        md: "h-10 w-10",
        lg: "h-16 w-16",
        xl: "h-24 w-24",
    };

    const fallbackUrl = `https://api.dicebear.com/7.x/adventurer/svg?seed=${name || "Guest"}`;

    return (
        <div
            className={cn(
                "relative shrink-0 overflow-hidden rounded-full border border-white/10 bg-zinc-800 ring-2 ring-white/5 shadow-2xl transition-transform hover:scale-105",
                sizes[size],
                className
            )}
        >
            <Image
                src={src || fallbackUrl}
                alt={name || "User Avatar"}
                fill
                className="object-cover"
                sizes={size === "sm" ? "32px" : size === "md" ? "40px" : size === "lg" ? "64px" : "96px"}
            />
        </div>
    );
}
