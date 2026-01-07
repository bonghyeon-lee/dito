import { google } from "@ai-sdk/google";
import { generateObject } from "ai";
import { z } from "zod";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { keywords, name } = await req.json();

        if (!keywords || !name) {
            return NextResponse.json({ error: "Keywords and name are required" }, { status: 400 });
        }

        const prompt = `
        사용자가 입력한 키워드와 이름을 바탕으로 상세한 '유저 페르소나'를 생성해주세요.
        
        입력 이름: ${name}
        관련 키워드: ${keywords}

        다음 JSON 형식으로 출력해주세요:
        - traits: { 
            core_motivation: "이 페르소나를 움직이는 핵심 동기 (한 문장, 한국어)", 
            growth_style: "성장하고 발전하는 방식 (한 문장, 한국어)", 
            traits: [
                { label: "특성 이름 (예: 전략적, 직관적)", level: "High/Medium/Low", icon: "Zap" | "Target" | "Shield" }
            ] 
        }
        - summary: "이 페르소나의 태도와 철학을 나타내는 멋진 한 마디 (한국어)"
        - description: "이 페르소나가 과제를 수행할 때 어떤 태도로 임하는지 설명하는 1-2문장 (한국어, 경어체 사용)"

        톤앤매너:
        - 전문적이고 통찰력 있는 분석가('Dito')의 어조
        - 사용자의 잠재력을 이끌어내는 긍정적이고 강렬한 표현 사용
        `;

        const { object } = await generateObject({
            model: google("gemini-2.0-flash"),
            schema: z.object({
                traits: z.object({
                    core_motivation: z.string(),
                    growth_style: z.string(),
                    traits: z.array(z.object({
                        label: z.string(),
                        level: z.string(),
                        icon: z.enum(["Zap", "Target", "Shield"])
                    }))
                }),
                summary: z.string(),
                description: z.string().optional()
            }),
            prompt: prompt
        });

        return NextResponse.json(object);

    } catch (error) {
        console.error("Persona generation failed:", error);
        return NextResponse.json({ error: "Generation failed" }, { status: 500 });
    }
}
