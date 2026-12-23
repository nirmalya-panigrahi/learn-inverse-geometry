import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { c } from '../math/complex';
import { clineFromCircle, clineToGeometry } from '../math/hermitian';
import { applyPoleTiltToCline } from '../math/sphere';
import { BASIC_PAGES, type BasicId } from '../content/basics';
import { MAJOR_SECTIONS } from '../content/subsections';
import { MathText, Tex } from '../components/MathText';
import { RiemannSphereView } from '../components/RiemannSphereView';
import { ClineShape, PlaneGrid } from '../components/PlanePrimitives';

interface HomeHeroProps {
  onSelectBasic: (id: BasicId) => void;
  onSelectSubsection: (subsectionId: string) => void;
}

const MINI_VP = { width: 320, height: 120, halfSpan: 2.3 };

const BASIC_MINI_DIAGRAMS: Record<BasicId, React.ReactNode> = {
  'extended-plane': (
    <svg viewBox="0 0 120 60" className="w-full h-14" aria-hidden="true">
      <circle cx="60" cy="30" r="20" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.2" />
      <ellipse cx="60" cy="30" rx="20" ry="6.5" fill="none" stroke="#1D4ED8" strokeWidth="1.3" />
      <circle cx="60" cy="10" r="2.8" fill="#B45309" />
      <text x="67" y="13" fontSize="10" fill="#B45309" fontFamily="IBM Plex Mono, monospace">∞</text>
    </svg>
  ),
  clines: (
    <svg viewBox="0 0 120 60" className="w-full h-14" aria-hidden="true">
      <circle cx="38" cy="30" r="16" fill="#EFF6FF" fillOpacity="0.6" stroke="#1D4ED8" strokeWidth="1.6" />
      <line x1="74" y1="8" x2="96" y2="52" stroke="#B45309" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="58" y="34" fontSize="11" fill="#64748B" textAnchor="middle">↔</text>
    </svg>
  ),
  'hermitian-matrix': (
    <svg viewBox="0 0 120 60" className="w-full h-14" aria-hidden="true">
      <rect x="28" y="10" width="64" height="40" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
      <text x="45" y="27" fontSize="12" fill="#1D4ED8" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic">a</text>
      <text x="75" y="27" fontSize="12" fill="#BE123C" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic">b̄</text>
      <text x="45" y="43" fontSize="12" fill="#BE123C" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic">b</text>
      <text x="75" y="43" fontSize="12" fill="#047857" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic">c</text>
    </svg>
  ),
  'cross-ratio': (
    <svg viewBox="0 0 120 60" className="w-full h-14" aria-hidden="true">
      <circle cx="60" cy="30" r="19" fill="none" stroke="#047857" strokeWidth="1.5" />
      <circle cx="42" cy="24" r="3" fill="#1D4ED8" />
      <circle cx="61" cy="11" r="3" fill="#1D4ED8" />
      <circle cx="79" cy="29" r="3" fill="#1D4ED8" />
      <circle cx="60" cy="49" r="3" fill="#047857" />
    </svg>
  ),
  'mobius-vs-inversion': (
    <svg viewBox="0 0 120 60" className="w-full h-14" aria-hidden="true">
      <line x1="22" y1="44" x2="52" y2="18" stroke="#1D4ED8" strokeWidth="1.5" />
      <line x1="22" y1="44" x2="54" y2="44" stroke="#BE123C" strokeWidth="1.5" />
      <path d="M 38 44 A 16 16 0 0 0 34 34" fill="none" stroke="#047857" strokeWidth="1.6" />
      <line x1="98" y1="44" x2="68" y2="18" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="3 2" />
      <line x1="98" y1="44" x2="66" y2="44" stroke="#BE123C" strokeWidth="1.5" strokeDasharray="3 2" />
      <path d="M 82 44 A 16 16 0 0 1 86 34" fill="none" stroke="#BE123C" strokeWidth="1.6" />
    </svg>
  ),
  'coaxal-pencils': (
    <svg viewBox="0 0 120 60" className="w-full h-14" aria-hidden="true">
      <circle cx="44" cy="30" r="15" fill="none" stroke="#1D4ED8" strokeWidth="1.4" />
      <circle cx="76" cy="30" r="15" fill="none" stroke="#BE123C" strokeWidth="1.4" />
      <line x1="60" y1="8" x2="60" y2="52" stroke="#B45309" strokeWidth="1.6" strokeDasharray="3 2.5" />
    </svg>
  ),
};

