"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/shared/ui/Dialog";
import { Button } from "@/shared/ui/Button";
import { createLog } from "../api/createLog";

interface RecordingModalProps {
    isOpen: boolean;
    onClose: () => void;
    goalId: number;
    taskId?: number;
    taskTitle?: string;
    onSuccess?: () => void;
}

export function RecordingModal({ isOpen, onClose, goalId, taskId, taskTitle, onSuccess }: RecordingModalProps) {
    const router = useRouter();
    const [content, setContent] = useState("");
    const [duration, setDuration] = useState("");
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState<string | null>(null);

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const result = await createLog({
                goalId,
                taskId,
                content,
                durationMinutes: duration ? parseInt(duration) : undefined,
                // imageUrl, sentiment defaults
            });

            if (result.feedback) {
                setFeedback(result.feedback);
                router.refresh(); // Refresh to update background lists
                if (onSuccess) onSuccess();
            } else {
                if (onSuccess) onSuccess();
                router.refresh();
                onClose();
            }
        } catch (e) {
            console.error(e);
            alert("Failed to save log");
            setLoading(false); // Reset loading on error
        } finally {
            // If feedback is present, we keep loading false but stay open to show feedback.
            if (!feedback) setLoading(false);
        }
    };

    const handleClose = () => {
        onClose();
        // If feedback was shown, we might have already refreshed, but doing it again on close ensures consistency if user lingered
    };

    if (feedback) {
        return (
            <Dialog open={isOpen} onOpenChange={handleClose}>
                <DialogContent className="sm:max-w-md bg-zinc-900 border-white/10 text-white">
                    <DialogHeader>
                        <DialogTitle className="text-white">💌 AI 코치의 피드백</DialogTitle>
                    </DialogHeader>
                    <div className="py-6 space-y-4">
                        <div className="bg-violet-950/50 p-4 rounded-xl border border-violet-500/30 text-violet-200 font-medium leading-relaxed shadow-inner shadow-violet-500/10">
                            &quot;{feedback}&quot;
                        </div>
                        <div className="flex justify-center">
                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">
                                ✨ 기록이 저장되었습니다 (+10 XP)
                            </span>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={handleClose} className="w-full bg-white text-zinc-950 hover:bg-zinc-200 font-semibold border-none">
                            확인
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md bg-zinc-900 border-white/10 text-white">
                <DialogHeader>
                    <DialogTitle className="text-white">🎉 목표 달성! ({taskTitle})</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <p className="text-zinc-400">수고하셨습니다! 이번 활동은 어떠셨나요?</p>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-300">소감 한마디</label>
                        <textarea
                            className="w-full min-h-[100px] p-3 border border-white/10 rounded-xl bg-zinc-800/50 text-white resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder:text-zinc-600"
                            placeholder="어떤 점이 좋았나요? 무엇을 배웠나요?"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-300">소요 시간 (분)</label>
                        <input
                            type="number"
                            className="w-full p-2 border border-white/10 rounded-xl bg-zinc-800/50 text-white focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder:text-zinc-600"
                            placeholder="Example: 60"
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                        />
                    </div>
                </div>
                <DialogFooter className="gap-2 sm:gap-0">
                    <Button variant="ghost" onClick={onClose} disabled={loading} className="text-zinc-400 hover:text-white hover:bg-white/5">
                        다음에 기록하기
                    </Button>
                    <Button onClick={handleSubmit} disabled={loading || !content} className="bg-white text-zinc-950 hover:bg-zinc-200 font-semibold border-none">
                        {loading ? "저장 중..." : "기록 남기기 (+10 XP)"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
