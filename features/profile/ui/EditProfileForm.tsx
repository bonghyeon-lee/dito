"use client";

import { useState } from "react";
import { UserAvatar, useUserStore } from "@/entities/user";
import { Button, Card } from "@/shared/ui";
import { updateProfile } from "../api/updateProfile";
import { User, Mail, UserCircle, LogOut } from "lucide-react";
import { authClient } from "@/shared/lib/auth-client";
import { useRouter } from "next/navigation";

export function EditProfileForm() {
    const { name, email, nickname, avatarUrl, setUser } = useUserStore();
    const [newNickname, setNewNickname] = useState(nickname || "");
    const [isPending, setIsPending] = useState(false);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
    const router = useRouter();

    const handleLogout = async () => {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/");
                    router.refresh();
                },
            },
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsPending(true);
        setMessage(null);

        const result = await updateProfile({ nickname: newNickname });

        if (result.success) {
            setUser({ nickname: newNickname });
            setMessage({ type: "success", text: "프로필이 업데이트되었습니다!" });
        } else {
            setMessage({ type: "error", text: result.error || "프로필 업데이트에 실패했습니다." });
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
                            <UserCircle className="h-4 w-4" /> 닉네임
                        </label>
                        <input
                            id="nickname"
                            type="text"
                            value={newNickname}
                            onChange={(e) => setNewNickname(e.target.value)}
                            placeholder="코치님이 어떻게 부르면 될까요?"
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
                    {isPending ? "저장 중..." : "변경사항 저장"}
                </Button>

                <div className="pt-4 border-t border-white/5">
                    <Button
                        type="button"
                        variant="ghost"
                        className="w-full text-zinc-500 hover:text-rose-500 hover:bg-rose-500/10 gap-2"
                        onClick={handleLogout}
                    >
                        <LogOut className="h-4 w-4" />
                        로그아웃
                    </Button>
                </div>
            </form>
        </Card>
    );
}

// Simple internal cn copy to avoid circular dependency or import issues if needed, 
// though shared/lib/utils should be fine.
import { cn } from "@/shared/lib/utils";
