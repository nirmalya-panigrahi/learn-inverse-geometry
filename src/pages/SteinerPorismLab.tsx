import React, { useMemo, useRef, useState } from 'react';
import { c, formatNum, type Complex } from '../math/complex';
import { clineFromCircle } from '../math/hermitian';
import { applyPoleTiltToCline } from '../math/sphere';
import {
  buildSteinerChain,
  solveSteinerInnerRadiusForOffset,
  steinerExactInnerRadius,
} from '../math/theorems';
import { useSvgDrag } from '../hooks/useSvgDrag';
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

const OUTER_R = 1.95;

export const SteinerPorismLab: React.FC<Props> = (props) => {
  const { studio, onReset, onDegenerate } = props;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [n, setN] = useState(6);
  const [k, setK] = useState(1);
  const [phase, setPhase] = useState(0);
  const [innerR, setInnerR] = useState(0.65);
  const [offset, setOffset] = useState<Complex>(c(0.42, 0.08));
  const [concentricView, setConcentricView] = useState(false);

  const drag = useSvgDrag<'inner'>(svgRef, DEFAULT_VP, (_key, pos) => {
    const maxOffset = Math.max(0, OUTER_R - innerR - 0.1);
    const d = Math.hypot(pos.re, pos.im);
    setOffset(d > maxOffset && d > 0 ? c((pos.re / d) * maxOffset, (pos.im / d) * maxOffset) : pos);
  });

  const data = useMemo(() => {
    // Degenerate scrubber pushes inner circle toward internal tangency with outer circle
    const dNorm = Math.hypot(offset.re, offset.im) || 1;
    const ux = offset.re / dNorm;
    const uy = offset.im / dNorm;
    const maxTang = OUTER_R - innerR - 0.015;
    const targetOffset = c(ux * maxTang, uy * maxTang);
    const effOffset = c(
      offset.re + (targetOffset.re - offset.re) * studio.degenerate,
      offset.im + (targetOffset.im - offset.im) * studio.degenerate,
    );

    const res = buildSteinerChain(OUTER_R, innerR, effOffset, n, phase, k);
    const outerCline = applyPoleTiltToCline(
      clineFromCircle(c(0, 0), concentricView ? 1.8 : OUTER_R, 1),
      studio.poleTilt,
    );
    const innerCline = applyPoleTiltToCline(
      clineFromCircle(
        concentricView ? c(0, 0) : effOffset,
        concentricView ? res.concentricInnerR * 1.8 : Math.min(innerR, OUTER_R - Math.hypot(effOffset.re, effOffset.im) - 0.04),
        1,
      ),
      studio.poleTilt,
    );
    const chainSource = concentricView
      ? res.concentricChain.map((cc) => ({
          center: c(cc.center.re * 1.8, cc.center.im * 1.8),
          radius: cc.radius * 1.8,
        }))
      : res.chain;

    const chainClines = chainSource.map((cc) =>
      applyPoleTiltToCline(clineFromCircle(cc.center, cc.radius, 1), studio.poleTilt),
    );

    return { res, outerCline, innerCline, chainClines, effOffset };
  }, [n, k, phase, innerR, offset, concentricView, studio.degenerate, studio.poleTilt]);

  const snapClosure = () => {
    const targetRIn = steinerExactInnerRadius(n, k);
    const nextOffset = c(0.32, 0.05);
    const exactR = solveSteinerInnerRadiusForOffset(OUTER_R, nextOffset, targetRIn);
    setOffset(nextOffset);
    setInnerR(exactR);
    onDegenerate(0);
  };

  const handleReset = () => {
    setN(6);
    setK(1);
    setPhase(0);
    setInnerR(0.65);
    setOffset(c(0.42, 0.08));
    setConcentricView(false);
    onReset();
  };

  const planeCanvas = (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${DEFAULT_VP.width} ${DEFAULT_VP.height}`}
      className="w-full h-full select-none"
      onPointerMove={drag.handlePointerMove}
      onPointerUp={drag.endDrag}
      onPointerCancel={drag.endDrag}
      aria-label="Steiner chain closure interactive canvas"
    >
      <PlaneGrid showUnitCircle={false} />

      <ClineShape cline={data.outerCline} color="primary" strokeWidth={2.4} showOrientation={studio.showOrientation} />
      <ClineShape cline={data.innerCline} color="crimson" strokeWidth={2.2} showOrientation={studio.showOrientation} />

      {data.chainClines.map((H, i) => (
        <ClineShape
          key={i}
          cline={H}
          color={data.res.isClosed ? 'emerald' : 'slate'}
          strokeWidth={1.7}
          fill={data.res.isClosed ? 'rgba(4,120,87,0.06)' : 'rgba(71,85,105,0.04)'}
          showOrientation={studio.showOrientation}
        />
      ))}

      {!concentricView && (
        <PointHandle
          point={data.effOffset}
          label="O"
          color="crimson"
          draggable={studio.degenerate < 0.05}
          onPointerDown={drag.beginDrag('inner')}
          offset={{ dx: 8, dy: -8 }}
        />
      )}
    </svg>
  );

  const controls = (
    <>
      <div className="bg-white border border-[#D8E0EA] rounded-lg px-3.5 py-3 space-y-1.5 text-xs">
        <div className="flex justify-between gap-2">
          <span className="text-[#64748B]">Actual ratio</span>
          <span className="font-mono text-[#0F172A] tabular-nums">
            <Tex expr={`\\frac{r_{\\text{out}}}{r_{\\text{in}}} = ${formatNum(data.res.actualRatio, 2)}`} />
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-[#64748B]">Target ({n}, {k})</span>
          <span className="font-mono text-[#0F172A] tabular-nums">{formatNum(data.res.targetRatio, 2)}</span>
        </div>
        <div
          className={`pt-1.5 border-t border-[#EDF2F7] font-medium ${
            data.res.isClosed ? 'text-[#047857]' : 'text-[#92400E]'
          }`}
        >
          {data.res.isClosed ? '✓ Closed Steiner porism' : '× Chain does not close'}
        </div>
      </div>

      <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
        <ControlSlider id="steiner-n" label="Chain count n" value={n} min={3} max={12} step={1} readout={`${n}`} onChange={setN} />
        <ControlSlider id="steiner-k" label="Winding k" value={k} min={1} max={Math.max(1, Math.floor((n - 1) / 2))} step={1} readout={`${k}`} onChange={setK} />
        <ControlSlider id="steiner-r" label="r_{\text{in}}" isMathLabel value={innerR} min={0.18} max={1.35} step={0.02} readout={innerR.toFixed(2)} onChange={setInnerR} />
        <ControlSlider id="steiner-phase" label="\text{Starting angle }\phi" isMathLabel value={phase} min={0} max={Math.PI * 2} step={0.05} readout={`${Math.round((phase * 180) / Math.PI)}°`} onChange={setPhase} />
      </div>

      <div className="space-y-2 border-t border-[#E2E8F0] pt-4">
        <button
          type="button"
          onClick={snapClosure}
          className="w-full px-3 py-2 text-xs font-medium rounded-lg bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE] transition-colors cursor-pointer min-h-[38px]"
        >
          Snap to closed ({n}, {k}) ratio
        </button>
        <button
          type="button"
          onClick={() => setConcentricView((v) => !v)}
          aria-pressed={concentricView}
          className={`w-full px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer min-h-[38px] ${
            concentricView
              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
              : 'bg-white border-[#D8E0EA] text-[#334155] hover:bg-[#F1F5F9]'
          }`}
        >
          {concentricView ? 'Return to eccentric gauge' : 'View concentric reduction'}
        </button>
      </div>
    </>
  );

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
      sphereClines={[
        { cline: data.outerCline, color: 'primary' },
        { cline: data.innerCline, color: 'crimson' },
        ...data.chainClines.slice(0, 6).map((H) => ({ cline: H, color: data.res.isClosed ? ('emerald' as const) : ('slate' as const), strokeWidth: 1.5 })),
      ]}
      spherePoints={[]}
      hermitianEntries={[
        { label: 'C_{\\text{out}}', cline: data.outerCline, color: 'primary' },
        { label: 'C_{\\text{in}}', cline: data.innerCline, color: 'crimson' },
      ]}
      statusBanner={
        studio.degenerate > 0.85 ? (
          <span>
            <MathText text="▲ Near internal tangency: the annulus pinches toward a parallel strip of congruent circles after inversion." />
          </span>
        ) : undefined
      }
    />
  );
};
