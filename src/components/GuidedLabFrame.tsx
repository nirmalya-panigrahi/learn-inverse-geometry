import React, { useState } from 'react';
import { ChevronDown, ChevronRight, RotateCcw } from 'lucide-react';
import { MathText } from './MathText';

export interface GuidedPredictConfig {
  question: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

export interface GuidedSolveConfig {
  prompt: string;
  hints: string[];
  solution: string[];
}

interface GuidedLabFrameProps {
  labNumber: string;
  title: string;
  subtitle: string;
  predict: GuidedPredictConfig;
  explain: string[];
  solve: GuidedSolveConfig;
  degenerateWarning?: string | null;
  onReset: () => void;
  controls: React.ReactNode;
  readouts: React.ReactNode;
  children: React.ReactNode;
}

export const GuidedLabFrame: React.FC<GuidedLabFrameProps> = ({
  labNumber,
  title,
  subtitle,
  predict,
  explain,
  solve,
  degenerateWarning,
  onReset,
  controls,
  readouts,
  children,
}) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [revealedHints, setRevealedHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  const isCorrect = selectedOption === predict.correctIndex;

  return (
    <div className="space-y-6">
      <header className="space-y-1.5 max-w-[74ch]">
        <div className="text-xs font-mono text-[#64748B] tabular-nums">
          Guided Lab {labNumber} · Predict → Drag → Explain → Solve
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A] tracking-tight">
          <MathText text={title} />
        </h1>
        <p className="text-sm text-[#475569] leading-relaxed">
          <MathText text={subtitle} />
        </p>
      </header>

      {/* Step 1: Predict */}
      <section className="bg-white border border-[#D8E0EA] rounded-xl p-5 space-y-3">
        <div className="text-xs font-semibold text-[#1D4ED8] uppercase tracking-wider">
          1. Predict
        </div>
        <p className="text-sm text-[#0F172A] leading-relaxed">
          <MathText text={predict.question} />
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          {predict.options.map((opt, idx) => {
            const chosen = selectedOption === idx;
            const style = chosen
              ? idx === predict.correctIndex
                ? 'border-[#047857] bg-[#ECFDF5] text-[#065F46]'
                : 'border-[#BE123C] bg-[#FFF1F2] text-[#9F1239]'
              : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#334155] hover:border-[#93C5FD] hover:bg-white';
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedOption(idx)}
                className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${style}`}
              >
                <MathText text={opt} />
              </button>
            );
          })}
        </div>
        {selectedOption !== null && (
          <p
            className={`text-xs sm:text-sm leading-relaxed pt-1 ${
              isCorrect ? 'text-[#065F46]' : 'text-[#9F1239]'
            }`}
          >
            <strong>{isCorrect ? 'Spot on. ' : 'Not quite. '}</strong>
            <MathText text={predict.feedback} />
          </p>
        )}
      </section>

      {/* Step 2: Drag */}
      <section className="bg-white border border-[#D8E0EA] rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-[#E6ECF3] flex flex-wrap items-center justify-between gap-3 bg-[#F8FAFC]">
          <div className="text-xs font-semibold text-[#1D4ED8] uppercase tracking-wider">
            2. Drag &amp; Explore
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#334155] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset diagram
          </button>
        </div>

        {degenerateWarning && (
          <div
            role="status"
            className="px-5 py-2.5 bg-[#FFFBEB] border-b border-[#FDE68A] text-xs text-[#92400E]"
          >
            <MathText text={degenerateWarning} />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 border-b lg:border-b-0 lg:border-r border-[#E6ECF3] bg-white">
            {children}
          </div>
          <div className="lg:col-span-4 p-5 bg-[#F8FAFC] flex flex-col gap-5 justify-between">
            <div className="space-y-4">{controls}</div>
            <div className="pt-4 border-t border-[#E2E8F0] space-y-2">{readouts}</div>
          </div>
        </div>
      </section>

      {/* Step 3: Explain */}
      <section className="bg-white border border-[#D8E0EA] rounded-xl p-5 space-y-3">
        <div className="text-xs font-semibold text-[#1D4ED8] uppercase tracking-wider">
          3. Explain
        </div>
        <div className="space-y-2.5 text-sm text-[#334155] leading-relaxed">
          {explain.map((para, i) => (
            <p key={i}>
              <MathText text={para} />
            </p>
          ))}
        </div>
      </section>

      {/* Step 4: Solve */}
      <section className="bg-white border border-[#D8E0EA] rounded-xl p-5 space-y-4">
        <div className="text-xs font-semibold text-[#1D4ED8] uppercase tracking-wider">
          4. Solve
        </div>
        <p className="text-sm text-[#0F172A] leading-relaxed">
          <MathText text={solve.prompt} />
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
          {revealedHints < solve.hints.length && (
            <button
              type="button"
              onClick={() => setRevealedHints((h) => Math.min(solve.hints.length, h + 1))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg hover:bg-[#DBEAFE] cursor-pointer"
            >
              Show hint {revealedHints + 1} of {solve.hints.length}
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowSolution((v) => !v)}
            aria-expanded={showSolution}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#334155] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
          >
            {showSolution ? (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {showSolution ? 'Hide solution' : 'Show solution'}
          </button>
        </div>

        {revealedHints > 0 && (
          <div className="space-y-2 pt-1">
            {solve.hints.slice(0, revealedHints).map((hint, idx) => (
              <div
                key={idx}
                className="text-xs sm:text-sm text-[#334155] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg px-3.5 py-2.5"
              >
                <span className="font-mono text-[11px] text-[#64748B] mr-2">
                  Hint {idx + 1}:
                </span>
                <MathText text={hint} />
              </div>
            ))}
          </div>
        )}

        {showSolution && (
          <div className="space-y-2.5 pt-2 border-t border-[#E6ECF3] text-sm text-[#1E293B] leading-relaxed">
            {solve.solution.map((step, idx) => (
              <p key={idx}>
                <MathText text={step} />
              </p>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
