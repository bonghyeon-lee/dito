export type Question = {
    id: string;
    text: string;
    options: {
        text: string;
        value: string;
        traits: Record<string, number>;
    }[];
};

export const ONBOARDING_QUESTIONS: Question[] = [
    {
        id: "goal-approach",
        text: "새로운 목표를 시작할 때, 보통 어떤 스타일이신가요?",
        options: [
            {
                text: "일단 부딪혀보면서 방법을 찾는 편이에요.",
                value: "impulsive",
                traits: { actionOriented: 2, planning: -1 }
            },
            {
                text: "충분한 조사와 계획 후에 시작하는 편이에요.",
                value: "planner",
                traits: { planning: 2, actionOriented: -1 }
            },
            {
                text: "완벽한 타이밍이 올 때까지 기다리는 편이에요.",
                value: "perfectionist",
                traits: { perfectionism: 2, anxiety: 1 }
            }
        ]
    },
    {
        id: "motivation-source",
        text: "힘들 때 나를 다시 일으켜 세우는 건 무엇인가요?",
        options: [
            {
                text: "눈에 보이는 확실한 성과와 결과물.",
                value: "result-driven",
                traits: { achievement: 2 }
            },
            {
                text: "주변 사람들의 응원과 지지.",
                value: "social",
                traits: { socialSupport: 2 }
            },
            {
                text: "뒤쳐지거나 실패할지도 모른다는 불안감.",
                value: "fear-driven",
                traits: { anxiety: 2 }
            }
        ]
    },
    {
        id: "feedback-style",
        text: "어떤 방식의 피드백을 선호하시나요?",
        options: [
            {
                text: "뼈 때리는 직설적인 조언이 좋아요.",
                value: "direct",
                traits: { resilience: 2, toughness: 1 }
            },
            {
                text: "잘한 점을 먼저 칭찬해주는 부드러운 방식이 좋아요.",
                value: "supportive",
                traits: { sensitivity: 2 }
            },
            {
                text: "구체적이고 논리적인 분석이 좋아요.",
                value: "constructive",
                traits: { analytical: 2 }
            }
        ]
    }
];
