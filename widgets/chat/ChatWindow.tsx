"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/shared/ui";
import { Send, User, Bot } from "lucide-react";
import { cn } from "@/shared/lib/utils";

export type Message = {
    role: "user" | "assistant";
    content: string;
};

interface ChatWindowProps {
    messages: Message[];
    onSendMessage: (message: string) => void;
    isTyping?: boolean;
    placeholder?: string;
}

export function ChatWindow({ messages, onSendMessage, isTyping, placeholder = "메시지를 입력하세요..." }: ChatWindowProps) {
    const [input, setInput] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim() && !isTyping) {
            onSendMessage(input.trim());
            setInput("");
        }
    };

    return (
        <div className="flex flex-col h-[500px] bg-zinc-900/30 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-xl">
            {/* Messages Area */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide"
            >
                {messages.map((msg, i) => (
                    <div
                        key={i}
                        className={cn(
                            "flex items-start gap-3 max-w-[85%]",
                            msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                        )}
                    >
                        <div className={cn(
                            "h-8 w-8 rounded-full flex items-center justify-center shrink-0 border",
                            msg.role === "user" ? "bg-violet-500/10 border-violet-500/20" : "bg-zinc-800 border-white/5"
                        )}>
                            {msg.role === "user" ? <User className="h-4 w-4 text-violet-400" /> : <Bot className="h-4 w-4 text-zinc-400" />}
                        </div>

                        <div className={cn(
                            "p-4 rounded-2xl text-sm leading-relaxed",
                            msg.role === "user"
                                ? "bg-violet-600 text-white rounded-tr-none"
                                : "bg-zinc-800/80 text-zinc-200 border border-white/5 rounded-tl-none"
                        )}>
                            {msg.content}
                        </div>
                    </div>
                ))}

                {isTyping && (
                    <div className="flex items-start gap-3">
                        <div className="h-8 w-8 rounded-full bg-zinc-800 border border-white/5 flex items-center justify-center shrink-0">
                            <Bot className="h-4 w-4 text-zinc-400" />
                        </div>
                        <div className="p-4 rounded-2xl rounded-tl-none bg-zinc-800/80 border border-white/5 flex gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-zinc-600 animate-bounce" />
                            <span className="h-1.5 w-1.5 rounded-full bg-zinc-600 animate-bounce [animation-delay:0.2s]" />
                            <span className="h-1.5 w-1.5 rounded-full bg-zinc-600 animate-bounce [animation-delay:0.4s]" />
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <form
                onSubmit={handleSubmit}
                className="p-4 bg-zinc-950/50 border-t border-white/5 flex gap-2 items-center"
            >
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={placeholder}
                    className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-zinc-200 placeholder:text-zinc-600"
                    disabled={isTyping}
                />
                <Button
                    type="submit"
                    size="sm"
                    className="rounded-full h-10 w-10 p-0 flex items-center justify-center"
                    disabled={!input.trim() || isTyping}
                >
                    <Send className="h-4 w-4" />
                </Button>
            </form>
        </div>
    );
}
