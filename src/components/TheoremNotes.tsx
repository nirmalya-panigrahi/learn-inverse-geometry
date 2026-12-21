import React from 'react';
import type { TheoremContent } from '../content/theorems';
import { MathText, Tex } from './MathText';

interface TheoremNotesProps {
  theorem: TheoremContent;
  degenerate: number;
}

export const TheoremNotes: React.FC<TheoremNotesProps> = ({ theorem, degenerate }) => {
  return (
    <section
      aria-label="Theorem explanation and Olympiad notes"
      className="mt-10 pt-8 border-t border-[#D8E0EA] space-y-8"
    >
      {/* Theorem statement + central equation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-xl font-semibold text-[#0F172A] tracking-tight">
            Statement &amp; Geometric Meaning
          </h2>
          <p className="text-[15.5px] leading-[1.7] text-[#1E293B] max-w-[68ch]">
            <MathText text={theorem.statement} />
          </p>
          <p className="text-[15px] leading-[1.7] text-[#475569] max-w-[68ch]">
            <MathText text={theorem.intuition} />
          </p>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#D8E0EA] rounded-xl p-5 space-y-4">
          <div className="text-xs font-medium text-[#64748B]">Governing relation</div>
          <div className="py-2 text-[#0F172A]">
            <Tex expr={theorem.keyFormulaTex} display />
          </div>
          <div
            className={`text-xs leading-relaxed pt-3 border-t border-[#EDF2F7] ${
              degenerate > 0.15 ? 'text-[#92400E]' : 'text-[#475569]'
            }`}
          >
            <span className="font-semibold">
              {degenerate > 0.15 ? 'Approaching limit · ' : 'Limit behavior · '}
            </span>
            <MathText text={theorem.degenerateExplanation} />
          </div>
        </div>
      </div>

      {/* Invariants & Degenerate Limits */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#E6ECF3]">
        <div>
          <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
            Invariants That Survive
          </h3>
          <ul className="space-y-2.5 text-sm leading-relaxed text-[#334155]">
            {theorem.keyInvariants.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-[#1D4ED8] font-mono text-xs mt-1 shrink-0">
                  {idx + 1}.
                </span>
                <MathText text={item} />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
            Degenerate Limits &amp; Failure Modes
          </h3>
          <ul className="space-y-2.5 text-sm leading-relaxed text-[#334155]">
            {theorem.degenerateLimits.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-[#B45309] font-mono text-xs mt-1 shrink-0">
                  {idx + 1}.
                </span>
                <MathText text={item} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Olympiad Use Cases & Pitfalls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#E6ECF3]">
        <div>
          <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
            Olympiad Use Cases
          </h3>
          <ul className="space-y-2.5 text-sm leading-relaxed text-[#334155]">
            {theorem.olympiadUseCases.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-[#047857] font-mono text-xs mt-1 shrink-0">→</span>
                <MathText text={item} />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
            Common Pitfalls
          </h3>
          <ul className="space-y-2.5 text-sm leading-relaxed text-[#334155]">
            {theorem.commonPitfalls.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-[#BE123C] font-mono text-xs mt-1 shrink-0">!</span>
                <MathText text={item} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
