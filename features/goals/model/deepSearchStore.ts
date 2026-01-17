import { create } from "zustand";

export interface Milestone {
    id: string; // Temporary UUID for UI key
    title: string;
    deadline: string;
    tasks: { id: string; title: string }[];
}

export interface Routine {
    id: string;
    title: string;
    frequency: string;
}

export interface RoadmapPlan {
    vision: string;
    milestones: Milestone[];
    routines: Routine[];
    coach_comment: string;
}

interface DeepSearchState {
    goalTitle: string;
    goalDescription: string;
    selectedCoach: string | null;
    isGenerating: boolean;
    generatedPlan: RoadmapPlan | null;

    // Actions
    setGoalInput: (title: string, description: string) => void;
    setCoach: (coachId: string) => void;
    setGenerating: (loading: boolean) => void;
    setPlan: (plan: RoadmapPlan | null) => void;
    updatePlan: (plan: Partial<RoadmapPlan>) => void;
    reset: () => void;
}

export const useDeepSearchStore = create<DeepSearchState>((set) => ({
    goalTitle: "",
    goalDescription: "",
    selectedCoach: null,
    isGenerating: false,
    generatedPlan: null,

    setGoalInput: (title, description) => set({ goalTitle: title, goalDescription: description }),
    setCoach: (coachId) => set({ selectedCoach: coachId }),
    setGenerating: (loading) => set({ isGenerating: loading }),
    setPlan: (plan) => set({ generatedPlan: plan }),
    updatePlan: (updated) => set((state) => ({
        generatedPlan: state.generatedPlan ? { ...state.generatedPlan, ...updated } : null
    })),
    reset: () => set({
        goalTitle: "",
        goalDescription: "",
        selectedCoach: null,
        isGenerating: false,
        generatedPlan: null
    })
}));
