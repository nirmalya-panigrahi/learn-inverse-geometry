import React, { useState } from 'react';
import { Check, ChevronDown, ChevronRight } from 'lucide-react';
import type { PracticeProblem } from '../content/curriculum';
import { MathText } from './MathText';

interface PracticeProblemCardProps {
  index: number;
  problem: PracticeProblem;
  solved?: boolean;
  onToggleSolved?: (id: string) => void;
}

const DIFFICULTY_CLASS: Record<PracticeProblem['difficulty'], string> = {
  Easy: 'text-[#065F46]',
  Medium: 'text-[#92400E]',
  Hard: 'text-[#9F1239]',
};

export const PracticeProblemCard: React.FC<PracticeProblemCardProps> = ({
  index,
  problem,
  solved = false,
  onToggleSolved,
}) => {
  const [hintsShown, setHintsShown] = useState(0);
  const [solutionOpen, setSolutionOpen] = useState(false);

  return (
    <article
      className={`bg-white border rounded-xl p-5 space-y-3.5 transition-colors ${
        solved ? 'border-[#A7F3D0]' : 'border-[#D8E0EA]'
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-sm sm:text-base font-semibold text-[#0F172A]">
          <span className="font-mono text-xs text-[#64748B] mr-2 tabular-nums">
            P{index + 1}.
          </span>
          <MathText text={problem.title} />
        </h3>
        <span className={`text-xs font-medium ${DIFFICULTY_CLASS[problem.difficulty]}`}>
          {problem.difficulty}
        </span>
      </div>

      <p className="text-sm text-[#334155] leading-relaxed">
        <MathText text={problem.statement} />
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
        <div className="flex flex-wrap items-center gap-2.5">
          {hintsShown < problem.hints.length && (
            <button
              type="button"
              onClick={() => setHintsShown((h) => Math.min(problem.hints.length, h + 1))}
              className="px-3 py-1.5 text-xs font-medium text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg hover:bg-[#DBEAFE] transition-colors cursor-pointer"
            >
              Show hint {hintsShown + 1} of {problem.hints.length}
            </button>
          )}
          {hintsShown > 0 && hintsShown === problem.hints.length && (
            <span className="text-xs text-[#64748B]">All 3 hints revealed</span>
          )}
          <button
            type="button"
            onClick={() => setSolutionOpen((v) => !v)}
            aria-expanded={solutionOpen}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#334155] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            {solutionOpen ? (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {solutionOpen ? 'Hide solution' : 'Show solution'}
          </button>
        </div>

        {onToggleSolved && (
          <button
            type="button"
            onClick={() => onToggleSolved(problem.id)}
            aria-pressed={solved}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              solved
                ? 'text-[#065F46] bg-[#ECFDF5] border-[#A7F3D0] hover:bg-[#D1FAE5]'
                : 'text-[#475569] bg-white border-[#CBD5E1] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
            }`}
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            {solved ? 'Solved' : 'Mark solved'}
          </button>
        )}
      </div>

      {hintsShown > 0 && (
        <div className="space-y-2 pt-1">
          {problem.hints.slice(0, hintsShown).map((hint, i) => (
            <div
              key={i}
              className="text-xs sm:text-sm text-[#334155] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg px-3.5 py-2.5 leading-relaxed"
            >
              <span className="font-mono text-[11px] text-[#64748B] mr-2">
                Hint {i + 1}:
              </span>
              <MathText text={hint} />
            </div>
          ))}
        </div>
      )}

      {solutionOpen && (
        <div className="space-y-2.5 pt-3 border-t border-[#E6ECF3] text-sm text-[#1E293B] leading-relaxed">
          <div className="text-xs font-semibold text-[#475569] uppercase tracking-wider">
            Solution
          </div>
          {problem.solution.map((step, i) => (
            <p key={i}>
              <MathText text={step} />
            </p>
          ))}
        </div>
      )}
    </article>
  );
};
