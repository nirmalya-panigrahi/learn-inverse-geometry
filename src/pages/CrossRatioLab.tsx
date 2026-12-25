import React, { useMemo, useRef, useState } from 'react';
import {
  c,
  cDiv,
  cSub,
  crossRatio,
  formatComplexTex,
  formatNum,
  solveForZ4FromCrossRatio,
  type Complex,
} from '../math/complex';
import { clineThroughThreePoints } from '../math/hermitian';
import { applyPoleTiltToCline, applyPoleTiltToPoint } from '../math/sphere';
import { useSvgDrag, worldToScreen } from '../hooks/useSvgDrag';
import { ControlSlider } from '../components/ControlSlider';
import { MathText, Tex } from '../components/MathText';
import {
  ClineShape,
  DEFAULT_VP,
  PlaneGrid,
  PointHandle,
} from '../components/PlanePrimitives';
import { StageLayout } from '../components/StageLayout';
import type { StudioGlobalState } from '../hooks/useStudioState';

interface Props {
  studio: StudioGlobalState;
  onViewMode: (m: StudioGlobalState['viewMode']) => void;
  onPoleTilt: (phi: number) => void;
  onToggleOrientation: () => void;
  onToggleHermitian: () => void;
  onRotateSphere: (yaw: number, pitch: number) => void;
  onDegenerate: (v: number) => void;
  onReset: () => void;
  degenerateLabel: string;
}

type PtKey = 'z1' | 'z2' | 'z3' | 'z4';

const INITIAL_PTS: Record<PtKey, Complex> = {
  z1: c(-1.4, -0.3),
  z2: c(0.1, 1.35),
  z3: c(1.5, -0.1),
  z4: c(0.25, -1.3),
};

function mapRealToAxisPct(val: number): number {
  // Smooth monotonic map (-inf, inf) -> (4%, 96%) with -1 at ~25%, 0 at 50%, 1 at ~75%
  const clamped = 50 + (Math.atan(val) / (Math.PI / 2)) * 46;
  return Math.max(4, Math.min(96, clamped));
}

