import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { OlympiadExample } from '../content/subsections';
import { MathText } from './MathText';

interface OlympiadExampleCardProps {
  example: OlympiadExample;
}

export const OlympiadExampleCard: React.FC<OlympiadExampleCardProps> = ({ example }) => {
  const [showProof, setShowProof] = useState(false);

  return (
    <section
      aria-label="Real Olympiad worked example"
      className="mt-8 bg-white border border-[#D8E0EA] rounded-2xl p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#EDF2F7] pb-3">
        <div>
          <div className="text-xs font-medium text-[#1D4ED8] mb-1">
            Olympiad Example · {example.source}
          </div>
          <h2 className="font-display text-lg sm:text-xl font-semibold text-[#0F172A] tracking-tight">
            {example.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setShowProof((v) => !v)}
          aria-expanded={showProof}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-[#D8E0EA] bg-[#F8FAFC] text-[#0F172A] hover:bg-[#EFF6FF] hover:border-[#BFDBFE] hover:text-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto min-h-[36px]"
        >
          {showProof ? 'Hide proof' : 'Show proof'}
          {showProof ? (
            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      <p className="text-[15px] leading-[1.7] text-[#1E293B] max-w-[74ch]">
        <MathText text={example.statement} />
      </p>

      <div className="bg-[#F8FAFC] border border-[#E6ECF3] rounded-xl px-4 py-3 text-sm leading-relaxed text-[#334155]">
        <span className="font-semibold text-[#0F172A]">Key reduction: </span>
        <MathText text={example.keyIdea} />
      </div>

      {showProof && (
        <ol className="pt-2 space-y-3 text-sm leading-[1.7] text-[#334155] border-t border-[#EDF2F7]">
          {example.steps.map((step, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums mt-1 shrink-0 w-5">
                {idx + 1}.
              </span>
              <MathText text={step} />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
};
