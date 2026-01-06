"use client";

import { useState } from "react";
import { UserAvatar, useUserStore } from "@/entities/user";
import { Button, Card } from "@/shared/ui";
import { updateProfile } from "../api/updateProfile";
import { User, Mail, UserCircle } from "lucide-react";

export function EditProfileForm() {
    const { name, email, nickname, avatarUrl, setUser } = useUserStore();
    const [newNickname, setNewNickname] = useState(nickname || "");
    const [isPending, setIsPending] = useState(false);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsPending(true);
        setMessage(null);

        const result = await updateProfile({ nickname: newNickname });

        if (result.success) {
            setUser({ nickname: newNickname });
            setMessage({ type: "success", text: "Profile updated successfully!" });
        } else {
            setMessage({ type: "error", text: result.error || "Failed to update profile." });
        }
        setIsPending(false);
    };

    return (
        <Card className="max-w-md w-full">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex flex-col items-center space-y-4">
                    <UserAvatar src={avatarUrl} name={name} size="xl" />
                    <div className="text-center">
                        <h2 className="text-xl font-bold text-white">{name}</h2>
                        <p className="text-sm text-zinc-400 flex items-center justify-center gap-1">
                            <Mail className="h-3 w-3" /> {email}
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <label htmlFor="nickname" className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                            <UserCircle className="h-4 w-4" /> Nickname
                        </label>
                        <input
                            id="nickname"
                            type="text"
                            value={newNickname}
                            onChange={(e) => setNewNickname(e.target.value)}
                            placeholder="How should your coaches call you?"
                            className="w-full bg-zinc-800/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
                        />
                    </div>
                </div>

                {message && (
                    <div
                        className={cn(
                            "p-3 rounded-lg text-sm text-center font-medium",
                            message.type === "success" ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                        )}
                    >
                        {message.text}
                    </div>
                )}

                <Button type="submit" className="w-full" disabled={isPending}>
                    {isPending ? "Saving..." : "Save Changes"}
                </Button>
            </form>
        </Card>
    );
}

// Simple internal cn copy to avoid circular dependency or import issues if needed, 
// though shared/lib/utils should be fine.
import { cn } from "@/shared/lib/utils";