export const HomeHero: React.FC<HomeHeroProps> = ({
  onSelectBasic,
  onSelectSubsection,
}) => {
  const [tiltDeg, setTiltDeg] = useState(0);
  const [yaw, setYaw] = useState(0.55);
  const [pitch, setPitch] = useState(0.32);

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
          <div className="text-xs font-medium text-[#64748B]">
            <span>Visual Primer</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <MathText text="Inverse geometry" />
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#0F172A] tracking-tight leading-[1.08]">
            Circles and lines are the same shape.
          </h1>

          <p className="text-base leading-[1.7] text-[#334155] max-w-[54ch]">
            Start slow with six bite-sized visual lessons, then step into five structured
            Olympiad sections—each broken into focused subsections with real worked examples.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onSelectBasic('extended-plane')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              Start the basics
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onSelectSubsection('cr-reality')}
              className="text-sm font-medium text-[#334155] hover:text-[#0F172A] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#0F172A] transition-colors whitespace-nowrap py-2 cursor-pointer"
            >
              Jump to Section 1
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

      {/* 6 Dedicated Basics Pages */}
      <section className="pt-10 border-t border-[#D8E0EA]">
        <div className="max-w-[60ch] mb-6 space-y-1.5">
          <h2 className="font-display text-2xl font-semibold text-[#0F172A] tracking-tight">
            Six dedicated basics pages
          </h2>
          <p className="text-sm text-[#475569]">
            Click any card to open a calm, single-idea lesson with its own interactive graphic.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BASIC_PAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectBasic(item.id)}
              className="text-left bg-white border border-[#D8E0EA] hover:border-[#93C5FD] rounded-xl p-4 flex flex-col gap-2.5 transition-colors cursor-pointer group"
            >
              <div className="bg-[#F8FAFC] rounded-lg px-3 py-1.5">
                {BASIC_MINI_DIAGRAMS[item.id]}
              </div>
              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span className="font-mono tabular-nums">{item.order}</span>
                <span className="text-[#1D4ED8] opacity-80 group-hover:opacity-100">Open lesson →</span>
              </div>
              <h3 className="text-sm font-semibold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                {item.navLabel}
              </h3>
              <p className="text-xs leading-relaxed text-[#475569]">
                <MathText text={item.oneLineIdea} />
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* 5 Major Sections & Subsection Index */}
      <section className="pt-10 border-t border-[#D8E0EA]">
        <div className="mb-6 space-y-1">
          <h2 className="font-display text-2xl font-semibold text-[#0F172A] tracking-tight">
            Sections, subsections &amp; Olympiad examples
          </h2>
          <p className="text-sm text-[#475569]">
            Every subsection pairs an interactive diagram with a classic worked Olympiad problem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MAJOR_SECTIONS.map((sec) => (
            <div key={sec.id} className="bg-white border border-[#D8E0EA] rounded-xl p-5 space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">{sec.code}.</span>
                <h3 className="text-base font-semibold text-[#0F172A]">{sec.title}</h3>
              </div>
              <ul className="divide-y divide-[#EDF2F7] text-sm">
                {sec.subsections.map((sub) => (
                  <li key={sub.id}>
                    <button
                      type="button"
                      onClick={() => onSelectSubsection(sub.id)}
                      className="w-full py-2.5 flex items-center justify-between gap-3 text-left text-[#334155] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-[11px] text-[#64748B] tabular-nums shrink-0">
                          {sub.code}
                        </span>
                        <span className="truncate font-medium">{sub.navLabel}</span>
                      </span>
                      <span className="text-xs text-[#64748B] truncate max-w-[45%]">
                        {sub.olympiadExample.source}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
