import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { c, crossRatio, formatComplexTex, formatNum } from '../math/complex';
import { clineFromCircle, clineToGeometry, formatHermitianTex } from '../math/hermitian';
import { applyPoleTiltToCline, stereographicLift } from '../math/sphere';
import type { BasicId, BasicPageContent } from '../content/basics';
import type { SectionId } from '../content/theorems';
import { ControlSlider } from '../components/ControlSlider';
import { MathText, Tex } from '../components/MathText';
import { ClineShape, PlaneGrid, PointHandle } from '../components/PlanePrimitives';
import { RiemannSphereView } from '../components/RiemannSphereView';

interface BasicConceptPageProps {
  page: BasicPageContent;
  onSelectBasic: (id: BasicId) => void;
  onStartSection: (sectionId: SectionId) => void;
}

const DEMO_VP = { width: 420, height: 270, halfSpan: 2.35 };

export const BasicConceptPage: React.FC<BasicConceptPageProps> = ({
  page,
  onSelectBasic,
  onStartSection,
}) => {
  const [yaw, setYaw] = useState(0.55);
  const [pitch, setPitch] = useState(0.32);

  // Local interactive parameters for each gentle beginner demo
  const [distR, setDistR] = useState(1.2);
  const [tiltDeg, setTiltDeg] = useState(35);
  const [matA, setMatA] = useState(1.0);
  const [crAngleDeg, setCrAngleDeg] = useState(25);
  const [crOffset, setCrOffset] = useState(0.0);
  const [flipMode, setFlipMode] = useState<'mobius' | 'inversion'>('mobius');
  const [mixLambda, setMixLambda] = useState(0.2);

  const hermitianDemo = useMemo(() => {
    const H = { a: matA, b: c(-0.35, 0.15), c: -0.95 };
    const geom = clineToGeometry(H);
    return { H, geom };
  }, [matA]);

  const clinesDemo = useMemo(() => {
    const base = clineFromCircle(c(0, 0), 1, 1);
    const tilted = applyPoleTiltToCline(base, (tiltDeg * Math.PI) / 180);
    const geom = clineToGeometry(tilted);
    return { tilted, isLine: geom.kind === 'line' };
  }, [tiltDeg]);

  const crDemo = useMemo(() => {
    const z1 = c(-1.1, 0);
    const z2 = c(0, 1.1);
    const z3 = c(1.1, 0);
    const rad = (crAngleDeg * Math.PI) / 180;
    const z4 = c((1.1 + crOffset) * Math.sin(rad), -(1.1 + crOffset) * Math.cos(rad));
    const cr = crossRatio(z1, z2, z3, z4);
    const unit = clineFromCircle(c(0, 0), 1.1, 1);
    return { z1, z2, z3, z4, cr, unit };
  }, [crAngleDeg, crOffset]);

  const pencilDemo = useMemo(() => {
    const H1 = clineFromCircle(c(-0.75, 0), 1.0, 1);
    const H2 = clineFromCircle(c(0.75, 0), 0.9, 1);
    const mix = {
      a: (1 - mixLambda) * H1.a + mixLambda * H2.a,
      b: c((1 - mixLambda) * H1.b.re + mixLambda * H2.b.re, 0),
      c: (1 - mixLambda) * H1.c + mixLambda * H2.c,
    };
    const isLine = Math.abs(mix.a) < 0.06;
    return { H1, H2, mix, isLine };
  }, [mixLambda]);

  const renderInteractiveDemo = () => {
    switch (page.id) {
      case 'extended-plane': {
        const z = c(distR * 0.85, distR * 0.52);
        const v = stereographicLift(z);
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#D8E0EA] border border-[#D8E0EA] rounded-xl overflow-hidden bg-white">
              <div className="h-[250px] bg-[#F8FAFC]">
                <RiemannSphereView
                  clines={[]}
                  points={[{ point: z, label: 'z', color: 'primary' }]}
                  yaw={yaw}
                  pitch={pitch}
                  onRotate={(y, p) => {
                    setYaw(y);
                    setPitch(Math.max(-1.2, Math.min(1.2, p)));
                  }}
                />
              </div>
              <div className="h-[250px] flex items-center justify-center p-2">
                <svg viewBox={`0 0 ${DEMO_VP.width} ${DEMO_VP.height}`} className="w-full h-full">
                  <PlaneGrid vp={DEMO_VP} />
                  <PointHandle point={z} label="z" vp={DEMO_VP} color="primary" />
                </svg>
              </div>
            </div>
            <ControlSlider
              id="basic-dist-r"
              label="Distance |z| from 0"
              value={distR}
              min={0.1}
              max={6}
              step={0.1}
              readout={`${distR.toFixed(1)}  (sphere z = ${formatNum(v.z, 2)})`}
              onChange={setDistR}
            />
          </div>
        );
      }

      case 'clines':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#D8E0EA] border border-[#D8E0EA] rounded-xl overflow-hidden bg-white">
              <div className="h-[250px] bg-[#F8FAFC]">
                <RiemannSphereView
                  clines={[
                    {
                      cline: clinesDemo.tilted,
                      color: clinesDemo.isLine ? 'amber' : 'primary',
                      showPlane: true,
                      strokeWidth: 2.5,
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
                />
              </div>
              <div className="h-[250px] flex items-center justify-center p-2 relative">
                <svg viewBox={`0 0 ${DEMO_VP.width} ${DEMO_VP.height}`} className="w-full h-full">
                  <PlaneGrid vp={DEMO_VP} showUnitCircle={false} />
                  <ClineShape
                    cline={clinesDemo.tilted}
                    vp={DEMO_VP}
                    color={clinesDemo.isLine ? 'amber' : 'primary'}
                    strokeWidth={2.4}
                  />
                </svg>
                <span className="absolute top-3 right-3 text-xs font-medium text-[#475569]">
                  {clinesDemo.isLine ? 'Line (passes through ∞)' : 'Circle (misses ∞)'}
                </span>
              </div>
            </div>
            <ControlSlider
              id="basic-tilt-deg"
              label="Tilt toward North Pole"
              value={tiltDeg}
              min={0}
              max={90}
              step={1}
              readout={`${tiltDeg}°`}
              onChange={setTiltDeg}
            />
          </div>
        );

      case 'hermitian-matrix':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 border border-[#D8E0EA] rounded-xl overflow-hidden bg-white">
              <div className="md:col-span-7 h-[250px] border-b md:border-b-0 md:border-r border-[#E6ECF3] p-2">
                <svg viewBox={`0 0 ${DEMO_VP.width} ${DEMO_VP.height}`} className="w-full h-full">
                  <PlaneGrid vp={DEMO_VP} showUnitCircle={false} />
                  <ClineShape
                    cline={hermitianDemo.H}
                    vp={DEMO_VP}
                    color={hermitianDemo.geom.kind === 'line' ? 'amber' : 'primary'}
                    strokeWidth={2.5}
                  />
                </svg>
              </div>
              <div className="md:col-span-5 p-5 bg-[#F8FAFC] flex flex-col justify-center gap-3">
                <div className="text-xs font-medium text-[#64748B]">Live Hermitian matrix</div>
                <div className="text-base text-[#0F172A]">
                  <Tex expr={formatHermitianTex(hermitianDemo.H)} display />
                </div>
                <div className="text-xs text-[#334155] border-t border-[#E2E8F0] pt-3">
                  Shape:{' '}
                  <strong className="font-semibold text-[#0F172A]">
                    {hermitianDemo.geom.kind === 'line'
                      ? 'Straight line (a = 0)'
                      : 'Euclidean circle (a ≠ 0)'}
                  </strong>
                </div>
              </div>
            </div>
            <ControlSlider
              id="basic-mat-a"
              label="Leading coefficient a"
              value={matA}
              min={0}
              max={1.6}
              step={0.05}
              readout={matA.toFixed(2)}
              onChange={setMatA}
            />
          </div>
        );

      case 'cross-ratio':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 border border-[#D8E0EA] rounded-xl overflow-hidden bg-white">
              <div className="md:col-span-7 h-[250px] border-b md:border-b-0 md:border-r border-[#E6ECF3] p-2">
                <svg viewBox={`0 0 ${DEMO_VP.width} ${DEMO_VP.height}`} className="w-full h-full">
                  <PlaneGrid vp={DEMO_VP} showUnitCircle={false} />
                  <ClineShape
                    cline={crDemo.unit}
                    vp={DEMO_VP}
                    color={crDemo.cr.isReal ? 'emerald' : 'primary'}
                    strokeWidth={2}
                  />
                  <PointHandle point={crDemo.z1} label="z₁" vp={DEMO_VP} color="primary" offset={{ dx: -20, dy: -8 }} />
                  <PointHandle point={crDemo.z2} label="z₂" vp={DEMO_VP} color="primary" offset={{ dx: 8, dy: -10 }} />
                  <PointHandle point={crDemo.z3} label="z₃" vp={DEMO_VP} color="primary" offset={{ dx: 8, dy: -8 }} />
                  <PointHandle
                    point={crDemo.z4}
                    label="z₄"
                    vp={DEMO_VP}
                    color={crDemo.cr.isReal ? 'emerald' : 'crimson'}
                    ring
                  />
                </svg>
              </div>
              <div className="md:col-span-5 p-5 bg-[#F8FAFC] flex flex-col justify-center gap-3 text-sm">
                <div className="text-xs font-medium text-[#64748B]">Cross-ratio value</div>
                <div className="text-[#0F172A]">
                  <Tex expr={`\\lambda = ${formatComplexTex(crDemo.cr.value, 2)}`} />
                </div>
                <div
                  className={`text-xs font-semibold ${
                    crDemo.cr.isReal ? 'text-[#047857]' : 'text-[#BE123C]'
                  }`}
                >
                  {crDemo.cr.isReal
                    ? '✓ Real number → all 4 points share the circle!'
                    : '× Has imaginary part → z₄ is off the circle.'}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ControlSlider
                id="basic-cr-offset"
                label="Push z₄ off the circle"
                value={crOffset}
                min={-0.6}
                max={0.8}
                step={0.05}
                readout={crOffset.toFixed(2)}
                onChange={setCrOffset}
              />
              <ControlSlider
                id="basic-cr-angle"
                label="Slide z₄ along arc"
                value={crAngleDeg}
                min={-40}
                max={40}
                step={2}
                readout={`${crAngleDeg}°`}
                onChange={setCrAngleDeg}
              />
            </div>
          </div>
        );

      case 'mobius-vs-inversion':
        return (
          <div className="space-y-4">
            <div className="border border-[#D8E0EA] rounded-xl bg-white p-6 flex flex-col items-center gap-4">
              <svg viewBox="0 0 360 150" className="w-full max-w-[380px] h-[150px]" aria-label="Angle orientation comparison diagram">
                {/* Original angle */}
                <g transform="translate(85, 95)">
                  <line x1="0" y1="0" x2="62" y2="0" stroke="#BE123C" strokeWidth="2.4" />
                  <line x1="0" y1="0" x2="42" y2="-48" stroke="#1D4ED8" strokeWidth="2.4" />
                  <path d="M 32 0 A 32 32 0 0 0 21 -24" fill="#047857" fillOpacity="0.16" stroke="#047857" strokeWidth="2" />
                  <text x="38" y="-12" fontSize="11" fill="#047857" fontFamily="IBM Plex Mono, monospace" fontWeight="600">+49°</text>
                  <text x="0" y="28" fontSize="11" fill="#475569" textAnchor="middle">Original</text>
                </g>

                <text x="180" y="88" fontSize="18" fill="#94A3B8" textAnchor="middle">→</text>

                {/* Transformed angle */}
                <g transform="translate(255, 95)">
                  {flipMode === 'mobius' ? (
                    <>
                      <line x1="0" y1="0" x2="55" y2="-28" stroke="#BE123C" strokeWidth="2.4" strokeDasharray="4 3" />
                      <line x1="0" y1="0" x2="12" y2="-62" stroke="#1D4ED8" strokeWidth="2.4" strokeDasharray="4 3" />
                      <path d="M 28 -14 A 32 32 0 0 0 6 -31" fill="#047857" fillOpacity="0.16" stroke="#047857" strokeWidth="2" />
                      <text x="28" y="-34" fontSize="11" fill="#047857" fontFamily="IBM Plex Mono, monospace" fontWeight="600">+49°</text>
                      <text x="18" y="28" fontSize="11" fill="#047857" textAnchor="middle">Same turn</text>
                    </>
                  ) : (
                    <>
                      <line x1="0" y1="0" x2="62" y2="0" stroke="#BE123C" strokeWidth="2.4" strokeDasharray="4 3" />
                      <line x1="0" y1="0" x2="42" y2="44" stroke="#1D4ED8" strokeWidth="2.4" strokeDasharray="4 3" />
                      <path d="M 32 0 A 32 32 0 0 1 21 23" fill="#BE123C" fillOpacity="0.16" stroke="#BE123C" strokeWidth="2" />
                      <text x="40" y="18" fontSize="11" fill="#BE123C" fontFamily="IBM Plex Mono, monospace" fontWeight="600">−49°</text>
                      <text x="18" y="-26" fontSize="11" fill="#BE123C" textAnchor="middle">Mirrored turn</text>
                    </>
                  )}
                </g>
              </svg>

              <div className="inline-flex items-center gap-1 p-1 bg-[#E6ECF3] rounded-lg">
                <button
                  type="button"
                  onClick={() => setFlipMode('mobius')}
                  className={`px-4 py-2 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                    flipMode === 'mobius' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#475569]'
                  }`}
                >
                  Möbius map (+θ)
                </button>
                <button
                  type="button"
                  onClick={() => setFlipMode('inversion')}
                  className={`px-4 py-2 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                    flipMode === 'inversion' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#475569]'
                  }`}
                >
                  Inversion (−θ)
                </button>
              </div>
            </div>
          </div>
        );

      case 'coaxal-pencils':
        return (
          <div className="space-y-4">
            <div className="border border-[#D8E0EA] rounded-xl overflow-hidden bg-white h-[260px] relative p-2">
              <svg viewBox={`0 0 ${DEMO_VP.width} ${DEMO_VP.height}`} className="w-full h-full">
                <PlaneGrid vp={DEMO_VP} showUnitCircle={false} />
                <ClineShape cline={pencilDemo.H1} vp={DEMO_VP} color="primary" strokeWidth={1.6} opacity={0.45} />
                <ClineShape cline={pencilDemo.H2} vp={DEMO_VP} color="crimson" strokeWidth={1.6} opacity={0.45} />
                <ClineShape
                  cline={pencilDemo.mix}
                  vp={DEMO_VP}
                  color={pencilDemo.isLine ? 'amber' : 'emerald'}
                  strokeWidth={2.8}
                />
              </svg>
              <span className="absolute top-3 right-3 text-xs font-medium text-[#475569]">
                {pencilDemo.isLine ? 'Radical axis (λ = 0.5)' : 'Blended circle H(λ)'}
              </span>
            </div>
            <ControlSlider
              id="basic-pencil-mix"
              label="\text{Blend parameter }\lambda"
              isMathLabel
              value={mixLambda}
              min={0}
              max={1}
              step={0.05}
              readout={mixLambda.toFixed(2)}
              onChange={setMixLambda}
            />
          </div>
        );
    }
  };

  return (
    <div className="max-w-[900px] space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="text-xs text-[#64748B]">
          <span>Basics</span>
          <span aria-hidden="true" className="mx-1.5">·</span>
          <span className="font-mono tabular-nums">{page.order}</span>
          <span aria-hidden="true" className="mx-1.5">·</span>
          <Tex expr={page.symbolTex} />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A] tracking-tight">
          {page.title}
        </h1>
        <p className="text-base text-[#334155] leading-relaxed">
          <MathText text={page.oneLineIdea} />
        </p>
      </div>

      {/* Focused single interactive graphic */}
      <div className="space-y-2">
        {renderInteractiveDemo()}
        <p className="text-xs text-[#64748B]">
          <MathText text={page.tryItPrompt} />
        </p>
      </div>

      {/* Gentle plain-English explanation */}
      <div className="space-y-4 pt-6 border-t border-[#D8E0EA] text-[15.5px] leading-[1.75] text-[#1E293B] max-w-[70ch]">
        {page.explanation.map((para, idx) => (
          <p key={idx}>
            <MathText text={para} />
          </p>
        ))}
      </div>

      {/* Key takeaway */}
      <div className="bg-white border border-[#D8E0EA] rounded-xl px-5 py-4 text-sm text-[#0F172A]">
        <span className="font-semibold text-[#1D4ED8]">Remember: </span>
        <MathText text={page.keyTakeaway} />
      </div>

      {/* Next step navigation */}
      <div className="pt-2 flex justify-end">
        {page.nextBasicId ? (
          <button
            type="button"
            onClick={() => onSelectBasic(page.nextBasicId!)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors cursor-pointer min-h-[42px]"
          >
            Next basic idea
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onStartSection(page.jumpSectionId ?? 'cline-cross-ratio')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors cursor-pointer min-h-[42px]"
          >
            Open Section 1: Clines &amp; Cross-Ratio
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
};
