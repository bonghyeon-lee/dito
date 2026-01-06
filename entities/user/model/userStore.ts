import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserState {
    id: string | null;
    email: string | null;
    name: string | null;
    nickname: string | null;
    avatarUrl: string | null;
    lastOnboardedAt: Date | null;
    isAuthenticated: boolean;
}

interface UserActions {
    setUser: (user: Partial<UserState>) => void;
    clearUser: () => void;
}

export const useUserStore = create<UserState & UserActions>()(
    persist(
        (set) => ({
            id: null,
            email: null,
            name: null,
            nickname: null,
            avatarUrl: null,
            lastOnboardedAt: null,
            isAuthenticated: false,
            setUser: (user) => set((state) => ({ ...state, ...user, isAuthenticated: !!user.id })),
            clearUser: () =>
                set({
                    id: null,
                    email: null,
                    name: null,
                    nickname: null,
                    avatarUrl: null,
                    lastOnboardedAt: null,
                    isAuthenticated: false,
                }),
        }),
        {
            name: "user-storage",
        }
    )
);
