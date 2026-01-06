"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChatWindow, type Message } from "@/widgets/chat";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

const INITIAL_MESSAGES: Message[] = [
    {
        role: "assistant",
        content: "안녕하세요! 초기 테스트 결과를 분석해보았어요. 성취 지향적인 성향이 강하신 편이지만, 때로는 계획을 세우는 데 너무 많은 에너지를 쓰시는 것 같아요. 혹시 꼭 이루고 싶지만, 시작하기 망설여졌던 목표가 있으신가요?"
    }
];

export default function OnboardingInterviewPage() {
    const router = useRouter();
    const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
    const [isTyping, setIsTyping] = useState(false);
    const [step, setStep] = useState(0);

    const handleSendMessage = (content: string) => {
        const userMessage: Message = { role: "user", content };
        setMessages((prev) => [...prev, userMessage]);

        if (step < 2) {
            setIsTyping(true);
            // Mock AI Response
            setTimeout(() => {
                let aiContent = "";
                if (step === 0) {
                    aiContent = "정말 멋진 목표네요. 완벽주의적인 성향이 이 꿈을 시작하는 데 어떤 영향을 미치고 있다고 생각하시나요?";
                } else if (step === 1) {
                    aiContent = "그렇군요. 그 부분은 목표를 작고 실행 가능한 마일스톤으로 쪼개서 해결해볼 수 있을 것 같아요. 마지막으로 하나만 더 여쭤볼게요. 난관에 부딪혔을 때, 강하게 밀어붙여주는 코치가 좋으신가요, 아니면 스스로를 돌아보게 도와주는 코치가 좋으신가요?";
                }

                setMessages((prev) => [...prev, { role: "assistant", content: aiContent }]);
                setIsTyping(false);
                setStep((prev) => prev + 1);
            }, 1500);
        } else {
            // End of interview
            setIsTyping(true);
            setTimeout(() => {
                router.push("/onboarding/result");
            }, 2000);
        }
    };

    return (
        <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6 pb-24">
            <div className="max-w-2xl w-full space-y-8">
                <div className="space-y-4">
                    <button
                        onClick={() => router.push("/onboarding/test")}
                        className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors group"
                    >
                        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                        테스트로 돌아가기
                    </button>

                    <div className="flex justify-between items-end">
                        <div>
                            <h2 className="text-zinc-500 text-sm font-medium uppercase tracking-wider">온보딩 2단계</h2>
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">AI 심층 인터뷰</h1>
                        </div>
                        <div className="flex gap-1">
                            <div className={cn("h-1.5 w-8 rounded-full bg-violet-500")} />
                            <div className={cn("h-1.5 w-8 rounded-full bg-violet-500")} />
                            <div className={cn("h-1.5 w-8 rounded-full bg-zinc-800")} />
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <ChatWindow
                        messages={messages}
                        onSendMessage={handleSendMessage}
                        isTyping={isTyping}
                        placeholder="Dito에게 자유롭게 이야기해주세요..."
                    />
                </motion.div>

                <p className="text-center text-zinc-600 text-xs">
                    답변해주신 내용은 당신만을 위한 페르소나를 만드는 데 사용됩니다.
                </p>
            </div>
        </main>
    );
}

import { cn } from "@/shared/lib/utils";
