import React, { useState } from 'react';
import { Bot, Copy, Check } from 'lucide-react';

interface PromptGeneratorProps {
    title: string;
    excerpt: string; // We can't easily get full body text in client-side React without prop drilling everything, so we'll use a summary or whatever is passed.
    isOpen: boolean;
    onClose: () => void;
}

export default function PromptGenerator({ title, excerpt, isOpen, onClose }: PromptGeneratorProps) {
    const [copied, setCopied] = useState(false);

    if (!isOpen) return null;

    const promptText = `Act as a GATE Exam Professor. Explain the topic '${title}' in depth. Cover definitions, derivations, and practical examples based on this context: ${excerpt}...`;

    const handleCopy = () => {
        navigator.clipboard.writeText(promptText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 no-print">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-xl shadow-2xl p-6 border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200">
                <div className="flex items-center gap-2 mb-4">
                    <Bot className="w-6 h-6 text-blue-600" />
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">AI Tutor Prompt</h3>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                    Copy this prompt into ChatGPT or Claude to get a personalized explanation.
                </p>

                <div className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg border border-slate-200 dark:border-slate-800 text-sm font-mono text-slate-700 dark:text-slate-300 mb-6 max-h-40 overflow-y-auto">
                    {promptText}
                </div>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors"
                    >
                        Close
                    </button>
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium transition-colors"
                    >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copied ? "Copied!" : "Copy to Clipboard"}
                    </button>
                </div>
            </div>
        </div>
    );
}
