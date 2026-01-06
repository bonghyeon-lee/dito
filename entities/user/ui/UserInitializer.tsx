"use client";

import { useEffect } from "react";
import { authClient } from "@/shared/lib/auth-client";
import { useUserStore } from "../model/userStore";

export function UserInitializer({ children }: { children: React.ReactNode }) {
    const { setUser, clearUser } = useUserStore();
    const { data: session, isPending } = authClient.useSession();

    useEffect(() => {
        if (!isPending) {
            if (session) {
                setUser({
                    id: session.user.id,
                    email: session.user.email,
                    name: session.user.name,
                    nickname: (session.user as any).nickname,
                    avatarUrl: (session.user as any).avatarUrl,
                    lastOnboardedAt: (session.user as any).lastOnboardedAt
                        ? new Date((session.user as any).lastOnboardedAt)
                        : null,
                });
            } else {
                clearUser();
            }
        }
    }, [session, isPending, setUser, clearUser]);

    return <>{children}</>;
}
