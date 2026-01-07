import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Persona } from "@/shared/model/types";

interface UserState {
    id: string | null;
    email: string | null;
    name: string | null;
    nickname: string | null;
    avatarUrl: string | null;
    lastOnboardedAt: Date | null;
    isAuthenticated: boolean;
    activePersonaId: number | null;
    activePersona: Persona | null; // Derived or fetched
    personas: Persona[]; // List of all user personas
    draftPersona: Persona | null; // Temporary storage for onboarding result
}

interface UserActions {
    setUser: (user: Partial<UserState>) => void;
    setPersonas: (personas: Persona[]) => void;
    setActivePersonaId: (id: number) => void;
    setDraftPersona: (persona: Persona) => void;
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
            activePersonaId: null,
            activePersona: null,
            personas: [],
            draftPersona: null,
            setUser: (user) => set((state) => ({ ...state, ...user, isAuthenticated: !!user.id })),
            setPersonas: (personas) => set({ personas }),
            setDraftPersona: (persona) => set({ draftPersona: persona }),
            setActivePersonaId: (id) => set((state) => ({
                ...state,
                activePersonaId: id,
                activePersona: state.personas.find(p => p.id === id) || null
            })), clearUser: () =>
                set({
                    id: null,
                    email: null,
                    name: null,
                    nickname: null,
                    avatarUrl: null,
                    lastOnboardedAt: null,
                    isAuthenticated: false,
                    activePersonaId: null,
                    activePersona: null,
                    personas: [],
                    draftPersona: null,
                }),
        }),
        {
            name: "user-storage",
        }
    )
);
