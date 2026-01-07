"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { ChatWindow, type Message } from "@/widgets/chat";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { useUserStore } from "@/entities/user";

const INITIAL_MESSAGE: Message = {
    role: 'assistant',
    content: "안녕하세요! 초기 테스트 결과를 분석해보았어요. 성취 지향적인 성향이 강하신 편이지만, 때로는 계획을 세우는 데 너무 많은 에너지를 쓰시는 것 같아요. 혹시 꼭 이루고 싶지만, 시작하기 망설여졌던 목표가 있으신가요?"
};

function useCustomChat({ api, initialMessages }: { api: string, initialMessages: Message[] }) {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [status, setStatus] = useState<'ready' | 'submitted' | 'streaming' | 'error'>('ready');

    const sendMessage = async (message: Message) => {
        setStatus('submitted');
        const newMessages = [...messages, message];
        setMessages(newMessages);

        try {
            const response = await fetch(api, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: newMessages }),
            });

            if (!response.ok) throw new Error('Failed to fetch');
            if (!response.body) throw new Error('No body');

            setStatus('streaming');
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let assistantMessage = { role: 'assistant' as const, content: '' };

            setMessages(prev => [...prev, assistantMessage]);

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                const chunk = decoder.decode(value, { stream: true });
                assistantMessage.content += chunk;

                // Update the last message
                setMessages(prev => {
                    const updated = [...prev];
                    updated[updated.length - 1] = { ...assistantMessage };
                    return updated;
                });
            }
            setStatus('ready');
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    return { messages, status, sendMessage };
}

export default function OnboardingInterviewPage() {
    const router = useRouter();

    // Connect to the AI API
    // Connect to the AI API
    const { messages, status, sendMessage } = useCustomChat({
        api: "/api/chat/interview",
        initialMessages: [INITIAL_MESSAGE],
    });

    // Manual input state management since useChat v6+ might have decoupled it or types are tricky
    const [input, setInput] = useState("");
    const isLoading = status === "streaming" || status === "submitted";

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = input;
        setInput(""); // Clear input immediately
        await sendMessage({ role: 'user', content: userMessage } as any);
    };

    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const { setUser } = useUserStore();

    // Auto-redirect after deep interview (approx 3 turns)
    useEffect(() => {
        const analyzeAndRedirect = async () => {
            if (isAnalyzing) return;
            setIsAnalyzing(true);

            try {
                // Call Analysis API
                const response = await fetch("/api/onboarding/analyze", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ messages }),
                });

                if (!response.ok) throw new Error("Analysis failed");
                const persona = await response.json();

                // Save to client store to preview in next page
                const { setDraftPersona } = useUserStore.getState();
                setDraftPersona(persona);

                router.push("/onboarding/result");
            } catch (error) {
                console.error(error);
                setIsAnalyzing(false);
                // Fallback or retry? for now just log
            }
        };

        if (messages.length >= 6 && !isLoading) {
            analyzeAndRedirect();
        }
    }, [messages, isLoading, router, setUser, isAnalyzing]);

    return (
        <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6 pb-24">
            {isAnalyzing && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-500 mb-4" />
                    <p className="text-zinc-300 animate-pulse">당신의 페르소나를 분석하고 있습니다...</p>
                    <p className="text-zinc-500 text-sm mt-2">잠시만 기다려주세요 (최대 30초)</p>
                </div>
            )}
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
                        messages={messages as any} // Type assertion due to slight mismatch in 'role' union
                        input={input}
                        handleInputChange={handleInputChange}
                        handleSubmit={handleSubmit}
                        isLoading={isLoading}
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
