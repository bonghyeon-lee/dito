export interface Trait {
    label: string;
    level: string; // "High" | "Medium" | "Low" or specific values
    icon?: string;
}

export interface PersonaTraits {
    core_motivation?: string;
    growth_style?: string;
    traits?: Trait[];
}

export interface Persona {
    id: number;
    userId: string;
    name: string | null;
    title?: string; // Sometimes used interchangeably with name in UI
    traits: PersonaTraits | Record<string, any>;
    summary: string | null;
    description?: string; // Sometimes used interchangeably with summary
    isActive: boolean;
    createdAt?: Date;
    [key: string]: any; // Allow legacy properties
}
