import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight, Compass } from 'lucide-react';
import {
  CURRICULUM_MODULES,
  CURRICULUM_STAGES,
  type CurriculumModule,
  type GoDeeperLink,
  type GuidedLabId,
  type ModuleId,
} from '../content/curriculum';
import { MathText } from '../components/MathText';
import { PracticeProblemCard } from '../components/PracticeProblemCard';

interface CurriculumModulePageProps {
  module: CurriculumModule;
  solvedIds?: Set<string>;
  onToggleSolved?: (id: string) => void;
  onSelectModule: (id: ModuleId) => void;
  onSelectLab: (id: GuidedLabId) => void;
  onGoDeeper: (target: GoDeeperLink['target']) => void;
}

export const CurriculumModulePage: React.FC<CurriculumModulePageProps> = ({
  module,
  solvedIds,
  onToggleSolved,
  onSelectModule,
  onSelectLab,
  onGoDeeper,
}) => {
  const [deeperOpen, setDeeperOpen] = useState(false);

  const idx = CURRICULUM_MODULES.findIndex((m) => m.id === module.id);
  const prevMod = idx > 0 ? CURRICULUM_MODULES[idx - 1] : null;
  const nextMod = idx < CURRICULUM_MODULES.length - 1 ? CURRICULUM_MODULES[idx + 1] : null;
  const stage = CURRICULUM_STAGES.find((s) => s.id === module.stage);
  const solvedCount = solvedIds
    ? module.problems.filter((p) => solvedIds.has(p.id)).length
    : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="space-y-2 max-w-[74ch]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B]">
          {stage && (
            <>
              <span>
                {stage.partLabel} · {stage.title}
              </span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span className="font-mono tabular-nums">
            Module {module.order} of {CURRICULUM_MODULES.length}
          </span>
        </div>
        <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#0F172A] tracking-tight">
          <MathText text={module.title} />
        </h1>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
          <MathText text={module.summary} />
        </p>
      </header>

      {/* Goals & prerequisites */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-8 bg-white border border-[#D8E0EA] rounded-xl p-5 space-y-2.5">
          <h2 className="text-xs font-semibold text-[#475569] uppercase tracking-wider">
            Goals
          </h2>
          <ul className="space-y-1.5 text-sm text-[#334155] list-disc pl-5 leading-relaxed">
            {module.goals.map((g, i) => (
              <li key={i}>
                <MathText text={g} />
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4 bg-white border border-[#D8E0EA] rounded-xl p-5 space-y-2.5">
          <h2 className="text-xs font-semibold text-[#475569] uppercase tracking-wider">
            Prerequisites
          </h2>
          <ul className="space-y-1.5 text-sm text-[#334155] list-disc pl-5 leading-relaxed">
            {module.prerequisites.map((p, i) => (
              <li key={i}>
                <MathText text={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Short lesson */}
      <section className="bg-white border border-[#D8E0EA] rounded-xl p-5 sm:p-6 space-y-5">
        <h2 className="font-display text-xl font-semibold text-[#0F172A]">
          Lesson
        </h2>
        <div className="space-y-5">
          {module.lesson.map((block, i) => (
            <div key={i} className="space-y-2 max-w-[74ch]">
              <h3 className="text-sm sm:text-base font-semibold text-[#0F172A]">
                <MathText text={block.heading} />
              </h3>
              {block.body.map((para, j) => (
                <p key={j} className="text-sm text-[#334155] leading-[1.75]">
                  <MathText text={para} />
                </p>
              ))}
            </div>
          ))}
        </div>

        {module.linkedLabId && module.linkedLabLabel && (
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onSelectLab(module.linkedLabId!)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg hover:bg-[#DBEAFE] transition-colors cursor-pointer"
            >
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              {module.linkedLabLabel}
            </button>
          </div>
        )}
      </section>

      {/* Worked example */}
      <section className="bg-white border border-[#D8E0EA] rounded-xl p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#1D4ED8] uppercase tracking-wider">
            Worked Example
          </div>
          <h2 className="font-display text-xl font-semibold text-[#0F172A]">
            <MathText text={module.workedExample.title} />
          </h2>
        </div>
        <p className="text-sm text-[#0F172A] leading-relaxed max-w-[74ch]">
          <MathText text={module.workedExample.statement} />
        </p>
        <ol className="space-y-2.5 pt-2 border-t border-[#E6ECF3] text-sm text-[#334155] list-decimal pl-5 leading-relaxed max-w-[74ch]">
          {module.workedExample.steps.map((step, i) => (
            <li key={i}>
              <MathText text={step} />
            </li>
          ))}
        </ol>
      </section>

      {/* Practice problem bank */}
      <section className="space-y-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0F172A]">
              Practice problems ({module.problems.length})
            </h2>
            {solvedIds && (
              <span className="text-xs font-mono text-[#065F46] tabular-nums">
                {solvedCount} / {module.problems.length} solved
              </span>
            )}
          </div>
          <p className="text-sm text-[#475569]">
            Ordered from easy to hard. Reveal hints one layer at a time before opening the full proof.
          </p>
        </div>
        <div className="space-y-4">
          {module.problems.map((prob, i) => (
            <PracticeProblemCard
              key={prob.id}
              index={i}
              problem={prob}
              solved={solvedIds?.has(prob.id) ?? false}
              onToggleSolved={onToggleSolved}
            />
          ))}
        </div>
      </section>

      {/* Optional Go deeper (Hermitian / PGL2 / S^2) */}
      <section className="bg-[#F8FAFC] border border-[#D8E0EA] rounded-xl overflow-hidden">
        <button
          type="button"
          onClick={() => setDeeperOpen((v) => !v)}
          aria-expanded={deeperOpen}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#F1F5F9] transition-colors"
        >
          <div>
            <div className="text-xs font-mono text-[#64748B]">Optional</div>
            <h2 className="text-sm sm:text-base font-semibold text-[#0F172A]">
              <MathText text={module.goDeeper.heading} />
            </h2>
          </div>
          {deeperOpen ? (
            <ChevronDown className="w-4 h-4 text-[#475569] shrink-0" aria-hidden="true" />
          ) : (
            <ChevronRight className="w-4 h-4 text-[#475569] shrink-0" aria-hidden="true" />
          )}
        </button>
        {deeperOpen && (
          <div className="px-5 pb-5 pt-1 space-y-4 border-t border-[#E2E8F0]">
            <p className="text-sm text-[#475569] leading-relaxed max-w-[72ch]">
              <MathText text={module.goDeeper.summary} />
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {module.goDeeper.links.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => onGoDeeper(link.target)}
                  className="text-left bg-white border border-[#D8E0EA] hover:border-[#93C5FD] rounded-lg p-3.5 space-y-1 transition-colors cursor-pointer"
                >
                  <div className="text-sm font-medium text-[#1D4ED8]">{link.label}</div>
                  <div className="text-xs text-[#475569] leading-relaxed">
                    <MathText text={link.description} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Prev / Next module links */}
      <nav
        aria-label="Module sequence"
        className="pt-4 border-t border-[#D8E0EA] flex flex-wrap items-center justify-between gap-4"
      >
        {prevMod ? (
          <button
            type="button"
            onClick={() => onSelectModule(prevMod.id)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#334155] hover:text-[#1D4ED8] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>
              {prevMod.order}. {prevMod.navLabel}
            </span>
          </button>
        ) : (
          <span />
        )}
        {nextMod && (
          <button
            type="button"
            onClick={() => onSelectModule(nextMod.id)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer"
          >
            <span>
              Next: {nextMod.order}. {nextMod.navLabel}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </nav>
    </div>
  );
};
