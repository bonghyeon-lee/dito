import { ArrowLeft, Calendar, Trophy, Pencil, X, Check, Trash2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/shared/lib/utils";
import { useState } from "react";

interface GoalHeaderProps {
    title: string;
    description?: string | null;
    coachName: string;
    personaName: string;
    daysLeft: number;
    progress: number;
    onUpdate?: (title: string, description: string) => void;
    onDelete?: () => void;
}

export function GoalHeader({ title, description, coachName, personaName, daysLeft, progress, onUpdate, onDelete }: GoalHeaderProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(title);
    const [editDescription, setEditDescription] = useState(description || "");

    const handleSave = () => {
        if (onUpdate && editTitle.trim()) {
            onUpdate(editTitle, editDescription);
        }
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditTitle(title);
        setEditDescription(description || "");
        setIsEditing(false);
    };

    return (
        <div className="relative overflow-hidden rounded-3xl bg-zinc-900 border border-white/5 p-6 md:p-8">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 h-64 w-64 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row justify-between gap-6">
                <div className="space-y-4 max-w-2xl flex-1">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm font-medium">
                            <ArrowLeft className="h-4 w-4" />
                            대시보드로 돌아가기
                        </Link>

                        {onUpdate && !isEditing && (
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="p-2 text-zinc-500 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                                    title="목표 수정"
                                >
                                    <Pencil className="h-4 w-4" />
                                </button>
                                {onDelete && (
                                    <button
                                        onClick={onDelete}
                                        className="p-2 text-zinc-500 hover:text-red-400 transition-colors rounded-lg hover:bg-white/5"
                                        title="목표 삭제"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-bold uppercase tracking-wider">
                            <Trophy className="h-3 w-3" />
                            Active Mission
                        </div>

                        {isEditing ? (
                            <div className="space-y-3">
                                <input
                                    type="text"
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                    className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-2xl font-black italic tracking-tighter text-white outline-none focus:border-violet-500/50"
                                />
                                <textarea
                                    value={editDescription}
                                    onChange={(e) => setEditDescription(e.target.value)}
                                    className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-zinc-300 outline-none focus:border-violet-500/50 resize-none h-24"
                                />
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleSave}
                                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold"
                                    >
                                        <Check className="h-3 w-3" /> 저장
                                    </button>
                                    <button
                                        onClick={handleCancel}
                                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-xs font-bold"
                                    >
                                        <X className="h-3 w-3" /> 취소
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <h1 className="text-3xl md:text-4xl font-black italic tracking-tighter text-white">
                                    {title}
                                </h1>
                                {description && (
                                    <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                                        {description}
                                    </p>
                                )}
                            </>
                        )}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-zinc-500 pt-2">
                        <span className="flex items-center gap-1.5">
                            <div className="h-2 w-2 rounded-full bg-green-500" />
                            Coach {coachName}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-zinc-800" />
                        <span className="flex items-center gap-1.5">
                            <div className="h-2 w-2 rounded-full bg-violet-500" />
                            Persona {personaName}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-zinc-800" />
                        <span className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5" />
                            {daysLeft}일 남음
                        </span>
                    </div>
                </div>

                {/* Progress Circle (Visual Only for now) */}
                <div className="flex flex-col items-center justify-center gap-2 bg-black/20 rounded-2xl p-4 border border-white/5 min-w-[120px] self-start md:self-center">
                    <div className="relative h-16 w-16 md:h-20 md:w-20 flex items-center justify-center">
                        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 36 36">
                            <path
                                className="text-zinc-800"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                            />
                            <path
                                className="text-violet-500"
                                strokeDasharray={`${progress}, 100`}
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                            />
                        </svg>
                        <span className="text-xl md:text-2xl font-bold text-white">{progress}%</span>
                    </div>
                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">진행률</span>
                </div>
            </div>
        </div>
    );
}
