import React, { useState } from 'react';
import { Download, CheckSquare, Star, Bot } from 'lucide-react';
import { cn } from '../../utils/cn';
import PromptGenerator from './PromptGenerator';
import { useProgress } from '../../hooks/useProgress';

interface ToolbarProps {
    title: string;
    excerpt?: string;
    slug: string; // Add slug prop to connect to hook
}

export default function Toolbar({ title, excerpt = "", slug }: ToolbarProps) {
    const [promptOpen, setPromptOpen] = useState(false);

    const { markedForRevision, toggleRevision, difficultyRating, setRating } = useProgress(slug);

    const handlePrint = () => {
        window.print();
    };

    return (
        <>
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 no-print">
                <div className="flex items-center gap-1">
                    <button
                        onClick={handlePrint}
                        className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-md transition-all"
                        title="Download PDF (Print)"
                    >
                        <Download className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setPromptOpen(true)}
                        className="p-1.5 text-slate-500 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-md transition-all"
                        title="Create AI Prompt"
                    >
                        <Bot className="w-4 h-4" />
                    </button>
                </div>

                <div className="flex items-center gap-4">
                    {/* Revision Toggle */}
                    <button
                        onClick={toggleRevision}
                        className={cn(
                            "flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium border transition-all",
                            markedForRevision
                                ? "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800"
                                : "bg-white text-slate-500 border-slate-200 hover:border-slate-300 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-400"
                        )}
                    >
                        <CheckSquare className="w-3.5 h-3.5" />
                        {markedForRevision ? "Marked for Revision" : "Mark for Revision"}
                    </button>

                    {/* Rating */}
                    <div className="flex items-center gap-0.5">
                        {[1, 2, 3].map((star) => (
                            <button
                                key={star}
                                onClick={() => setRating(star)}
                                className={cn(
                                    "p-0.5 hover:scale-110 transition-transform",
                                    (difficultyRating || 0) >= star ? "text-yellow-400 fill-current" : "text-slate-300 dark:text-slate-700"
                                )}
                            >
                                <Star className="w-4 h-4" />
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <PromptGenerator
                isOpen={promptOpen}
                onClose={() => setPromptOpen(false)}
                title={title}
                excerpt={excerpt}
            />
        </>
    );
}