export const CrossRatioLab: React.FC<Props> = (props) => {
  const { studio, onReset, onDegenerate } = props;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [pts, setPts] = useState<Record<PtKey, Complex>>(INITIAL_PTS);
  const [harmonicT, setHarmonicT] = useState<number>(-1);
  const [snapToCline, setSnapToCline] = useState<boolean>(false);
  const [showPlanes, setShowPlanes] = useState<boolean>(true);
  const [coincideMode, setCoincideMode] = useState<boolean>(false);

  const drag = useSvgDrag<PtKey>(svgRef, DEFAULT_VP, (key, pos) => {
    if (key === 'z4') setSnapToCline(false);
    if (key === 'z1' || key === 'z2') setCoincideMode(false);
    setPts((prev) => ({ ...prev, [key]: pos }));
  });

  // Compute effective points incorporating degenerate limit (push z4 -> infinity) or coincidence
  const effective = useMemo(() => {
    const baseZ2 = coincideMode ? pts.z1 : pts.z2;
    const baseZ4 = snapToCline
      ? solveForZ4FromCrossRatio(pts.z1, baseZ2, pts.z3, c(harmonicT, 0))
      : pts.z4;

    const d = studio.degenerate;
    let z4Raw: Complex | null = baseZ4;
    if (d >= 0.995) {
      z4Raw = null; // exact infinity on CP^1
    } else if (d > 0 && baseZ4 !== null) {
      const dirLen = Math.hypot(baseZ4.re, baseZ4.im) || 1;
      const ux = baseZ4.re / dirLen;
      const uy = baseZ4.im / dirLen;
      const push = (d / (1 - d)) * 4.5;
      z4Raw = c(baseZ4.re + ux * push, baseZ4.im + uy * push);
    }

    const baseCline = clineThroughThreePoints(pts.z1, baseZ2, pts.z3);
    // When z4 = infinity, (z1, z2, z3, infinity) lies on a line iff z1, z2, z3 are collinear
    const z4Collinear =
      z4Raw === null &&
      baseCline !== null &&
      Math.abs(baseCline.a) < 1e-4;
    const z4Line = z4Collinear ? baseCline : null;

    // Apply global infinity pole tilt phi
    const z1 = applyPoleTiltToPoint(pts.z1, studio.poleTilt);
    const z2 = applyPoleTiltToPoint(baseZ2, studio.poleTilt);
    const z3 = applyPoleTiltToPoint(pts.z3, studio.poleTilt);
    const z4 = applyPoleTiltToPoint(z4Raw, studio.poleTilt);

    const displayCline = baseCline
      ? applyPoleTiltToCline(baseCline, studio.poleTilt)
      : null;
    const altLine =
      z4Raw === null && z4Line ? applyPoleTiltToCline(z4Line, studio.poleTilt) : null;

    const cr = crossRatio(z1, z2, z3, z4);
    const lambdaOneMinus = cr.value ? cSub(c(1, 0), cr.value) : null;
    const lambdaInv = cr.value ? cDiv(c(1, 0), cr.value) : null;
    const markerPct = cr.isReal && cr.value ? mapRealToAxisPct(cr.value.re) : null;

    return {
      z1,
      z2,
      z3,
      z4,
      z4Raw,
      displayCline,
      altLine,
      cr,
      lambdaOneMinus,
      lambdaInv,
      markerPct,
    };
  }, [pts, snapToCline, harmonicT, coincideMode, studio.degenerate, studio.poleTilt]);

  const handleReset = () => {
    setPts(INITIAL_PTS);
    setSnapToCline(false);
    setCoincideMode(false);
    setHarmonicT(-1);
    onReset();
  };

  const snapHarmonic = () => {
    setCoincideMode(false);
    setHarmonicT(-1);
    setSnapToCline(true);
    onDegenerate(0);
  };

  const snapInfinity = () => {
    setCoincideMode(false);
    onDegenerate(1);
  };

  const toggleCoincide = () => {
    setCoincideMode((v) => !v);
  };

  const { z1, z2, z3, z4, displayCline, cr } = effective;
  const activeCline = effective.z4Raw === null ? effective.altLine : displayCline;

  const statusText = cr.degenerate
    ? (cr.degenerateReason ?? 'Degenerate quadruple.')
    : cr.isReal
      ? 'All four points lie on one generalized circle ($\\operatorname{Im}\\lambda \\approx 0$).'
      : 'Complex cross-ratio: $z_4$ lies off the circumcline through $(z_1, z_2, z_3)$.';

  const planeCanvas = (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${DEFAULT_VP.width} ${DEFAULT_VP.height}`}
      className="w-full h-full select-none"
      onPointerMove={drag.handlePointerMove}
      onPointerUp={drag.endDrag}
      onPointerCancel={drag.endDrag}
      aria-label="Cross-ratio extended complex plane canvas"
    >
      <PlaneGrid />

      {/* Circumcline through (z1, z2, z3) */}
      {displayCline && (
        <ClineShape
          cline={displayCline}
          color={cr.isReal ? 'emerald' : 'primary'}
          strokeWidth={2.2}
          showOrientation={studio.showOrientation}
        />
      )}

      {/* When z4 is at infinity, also highlight the limiting line */}
      {effective.altLine && (
        <ClineShape
          cline={effective.altLine}
          color="amber"
          strokeWidth={1.8}
          dashed
          showOrientation={studio.showOrientation}
        />
      )}

      {/* Separation chord segments */}
      {z1 && z2 && z3 && z4 && (
        <g stroke="#94A3B8" strokeWidth={1} strokeDasharray="3 3" opacity={0.7}>
          <line
            x1={worldToScreen(z1, DEFAULT_VP).x}
            y1={worldToScreen(z1, DEFAULT_VP).y}
            x2={worldToScreen(z3, DEFAULT_VP).x}
            y2={worldToScreen(z3, DEFAULT_VP).y}
          />
          <line
            x1={worldToScreen(z2, DEFAULT_VP).x}
            y1={worldToScreen(z2, DEFAULT_VP).y}
            x2={worldToScreen(z4, DEFAULT_VP).x}
            y2={worldToScreen(z4, DEFAULT_VP).y}
          />
        </g>
      )}

      {z1 && (
        <PointHandle
          point={z1}
          label={coincideMode ? 'z₁=z₂' : 'z₁'}
          color={coincideMode ? 'amber' : 'primary'}
          draggable
          onPointerDown={drag.beginDrag('z1')}
          offset={{ dx: -24, dy: -8 }}
        />
      )}
      {z2 && !coincideMode && (
        <PointHandle
          point={z2}
          label="z₂"
          color="primary"
          draggable
          onPointerDown={drag.beginDrag('z2')}
          offset={{ dx: 8, dy: -12 }}
        />
      )}
      {z3 && (
        <PointHandle
          point={z3}
          label="z₃"
          color="primary"
          draggable
          onPointerDown={drag.beginDrag('z3')}
          offset={{ dx: 10, dy: 4 }}
        />
      )}
      {z4 && Math.hypot(z4.re, z4.im) < 12 && (
        <PointHandle
          point={z4}
          label="z₄"
          color={cr.isReal ? 'emerald' : 'crimson'}
          draggable={!snapToCline && studio.degenerate < 0.05}
          onPointerDown={drag.beginDrag('z4')}
          ring={cr.isReal}
          offset={{ dx: 10, dy: 14 }}
        />
      )}
    </svg>
  );

  const controls = (
    <>
      <div className="space-y-2">
        <div className="text-xs font-medium text-[#64748B]">Cross-ratio classifier</div>
        <div className="bg-white border border-[#D8E0EA] rounded-lg px-3.5 py-2.5 text-sm text-[#0F172A]">
          <Tex
            expr={`(z_1, z_2; z_3, z_4) = ${cr.isInfinity ? '\\infty' : formatComplexTex(cr.value, 2)}`}
          />
        </div>
        <div
          className={`text-xs font-medium flex items-center gap-1.5 ${
            cr.degenerate
              ? 'text-[#92400E]'
              : cr.isReal
                ? 'text-[#047857]'
                : 'text-[#BE123C]'
          }`}
        >
          <span aria-hidden="true">{cr.degenerate ? '▲' : cr.isReal ? '✓' : '×'}</span>
          <span>
            {cr.degenerate
              ? 'Degenerate limit'
              : cr.isReal
                ? 'Concyclic / Collinear'
                : 'Not concyclic'}
          </span>
        </div>
        <div className="text-xs text-[#475569] leading-relaxed">
          <MathText text={statusText} />
        </div>
      </div>

      {/* Real-line separation interval bar */}
      <div className="space-y-1.5 pt-2 border-t border-[#E2E8F0]">
        <div className="flex items-center justify-between text-[11px] text-[#64748B]">
          <span>Real-line order gauge</span>
          <span>{cr.isReal ? 'λ ∈ ℝ' : 'λ ∈ ℂ \\ ℝ'}</span>
        </div>
        <div className="relative h-6 rounded-md bg-[#E6ECF3] border border-[#D8E0EA] overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-1/2 bg-[#EFF6FF]" />
          <div className="absolute inset-y-0 left-1/2 w-1/4 bg-[#ECFDF5]" />
          <div className="absolute inset-y-0 left-3/4 right-0 bg-[#FFFBEB]" />
          <div className="absolute inset-y-0 left-[27%] w-px bg-[#1D4ED8]/40" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-[#475569]" />
          <div className="absolute inset-y-0 left-3/4 w-px bg-[#475569]" />
          {effective.markerPct !== null && (
            <div
              className="absolute top-1 bottom-1 w-2 -ml-1 rounded-full bg-[#047857] ring-2 ring-white shadow-sm transition-transform"
              style={{ left: `${effective.markerPct}%` }}
              title="Real cross-ratio position"
            />
          )}
        </div>
        <div className="flex justify-between text-[10px] font-mono text-[#64748B] tabular-nums px-0.5">
          <span>-∞</span>
          <span>-1</span>
          <span>0</span>
          <span>1</span>
          <span>+∞</span>
        </div>
        <div className="text-[11px] font-medium text-[#0F172A] pt-0.5">
          <MathText text={cr.orderLabel} />
        </div>
      </div>

      {/* Permutation pitfall table */}
      {!cr.degenerate && cr.value && (
        <div className="border-t border-[#E2E8F0] pt-3 space-y-1.5 text-[11px]">
          <div className="text-[#64748B] font-medium">Index-swap values</div>
          <div className="grid grid-cols-2 gap-x-2 gap-y-1 font-mono tabular-nums text-[#334155]">
            <span><Tex expr="z_2 \leftrightarrow z_3:\; 1 - \lambda" /></span>
            <span className="text-right"><Tex expr={formatComplexTex(effective.lambdaOneMinus, 2)} /></span>
            <span><Tex expr="z_1 \leftrightarrow z_2:\; 1 / \lambda" /></span>
            <span className="text-right"><Tex expr={formatComplexTex(effective.lambdaInv, 2)} /></span>
            <span><Tex expr="|\operatorname{Im}\lambda|" /></span>
            <span className="text-right">{formatNum(cr.imagAbs, 3)}</span>
          </div>
        </div>
      )}

      <div className="border-t border-[#E2E8F0] pt-3 space-y-2.5">
        <ControlSlider
          id="harmonic-ratio-slider"
          label="\text{Lock }\lambda \in \mathbb{R}"
          isMathLabel
          value={harmonicT}
          min={-3.5}
          max={2.5}
          step={0.05}
          readout={harmonicT.toFixed(2)}
          onChange={(v) => {
            setCoincideMode(false);
            setHarmonicT(v);
            setSnapToCline(true);
            onDegenerate(0);
          }}
        />
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={snapHarmonic}
            className="px-2 py-2 text-xs font-medium rounded-lg bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE] transition-colors cursor-pointer whitespace-nowrap min-h-[36px]"
          >
            Harmonic (−1)
          </button>
          <button
            type="button"
            onClick={snapInfinity}
            className="px-2 py-2 text-xs font-medium rounded-lg bg-white border border-[#D8E0EA] text-[#334155] hover:bg-[#F1F5F9] transition-colors cursor-pointer whitespace-nowrap min-h-[36px]"
          >
            Snap z₄ → ∞
          </button>
          <button
            type="button"
            onClick={toggleCoincide}
            aria-pressed={coincideMode}
            className={`px-2 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
              coincideMode
                ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
                : 'bg-white border-[#D8E0EA] text-[#334155] hover:bg-[#F1F5F9]'
            }`}
          >
            {coincideMode ? 'Split z₁, z₂' : 'Coincide z₁=z₂'}
          </button>
          <button
            type="button"
            onClick={() => setShowPlanes((v) => !v)}
            aria-pressed={showPlanes}
            className={`px-2 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
              showPlanes
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                : 'bg-white border-[#D8E0EA] text-[#475569]'
            }`}
          >
            {showPlanes ? 'Hide S² plane' : 'Show S² plane'}
          </button>
        </div>
      </div>
    </>
  );

  const sphereClines = activeCline
    ? [
        {
          cline: activeCline,
          color: cr.isReal ? ('emerald' as const) : ('primary' as const),
          showPlane: showPlanes,
        },
      ]
    : [];
  const spherePoints = [
    { point: z1, label: 'z₁', color: 'primary' as const },
    { point: z2, label: 'z₂', color: 'primary' as const },
    { point: z3, label: 'z₃', color: 'primary' as const },
    { point: z4, label: 'z₄', color: cr.isReal ? ('emerald' as const) : ('crimson' as const) },
  ];

  const hermitianEntries = activeCline
    ? [
        {
          label: 'C(z_1, z_2, z_3)',
          cline: activeCline,
          color: cr.isReal ? ('emerald' as const) : ('primary' as const),
        },
      ]
    : [];

  return (
    <StageLayout
      studio={studio}
      degenerateLabel={props.degenerateLabel}
      onViewMode={props.onViewMode}
      onPoleTilt={props.onPoleTilt}
      onToggleOrientation={props.onToggleOrientation}
      onToggleHermitian={props.onToggleHermitian}
      onRotateSphere={props.onRotateSphere}
      onDegenerate={props.onDegenerate}
      onReset={handleReset}
      planeCanvas={planeCanvas}
      controls={controls}
      showSpherePlanes={showPlanes}
      sphereClines={sphereClines}
      spherePoints={spherePoints}
      hermitianEntries={hermitianEntries}
      statusBanner={
        effective.z4Raw === null ? (
          <span>
            <MathText text="▲ Limit reached: $z_4 = \infty$. The cross-ratio reduces to the Euclidean ratio $\frac{z_1 - z_3}{z_2 - z_3}$." />
          </span>
        ) : coincideMode ? (
          <span>
            <MathText text="▲ Coincident failure mode ($z_1 = z_2$): the cross-ratio degenerates and loses rank as a concyclicity test." />
          </span>
        ) : undefined
      }
    />
  );
};
