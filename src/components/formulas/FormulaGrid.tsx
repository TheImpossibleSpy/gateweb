import React, { useState } from 'react';
import katex from 'katex';
import { cn } from '../../utils/cn';
import FormulaModal from './FormulaModal';

interface Formula {
    name: string;
    latex: string;
    description: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    explanation: string;
    mnemonic?: string;
}

interface FormulaGridProps {
    formulas: Formula[];
}

const FormulaTile = ({ formula, onClick }: { formula: Formula; onClick: () => void }) => {
    const [html, setHtml] = useState(() => {
        try {
            return katex.renderToString(formula.latex, { throwOnError: false });
        } catch {
            return formula.latex;
        }
    });

    return (
        <button
            onClick={onClick}
            className="w-full text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3 hover:shadow-md hover:border-blue-400 dark:hover:border-blue-600 transition-all group"
        >
            <div className="mb-2 text-center" dangerouslySetInnerHTML={{ __html: html }} />
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                {formula.name}
            </div>
            <div className="text-xs text-slate-400 line-clamp-2 leading-snug">
                {formula.description}
            </div>
        </button>
    );
};

export default function FormulaGrid({ formulas }: FormulaGridProps) {
    const [selectedFormula, setSelectedFormula] = useState<Formula | null>(null);

    if (!formulas || formulas.length === 0) return null;

    return (
        <>
            <div className="p-4 grid grid-cols-1 gap-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Relevant Formulas</h3>
                {formulas.map((f, idx) => (
                    <FormulaTile
                        key={idx}
                        formula={f}
                        onClick={() => setSelectedFormula(f)}
                    />
                ))}
            </div>

            <FormulaModal
                isOpen={!!selectedFormula}
                onClose={() => setSelectedFormula(null)}
                formula={selectedFormula}
            />
        </>
    );
}
