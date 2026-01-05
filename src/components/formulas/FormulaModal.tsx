import React, { useState, useEffect } from 'react';
import { X, Lightbulb } from 'lucide-react';
import katex from 'katex';
import { cn } from '../../utils/cn';

interface Formula {
    name: string;
    latex: string;
    description: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    explanation: string;
    mnemonic?: string;
}

interface FormulaModalProps {
    isOpen: boolean;
    onClose: () => void;
    formula: Formula | null;
}

export default function FormulaModal({ isOpen, onClose, formula }: FormulaModalProps) {
    const [renderedLatex, setRenderedLatex] = useState('');

    useEffect(() => {
        if (formula && formula.latex) {
            try {
                const html = katex.renderToString(formula.latex, {
                    throwOnError: false,
                    displayMode: true
                });
                setRenderedLatex(html);
            } catch (e) {
                console.error("Katex error", e);
                setRenderedLatex(formula.latex);
            }
        }
    }, [formula]);

    if (!isOpen || !formula) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{formula.name}</h3>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800">
                        <X className="w-5 h-5 text-slate-500" />
                    </button>
                </div>

                <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">

                    {/* Rendered Formula */}
                    <div className="flex justify-center p-6 bg-slate-50 dark:bg-slate-950 rounded-lg border border-slate-100 dark:border-slate-800">
                        <div
                            className="text-lg md:text-xl text-slate-900 dark:text-slate-50"
                            dangerouslySetInnerHTML={{ __html: renderedLatex }}
                        />
                    </div>

                    {/* Metadata Badges */}
                    <div className="flex items-center gap-2 text-sm">
                        <span className={cn(
                            "px-2 py-1 rounded-full font-medium border",
                            formula.difficulty === 'Easy' && "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
                            formula.difficulty === 'Medium' && "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800",
                            formula.difficulty === 'Hard' && "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
                        )}>
                            {formula.difficulty}
                        </span>
                    </div>

                    {/* Explanation */}
                    <div className="space-y-2">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Explanation</h4>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {formula.explanation}
                        </p>
                    </div>

                    {/* Mnemonic / Tip */}
                    {formula.mnemonic && (
                        <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 rounded-lg flex gap-3">
                            <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                            <div className="space-y-1">
                                <h4 className="text-sm font-semibold text-amber-800 dark:text-amber-200">Professor's Tip</h4>
                                <p className="text-sm text-amber-700 dark:text-amber-300 italic">
                                    "{formula.mnemonic}"
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
