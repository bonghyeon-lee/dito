"use client";

import { useEffect } from "react";
import { authClient } from "@/shared/lib/auth-client";
import { useUserStore } from "../model/userStore";

export function UserInitializer() {
    const { setUser, clearUser } = useUserStore();
    const { data: session, isPending } = authClient.useSession();

    useEffect(() => {
        const fetchUserData = async (activeId: string | undefined | null) => {
            if (session?.user.id) {
                const { getPersonas } = await import("@/features/profile/api/getPersonas");
                const { personas, activePersonaId } = await getPersonas(session.user.id);

                setUser({
                    id: session.user.id,
                    email: session.user.email,
                    name: session.user.name,
                    nickname: (session.user as any).nickname,
                    avatarUrl: (session.user as any).avatarUrl,
                    lastOnboardedAt: (session.user as any).lastOnboardedAt
                        ? new Date((session.user as any).lastOnboardedAt)
                        : null,
                    activePersonaId: activePersonaId || null
                });

                if (personas) {
                    useUserStore.getState().setPersonas(personas as unknown as import("@/shared/model/types").Persona[]);
                    if (activePersonaId) {
                        useUserStore.getState().setActivePersonaId(activePersonaId);
                    }
                }
            } else {
                clearUser();
            }
        };

        if (!isPending) {
            if (session) {
                // Initialize user first to avoid flicker if we have session data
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
                // Then fetch expanded data
                fetchUserData(null);
            } else {
                clearUser();
            }
        }
    }, [session, isPending, setUser, clearUser]);

    return null;
}
