import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { c } from '../math/complex';
import { clineFromCircle, clineToGeometry } from '../math/hermitian';
import { applyPoleTiltToCline } from '../math/sphere';
import { SECTIONS, type SectionId } from '../content/theorems';
import { MathText, Tex } from '../components/MathText';
import { RiemannSphereView } from '../components/RiemannSphereView';
import { ClineShape, PlaneGrid } from '../components/PlanePrimitives';

interface HomeHeroProps {
  onStartSection: (sectionId: SectionId) => void;
}

const MINI_VP = { width: 320, height: 128, halfSpan: 2.3 };

interface GlossaryItem {
  symbolTex: string;
  title: string;
  plain: string;
  diagram: React.ReactNode;
}

const GLOSSARY: GlossaryItem[] = [
  {
    symbolTex: '\\widehat{\\mathbb{C}} = \\mathbb{C} \\cup \\{\\infty\\}',
    title: 'Extended Complex Plane',
    plain:
      'Think of wrapping the flat number plane onto a globe. Every finite number sits somewhere on the surface, and one single point at the North Pole stands for $\\infty$.',
    diagram: (
      <svg viewBox="0 0 120 64" className="w-full h-16" aria-hidden="true">
        <circle cx="60" cy="32" r="22" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.2" />
        <ellipse cx="60" cy="32" rx="22" ry="7" fill="none" stroke="#1D4ED8" strokeWidth="1.3" />
        <circle cx="60" cy="10" r="3" fill="#B45309" />
        <text x="68" y="13" fontSize="10" fill="#B45309" fontFamily="IBM Plex Mono, monospace">∞</text>
        <circle cx="60" cy="54" r="2.2" fill="#475569" />
        <text x="67" y="57" fontSize="9" fill="#475569" fontFamily="IBM Plex Mono, monospace">0</text>
      </svg>
    ),
  },
  {
    symbolTex: '\\text{Cline}',
    title: 'Circle or Line (One Object)',
    plain:
      'A straight line is just a circle so big that it passes through $\\infty$. Calling both a “cline” removes special cases whenever a figure stretches to infinity.',
    diagram: (
      <svg viewBox="0 0 120 64" className="w-full h-16" aria-hidden="true">
        <circle cx="38" cy="32" r="18" fill="#EFF6FF" fillOpacity="0.6" stroke="#1D4ED8" strokeWidth="1.6" />
        <line x1="72" y1="10" x2="96" y2="54" stroke="#B45309" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x="58" y="36" fontSize="11" fill="#64748B" textAnchor="middle">↔</text>
        <circle cx="96" cy="54" r="2.4" fill="#B45309" />
      </svg>
    ),
  },
  {
    symbolTex: 'H \\in \\operatorname{Herm}_2(\\mathbb{C})',
    title: 'Hermitian Matrix Equation',
    plain:
      'Every cline obeys $a|z|^2 + bz + \\bar{b}\\bar{z} + c = 0$. When $a \\neq 0$ you get a circle; the moment $a = 0$ it turns into a line. No division by zero ever happens.',
    diagram: (
      <svg viewBox="0 0 120 64" className="w-full h-16" aria-hidden="true">
        <rect x="26" y="12" width="68" height="40" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="45" y="29" fontSize="12" fill="#1D4ED8" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic">a</text>
        <text x="75" y="29" fontSize="12" fill="#BE123C" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic">b̄</text>
        <text x="45" y="45" fontSize="12" fill="#BE123C" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic">b</text>
        <text x="75" y="45" fontSize="12" fill="#047857" textAnchor="middle" fontFamily="Fraunces, serif" fontStyle="italic">c</text>
      </svg>
    ),
  },
  {
    symbolTex: '(z_1, z_2; z_3, z_4)',
    title: 'Cross-Ratio (4-Point Test)',
    plain:
      'A single number built from four points. It has no imaginary part ($\\lambda \\in \\mathbb{R}$) if and only if all four points sit on the same circle or line.',
    diagram: (
      <svg viewBox="0 0 120 64" className="w-full h-16" aria-hidden="true">
        <circle cx="60" cy="32" r="21" fill="none" stroke="#047857" strokeWidth="1.5" />
        <circle cx="40" cy="25" r="3.2" fill="#1D4ED8" />
        <circle cx="62" cy="11" r="3.2" fill="#1D4ED8" />
        <circle cx="81" cy="31" r="3.2" fill="#1D4ED8" />
        <circle cx="60" cy="53" r="3.2" fill="#047857" />
        <line x1="40" y1="25" x2="81" y2="31" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="62" y1="11" x2="60" y2="53" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 2" />
      </svg>
    ),
  },
  {
    symbolTex: '\\text{Möbius vs. Inversion}',
    title: 'Angle-Preserving Moves',
    plain:
      'Both preserve the size of every angle $|\\theta|$. Möbius maps preserve clockwise/counterclockwise direction; inversions mirror angles ($\\theta \\mapsto -\\theta$).',
    diagram: (
      <svg viewBox="0 0 120 64" className="w-full h-16" aria-hidden="true">
        <line x1="20" y1="46" x2="54" y2="20" stroke="#1D4ED8" strokeWidth="1.5" />
        <line x1="20" y1="46" x2="56" y2="46" stroke="#BE123C" strokeWidth="1.5" />
        <path d="M 38 46 A 18 18 0 0 0 34 35" fill="none" stroke="#047857" strokeWidth="1.6" />
        <line x1="100" y1="46" x2="66" y2="20" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="100" y1="46" x2="64" y2="46" stroke="#BE123C" strokeWidth="1.5" strokeDasharray="3 2" />
        <path d="M 82 46 A 18 18 0 0 1 86 35" fill="none" stroke="#BE123C" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    symbolTex: 'H(\\lambda) = (1-\\lambda)H_1 + \\lambda H_2',
    title: 'Coaxal Pencil & Radical Axis',
    plain:
      'Blending two circles creates a smooth family (pencil): intersecting at 2 points, tangent at 1, or nested around 2 limiting points. Its straight member is the radical axis.',
    diagram: (
      <svg viewBox="0 0 120 64" className="w-full h-16" aria-hidden="true">
        <circle cx="44" cy="32" r="16" fill="none" stroke="#1D4ED8" strokeWidth="1.4" />
        <circle cx="76" cy="32" r="16" fill="none" stroke="#BE123C" strokeWidth="1.4" />
        <circle cx="52" cy="32" r="12" fill="none" stroke="#64748B" strokeWidth="1" opacity="0.5" />
        <line x1="60" y1="8" x2="60" y2="56" stroke="#B45309" strokeWidth="1.6" strokeDasharray="3 2.5" />
      </svg>
    ),
  },
];

const ROADMAP_SUMMARIES: Record<SectionId, string> = {
  'cline-cross-ratio':
    'Test whether four points share a circle or line, and compare Möbius maps against inversions.',
  'orthogonality-coaxal-pencils':
    'Explore families of circles, radical axes through infinity, and closed Steiner chains.',
  'inversion-reductions-symmetry':
    'Reflect points across any circle and watch it smoothly become ordinary mirror reflection.',
  'mobius-conjugacy-fixed-points':
    'See how every Möbius map reduces to a rotation, scaling, spiral, or translation.',
  'olympiad-configuration-engines':
    'Lift a 6-circle Miquel configuration onto a sphere where circles turn into flat planes.',
};

export const HomeHero: React.FC<HomeHeroProps> = ({ onStartSection }) => {
  const [tiltDeg, setTiltDeg] = useState(0);
  const [yaw, setYaw] = useState(0.55);
  const [pitch, setPitch] = useState(0.32);

  const demo = useMemo(() => {
    const phi = (tiltDeg * Math.PI) / 180;
    const baseCircle = clineFromCircle(c(0, 0), 1.0, 1);
    const tilted = applyPoleTiltToCline(baseCircle, phi);
    const geom = clineToGeometry(tilted);
    const isLine = geom.kind === 'line';
    return { tilted, isLine, coeffA: tilted.a };
  }, [tiltDeg]);

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-2">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <div className="text-xs font-medium text-[#64748B]">
            <span>Visual Primer</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <MathText text="Inversive &amp; Möbius Geometry" />
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#0F172A] tracking-tight leading-[1.08]">
            Circles and lines are the same shape.
          </h1>

          <p className="text-base leading-[1.7] text-[#334155] max-w-[54ch]">
            Inversive geometry looks intimidating because it mixes unfamiliar words like{' '}
            <em>Hermitian matrix</em>, <em>cross-ratio</em>, and <em>coaxal pencil</em>. Behind
            every word is one simple picture: a flat plane wrapped onto a sphere{' '}
            <Tex expr="\mathbb{S}^2" /> where a circle passing through the North Pole{' '}
            <Tex expr="\infty" /> unrolls into a straight line.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onStartSection('cline-cross-ratio')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              Start with Clines
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href="#glossary"
              className="text-sm font-medium text-[#334155] hover:text-[#0F172A] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#0F172A] transition-colors whitespace-nowrap py-2"
            >
              Learn the basic terms
            </a>
          </div>
        </div>

        {/* Interactive Mini Demo */}
        <div className="lg:col-span-6 bg-white border border-[#D8E0EA] rounded-2xl overflow-hidden flex flex-col">
          <div className="h-[250px] sm:h-[270px] border-b border-[#E6ECF3] bg-[#F8FAFC] relative">
            <RiemannSphereView
              clines={[{ cline: demo.tilted, color: demo.isLine ? 'amber' : 'primary', strokeWidth: 2.6, showPlane: true }]}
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

          <div className="h-[120px] border-b border-[#E6ECF3] bg-white relative flex items-center justify-center px-4">
            <svg viewBox={`0 0 ${MINI_VP.width} ${MINI_VP.height}`} className="w-full h-full max-w-[380px]" aria-label="Flat plane projection of the tilted circle">
              <PlaneGrid vp={MINI_VP} showUnitCircle={false} />
              <ClineShape cline={demo.tilted} vp={MINI_VP} color={demo.isLine ? 'amber' : 'primary'} strokeWidth={2.4} />
            </svg>
            <span
              className={`absolute top-2.5 right-3 text-xs font-medium ${
                demo.isLine ? 'text-[#92400E]' : 'text-[#1D4ED8]'
              }`}
            >
              {demo.isLine ? 'Flat view: Line (a = 0)' : 'Flat view: Circle (a ≠ 0)'}
            </span>
          </div>

          <div className="px-5 py-4 bg-[#F8FAFC] flex flex-col gap-2">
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
            <div className="flex items-center justify-between text-[11px] text-[#64748B]">
              <span>0° (unit circle)</span>
              <span>90° (touches North Pole → straight line!)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Vocabulary / Visual Glossary */}
      <section id="glossary" className="pt-12 border-t border-[#D8E0EA] scroll-mt-20">
        <div className="max-w-[60ch] mb-8 space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A] tracking-tight">
            Six terms you need before diving in
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            Every lab in this studio reuses the same small vocabulary. Read these once at a
            glance—no prior college algebra required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {GLOSSARY.map((item) => (
            <article key={item.title} className="flex flex-col gap-3">
              <div className="bg-white border border-[#E2E8F0] rounded-xl px-4 py-2">
                {item.diagram}
              </div>
              <div className="text-xs text-[#1D4ED8] font-medium pt-0.5">
                <Tex expr={item.symbolTex} />
              </div>
              <h3 className="text-base font-semibold text-[#0F172A] leading-snug">
                {item.title}
              </h3>
              <p className="text-sm leading-[1.65] text-[#475569]">
                <MathText text={item.plain} />
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* How to use the studio */}
      <section className="pt-12 border-t border-[#D8E0EA]">
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0F172A] mb-6">
          How each interactive page works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-1.5">
            <div className="text-xs font-mono text-[#1D4ED8] tabular-nums">01</div>
            <h3 className="text-sm font-semibold text-[#0F172A]">Drag points on the plane</h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Grab any solid dot on the grid to move points or circle centers. The math updates
              live without refreshing.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="text-xs font-mono text-[#1D4ED8] tabular-nums">02</div>
            <h3 className="text-sm font-semibold text-[#0F172A]">Peek at the sphere &amp; matrix</h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Use <strong className="font-medium text-[#0F172A]">Split / Sphere</strong> to see
              every circle lifted into 3D, and click{' '}
              <strong className="font-medium text-[#0F172A]">Matrix</strong> to inspect its exact{' '}
              <Tex expr="2\times 2" /> equation.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="text-xs font-mono text-[#B45309] tabular-nums">03</div>
            <h3 className="text-sm font-semibold text-[#0F172A]">Scrub the degenerate limit</h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Slide the amber <strong className="font-medium text-[#92400E]">Degenerate limit</strong>{' '}
              bar to push points to <Tex expr="\infty" />, tangency, or overlap so you see why
              each theorem’s condition matters.
            </p>
          </div>
        </div>
      </section>

      {/* Guided Section Index */}
      <section className="pt-12 border-t border-[#D8E0EA]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0F172A]">
            Suggested learning path
          </h2>
          <span className="text-xs text-[#64748B]">Start at 01 and work forward</span>
        </div>

        <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
          {SECTIONS.map((sec, idx) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => onStartSection(sec.id)}
              className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left hover:bg-white/70 transition-colors px-2 -mx-2 rounded-lg cursor-pointer group"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                <span className="font-mono text-xs text-[#64748B] tabular-nums w-6 shrink-0">
                  0{idx + 1}
                </span>
                <div className="space-y-0.5">
                  <div className="text-sm sm:text-base font-semibold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                    {sec.title}
                  </div>
                  <div className="text-xs sm:text-sm text-[#475569]">
                    {ROADMAP_SUMMARIES[sec.id]}
                  </div>
                </div>
              </div>
              <ArrowRight
                className="w-4 h-4 text-[#94A3B8] group-hover:text-[#1D4ED8] group-hover:translate-x-0.5 transition-all shrink-0"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
