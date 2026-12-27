import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';
import { c } from '../math/complex';
import { clineFromCircle, clineToGeometry } from '../math/hermitian';
import { applyPoleTiltToCline } from '../math/sphere';
import { BASIC_PAGES, type BasicId } from '../content/basics';
import {
  CURRICULUM_MODULES,
  CURRICULUM_STAGES,
  GUIDED_LABS,
  type GuidedLabId,
  type ModuleId,
} from '../content/curriculum';
import { MAJOR_SECTIONS } from '../content/subsections';
import { MathText, Tex } from '../components/MathText';
import { RiemannSphereView } from '../components/RiemannSphereView';
import { ClineShape, PlaneGrid } from '../components/PlanePrimitives';

interface HomeHeroProps {
  onSelectModule: (id: ModuleId) => void;
  onSelectLab: (id: GuidedLabId) => void;
  onSelectBasic: (id: BasicId) => void;
  onSelectSubsection: (subsectionId: string) => void;
  solvedIds?: Set<string>;
}

const MINI_VP = { width: 320, height: 120, halfSpan: 2.3 };

export const HomeHero: React.FC<HomeHeroProps> = ({
  onSelectModule,
  onSelectLab,
  onSelectBasic,
  onSelectSubsection,
  solvedIds,
}) => {
  const [tiltDeg, setTiltDeg] = useState(0);
  const [yaw, setYaw] = useState(0.55);
  const [pitch, setPitch] = useState(0.32);
  const [deeperOpen, setDeeperOpen] = useState(false);

  const demo = useMemo(() => {
    const phi = (tiltDeg * Math.PI) / 180;
    const tilted = applyPoleTiltToCline(clineFromCircle(c(0, 0), 1.0, 1), phi);
    const geom = clineToGeometry(tilted);
    return { tilted, isLine: geom.kind === 'line', coeffA: tilted.a };
  }, [tiltDeg]);

  return (
    <div className="space-y-14 sm:space-y-16">
      {/* Hero Split */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-2">
        <div className="xl:col-span-6 flex flex-col justify-center space-y-5">
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#0F172A] tracking-tight leading-[1.08]">
            Circles and lines are the same shape.
          </h1>

          <p className="text-base leading-[1.7] text-[#334155] max-w-[54ch]">
            Learn Olympiad inversive geometry step by step: eight focused modules with
            worked proofs and 48 graded problems, five predict-and-drag labs, and optional
            projective deep dives.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onSelectModule('angle-chasing')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              Start Module 1
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onSelectLab('lab-power-radical')}
              className="text-sm font-medium text-[#334155] hover:text-[#0F172A] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#0F172A] transition-colors whitespace-nowrap py-2 cursor-pointer"
            >
              Try Guided Lab 1
            </button>
          </div>
        </div>

        {/* Interactive Mini Demo */}
        <div className="xl:col-span-6 bg-white border border-[#D8E0EA] rounded-2xl overflow-hidden flex flex-col">
          <div className="h-[230px] border-b border-[#E6ECF3] bg-[#F8FAFC] relative">
            <RiemannSphereView
              clines={[
                {
                  cline: demo.tilted,
                  color: demo.isLine ? 'amber' : 'primary',
                  strokeWidth: 2.6,
                  showPlane: true,
                },
              ]}
              points={[{ point: c(1, 0), label: '1', color: 'emerald' }]}
              yaw={yaw}
              pitch={pitch}
              onRotate={(y, p) => {
                setYaw(y);
                setPitch(Math.max(-1.2, Math.min(1.2, p)));
              }}
              showPlanes
              caption="Try dragging the sphere"
            />
          </div>

          <div className="h-[112px] border-b border-[#E6ECF3] bg-white relative flex items-center justify-center px-4">
            <svg
              viewBox={`0 0 ${MINI_VP.width} ${MINI_VP.height}`}
              className="w-full h-full max-w-[360px]"
              aria-label="Flat plane projection of the tilted circle"
            >
              <PlaneGrid vp={MINI_VP} showUnitCircle={false} />
              <ClineShape
                cline={demo.tilted}
                vp={MINI_VP}
                color={demo.isLine ? 'amber' : 'primary'}
                strokeWidth={2.4}
              />
            </svg>
            <span
              className={`absolute top-2.5 right-3 text-xs font-medium ${
                demo.isLine ? 'text-[#92400E]' : 'text-[#1D4ED8]'
              }`}
            >
              {demo.isLine ? 'Flat view: Line (a = 0)' : 'Flat view: Circle (a ≠ 0)'}
            </span>
          </div>

          <div className="px-5 py-3.5 bg-[#F8FAFC] flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="hero-tilt-slider" className="font-medium text-[#0F172A]">
                Tilt the circle toward <Tex expr="\infty" />
              </label>
              <span className="font-mono text-[#475569] tabular-nums">
                {tiltDeg}° · <Tex expr={`a = ${demo.coeffA.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="hero-tilt-slider"
              type="range"
              min={0}
              max={90}
              step={1}
              value={tiltDeg}
              onChange={(e) => setTiltDeg(parseInt(e.target.value, 10))}
              className="studio-slider w-full"
            />
          </div>
        </div>
      </section>

      {/* 8-Module Curriculum */}
      <section className="pt-10 border-t border-[#D8E0EA]">
        <div className="max-w-[64ch] mb-6 space-y-1.5">
          <h2 className="font-display text-2xl font-semibold text-[#0F172A] tracking-tight">
            Eight-module curriculum
          </h2>
          <p className="text-sm text-[#475569]">
            Each module includes goals, prerequisites, a concise lesson, one worked proof,
            and six graded problems with three layered hints and a hidden solution.
          </p>
        </div>

        <div className="space-y-8">
          {CURRICULUM_STAGES.map((stage) => {
            const stageModules = CURRICULUM_MODULES.filter(
              (m) => m.stage === stage.id,
            );
            if (stageModules.length === 0) return null;
            return (
              <div key={stage.id} className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-[#E6ECF3] pb-2">
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    <span className="font-mono text-xs text-[#1D4ED8] mr-2">
                      {stage.partLabel}
                    </span>
                    {stage.title}
                  </h3>
                  <p className="text-xs text-[#64748B]">{stage.subtitle}</p>
                </div>

                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 ${
                    stageModules.length === 3
                      ? 'lg:grid-cols-3'
                      : stageModules.length === 1
                        ? 'sm:grid-cols-1 lg:grid-cols-1'
                        : 'lg:grid-cols-2'
                  } gap-4`}
                >
                  {stageModules.map((mod) => {
                    const solvedCount = solvedIds
                      ? mod.problems.filter((p) => solvedIds.has(p.id)).length
                      : 0;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => onSelectModule(mod.id)}
                        className="text-left bg-white border border-[#D8E0EA] hover:border-[#93C5FD] rounded-xl p-4 flex flex-col gap-2 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-center justify-between text-xs text-[#64748B]">
                          <span className="font-mono tabular-nums">
                            Module {mod.order}
                          </span>
                          <span
                            className={`tabular-nums ${
                              solvedCount > 0 ? 'font-medium text-[#047857]' : ''
                            }`}
                          >
                            {solvedCount > 0
                              ? `${solvedCount} / ${mod.problems.length} solved`
                              : `${mod.problems.length} problems`}
                          </span>
                        </div>
                        <h4 className="text-sm font-semibold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                          <MathText text={mod.title} />
                        </h4>
                        <p className="text-xs leading-relaxed text-[#475569] line-clamp-3">
                          <MathText text={mod.summary} />
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5 Guided Interactive Labs */}
      <section className="pt-10 border-t border-[#D8E0EA]">
        <div className="max-w-[64ch] mb-6 space-y-1.5">
          <h2 className="font-display text-2xl font-semibold text-[#0F172A] tracking-tight">
            Five guided interactive labs
          </h2>
          <p className="text-sm text-[#475569]">
            Ordered to match the curriculum. Every lab follows: predict → drag → explain → solve.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GUIDED_LABS.map((lab) => (
            <button
              key={lab.id}
              type="button"
              onClick={() => onSelectLab(lab.id)}
              className="text-left bg-white border border-[#D8E0EA] hover:border-[#93C5FD] rounded-xl p-4 flex flex-col gap-1.5 transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[#1D4ED8] tabular-nums">{lab.order}</span>
                <span className="text-[#64748B]">{lab.pairedWith}</span>
              </div>
              <h3 className="text-sm font-semibold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                <MathText text={lab.title} />
              </h3>
              <p className="text-xs leading-relaxed text-[#475569]">
                <MathText text={lab.summary} />
              </p>
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              setDeeperOpen(true);
              requestAnimationFrame(() => {
                document
                  .getElementById('home-go-deeper')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              });
            }}
            className="text-left bg-[#F8FAFC] border border-dashed border-[#CBD5E1] hover:border-[#93C5FD] rounded-xl p-4 flex flex-col justify-between gap-1.5 transition-colors cursor-pointer group"
          >
            <div className="text-xs font-mono text-[#64748B]">Optional</div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-[#334155] group-hover:text-[#1D4ED8] transition-colors inline-flex items-center gap-1.5">
                Sphere &amp; matrix labs
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </h3>
              <p className="text-xs leading-relaxed text-[#64748B]">
                Explore projective primers, Hermitian matrices, and the Riemann sphere.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Collapsible Go Deeper: Hermitian, PGL2, Sphere */}
      <section
        id="home-go-deeper"
        className="bg-[#F8FAFC] border border-[#D8E0EA] rounded-xl overflow-hidden scroll-mt-6"
      >
        <button
          type="button"
          onClick={() => setDeeperOpen((v) => !v)}
          aria-expanded={deeperOpen}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#F1F5F9] transition-colors"
        >
          <div>
            <div className="text-xs font-mono text-[#64748B]">Optional</div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              Go deeper: Hermitian matrices, <Tex expr="\mathrm{PGL}_2(\mathbb{C})" />, and the Riemann sphere
            </h2>
          </div>
          {deeperOpen ? (
            <ChevronDown className="w-4 h-4 text-[#475569] shrink-0" aria-hidden="true" />
          ) : (
            <ChevronRight className="w-4 h-4 text-[#475569] shrink-0" aria-hidden="true" />
          )}
        </button>

        {deeperOpen && (
          <div className="px-5 pb-6 pt-3 border-t border-[#E2E8F0] space-y-6">
            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-[#475569] uppercase tracking-wider">
                Projective primers (6 pages)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {BASIC_PAGES.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => onSelectBasic(b.id)}
                    className="text-left bg-white border border-[#D8E0EA] hover:border-[#93C5FD] rounded-lg p-3 space-y-1 transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-mono text-[#64748B]">{b.order}</div>
                    <div className="text-sm font-medium text-[#1D4ED8]">{b.navLabel}</div>
                    <div className="text-xs text-[#475569]">
                      <MathText text={b.oneLineIdea} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-[#475569] uppercase tracking-wider">
                Sphere &amp; matrix sections (5 sections)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MAJOR_SECTIONS.map((sec) => (
                  <div key={sec.id} className="bg-white border border-[#D8E0EA] rounded-lg p-4 space-y-2">
                    <div className="text-sm font-semibold text-[#0F172A]">
                      <span className="font-mono text-xs text-[#1D4ED8] mr-1.5">{sec.code}.</span>
                      {sec.title}
                    </div>
                    <ul className="divide-y divide-[#EDF2F7] text-xs">
                      {sec.subsections.map((sub) => (
                        <li key={sub.id}>
                          <button
                            type="button"
                            onClick={() => onSelectSubsection(sub.id)}
                            className="w-full py-1.5 flex items-center justify-between gap-2 text-left text-[#334155] hover:text-[#1D4ED8] cursor-pointer"
                          >
                            <span className="truncate">
                              <span className="font-mono text-[#64748B] mr-1.5">{sub.code}</span>
                              {sub.navLabel}
                            </span>
                            <span className="text-[#64748B] truncate max-w-[40%]">
                              {sub.olympiadExample.source}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
