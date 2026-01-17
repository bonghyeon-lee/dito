import { Check, Circle, MoreVertical, Trash2, Pencil, X } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { useState, useRef, useEffect } from "react";

interface TaskItemProps {
    id: number;
    title: string;
    isCompleted: boolean;
    dueDate?: string | null;
    onToggle: (id: number) => void;
    onUpdate?: (id: number, title: string, dueDate: string | null) => void;
    onDelete?: (id: number) => void;
}

export function TaskItem({ id, title, isCompleted, dueDate, onToggle, onUpdate, onDelete }: TaskItemProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(title);
    const [editDueDate, setEditDueDate] = useState(dueDate || "");
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isEditing) {
            inputRef.current?.focus();
        }
    }, [isEditing]);

    // Close menu when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setShowMenu(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSave = () => {
        if (onUpdate && (editTitle.trim() !== title || editDueDate !== dueDate)) {
            // If title is empty, revert to original title but save date? No, enforce title.
            // If title became empty, just revert title part or block? Let's block empty title save.
            if (!editTitle.trim()) return;

            onUpdate(id, editTitle, editDueDate || null);
        }
        setIsEditing(false);
        setShowMenu(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") handleSave();
        if (e.key === "Escape") {
            setEditTitle(title);
            setEditDueDate(dueDate || "");
            setIsEditing(false);
        }
    };

    if (isEditing) {
        return (
            <div className="flex flex-col gap-2 p-4 rounded-xl border border-violet-500/50 bg-zinc-900/80">
                <div className="flex items-center gap-3">
                    <div className="h-5 w-5 rounded-full border border-zinc-600 flex items-center justify-center shrink-0 opacity-50" />
                    <input
                        ref={inputRef}
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="flex-1 bg-transparent outline-none text-sm font-medium text-white placeholder:text-zinc-600"
                        placeholder="작업 이름"
                    />
                </div>
                <div className="flex items-center gap-2 pl-8">
                    <input
                        type="text"
                        value={editDueDate}
                        onChange={(e) => setEditDueDate(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="text-xs text-zinc-400 bg-transparent outline-none placeholder:text-zinc-600 w-full"
                        placeholder="마감일 (예: 2024-01-01)"
                    />
                    <button onClick={handleSave} className="text-violet-400 hover:text-violet-300 text-xs font-bold ml-auto whitespace-nowrap">
                        저장
                    </button>
                    <button onClick={() => setIsEditing(false)} className="text-zinc-500 hover:text-white ml-2">
                        <X className="h-4 w-4" />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div
            className={cn(
                "group flex items-start gap-3 p-4 rounded-xl border transition-all relative",
                isCompleted
                    ? "bg-zinc-900/50 border-zinc-800/50 opacity-60"
                    : "bg-zinc-900/80 border-white/5 hover:border-violet-500/30 hover:bg-zinc-800/80"
            )}
        >
            <div
                onClick={() => onToggle(id)}
                className={cn(
                    "mt-0.5 h-5 w-5 rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer",
                    isCompleted
                        ? "bg-violet-500 border-violet-500"
                        : "border-zinc-600 group-hover:border-violet-400"
                )}>
                {isCompleted && <Check className="h-3 w-3 text-white" />}
            </div>

            <div className="flex-1 space-y-1 min-w-0" onClick={() => onToggle(id)}>
                <p className={cn(
                    "text-sm font-medium transition-colors line-clamp-2 cursor-pointer select-none",
                    isCompleted ? "text-zinc-500 line-through" : "text-zinc-200"
                )}>
                    {title}
                </p>
                {dueDate && (
                    <p className="text-xs text-zinc-600">
                        {dueDate}
                    </p>
                )}
            </div>

            {/* Action Menu */}
            {(onUpdate || onDelete) && (
                <div className="relative" ref={menuRef}>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowMenu(!showMenu);
                        }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-zinc-500 hover:text-white rounded-md hover:bg-white/10"
                    >
                        <MoreVertical className="h-4 w-4" />
                    </button>

                    {showMenu && (
                        <div className="absolute right-0 top-full mt-1 w-32 bg-zinc-900 border border-white/10 rounded-lg shadow-xl overflow-hidden z-20">
                            {onUpdate && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsEditing(true);
                                        setShowMenu(false);
                                    }}
                                    className="w-full text-left px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-white/5 flex items-center gap-2"
                                >
                                    <Pencil className="h-3 w-3" /> 수정
                                </button>
                            )}
                            {onDelete && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (confirm("정말 삭제하시겠습니까?")) {
                                            onDelete(id);
                                        }
                                        setShowMenu(false);
                                    }}
                                    className="w-full text-left px-4 py-2 text-xs font-medium text-red-400 hover:bg-red-500/10 flex items-center gap-2"
                                >
                                    <Trash2 className="h-3 w-3" /> 삭제
                                </button>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
