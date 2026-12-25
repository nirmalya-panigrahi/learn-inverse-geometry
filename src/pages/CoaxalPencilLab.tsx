import React, { useMemo, useRef, useState } from 'react';
import { c, formatNum, type Complex } from '../math/complex';
import {
  clineFromCircle,
  clineNormalize,
  clineToGeometry,
  hermitianDet,
  hermitianInner,
  invertClineAcrossCline,
} from '../math/hermitian';
import { applyPoleTiltToCline, applyPoleTiltToPoint } from '../math/sphere';
import { analyzeCoaxalPencil } from '../math/theorems';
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

type PtKey = 'c1' | 'c2';

export const CoaxalPencilLab: React.FC<Props> = (props) => {
  const { studio, onReset, onDegenerate } = props;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [pts, setPts] = useState<Record<PtKey, Complex>>({
    c1: c(-0.85, 0),
    c2: c(0.65, 0),
  });
  const [r1, setR1] = useState(1.0);
  const [r2, setR2] = useState(0.8);
  const [lambda, setLambda] = useState(0.35);
  const [showOrthogonal, setShowOrthogonal] = useState(true);
  const [concentricGauge, setConcentricGauge] = useState(false);

  const drag = useSvgDrag<PtKey>(svgRef, DEFAULT_VP, (key, pos) => {
    setPts((prev) => ({ ...prev, [key]: pos }));
  });

  const data = useMemo(() => {
    // Degenerate scrubber smoothly slides C2 horizontally to exact external tangency (d = r1 + r2)
    const targetX = pts.c1.re + (r1 + r2);
    const effC2 = c(
      pts.c2.re + (targetX - pts.c2.re) * studio.degenerate,
      pts.c2.im * (1 - studio.degenerate),
    );
    const H1 = clineFromCircle(pts.c1, r1, 1);
    const H2 = clineFromCircle(effC2, r2, 1);
    const analysis = analyzeCoaxalPencil(H1, H2, 9);

    const n1 = clineNormalize(H1);
    const n2 = clineNormalize(H2);
    const HLambdaRaw = {
      a: (1 - lambda) * n1.a + lambda * n2.a,
      b: c((1 - lambda) * n1.b.re + lambda * n2.b.re, (1 - lambda) * n1.b.im + lambda * n2.b.im),
      c: (1 - lambda) * n1.c + lambda * n2.c,
    };
    const HLambda = clineNormalize(HLambdaRaw);
    const hLambdaGeom = clineToGeometry(HLambda);
    const hLambdaDet = hermitianDet(HLambda);

    // Verify orthogonality of primary radical axis against the first orthogonal dual cline
    const dualInner =
      analysis.orthogonalMembers.length > 0
        ? Math.abs(hermitianInner(HLambda, analysis.orthogonalMembers[0]))
        : 0;

    // Optional limiting-point inversion to show concentric circles (or parallel lines if tangent)
    const canInvertLimiting =
      concentricGauge && analysis.limitingPoints.length > 0;
    const invRef = canInvertLimiting
      ? clineFromCircle(analysis.limitingPoints[0], 1.15, 1)
      : null;

    const mapCline = (H: typeof H1) => {
      const m = invRef ? invertClineAcrossCline(H, invRef) : H;
      return applyPoleTiltToCline(m, studio.poleTilt);
    };

    return {
      H1,
      H2,
      effC2,
      analysis,
      HLambda: mapCline(HLambda),
      hLambdaA: HLambda.a,
      hLambdaDet,
      hLambdaGeom,
      dualInner,
      dH1: mapCline(H1),
      dH2: mapCline(H2),
      radical: mapCline(analysis.radicalAxis),
      members: analysis.members.map(mapCline),
      orthMembers: analysis.orthogonalMembers.map(mapCline),
      basePts: analysis.basePoints.map((p) => applyPoleTiltToPoint(p, studio.poleTilt)),
      limPts: analysis.limitingPoints.map((p) => applyPoleTiltToPoint(p, studio.poleTilt)),
      c1Disp: applyPoleTiltToPoint(pts.c1, studio.poleTilt),
      c2Disp: applyPoleTiltToPoint(effC2, studio.poleTilt),
      canInvertLimiting,
    };
  }, [pts, r1, r2, lambda, concentricGauge, studio.degenerate, studio.poleTilt]);

  const applyFamilyPreset = (kind: 'elliptic' | 'parabolic' | 'hyperbolic') => {
    setConcentricGauge(false);
    setR1(0.95);
    setR2(0.8);
    if (kind === 'elliptic') {
      setPts({ c1: c(-0.65, 0), c2: c(0.65, 0) });
      onDegenerate(0);
    } else if (kind === 'parabolic') {
      setPts({ c1: c(-0.85, 0), c2: c(0.9, 0) });
      onDegenerate(1);
    } else {
      setPts({ c1: c(-1.15, 0), c2: c(1.15, 0) });
      onDegenerate(0);
    }
  };

  const handleReset = () => {
    setPts({ c1: c(-0.85, 0), c2: c(0.65, 0) });
    setR1(1.0);
    setR2(0.8);
    setLambda(0.35);
    setShowOrthogonal(true);
    setConcentricGauge(false);
    onReset();
  };

  const typeLabel =
    data.analysis.type === 'intersecting'
      ? 'Elliptic (intersecting)'
      : data.analysis.type === 'tangent'
        ? 'Parabolic (tangent)'
        : 'Hyperbolic (non-intersecting)';

  const failureNote =
    data.analysis.type === 'intersecting'
      ? 'Two real base points $B_1, B_2$; limiting points are imaginary (no real concentric gauge).'
      : data.analysis.type === 'tangent'
        ? 'Discriminant $\\Delta = 0$: base points and limiting points merge into one point of tangency.'
        : 'Two real symmetric limiting points $p, p^*$; inverting at $p$ makes every member concentric.';

  const planeCanvas = (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${DEFAULT_VP.width} ${DEFAULT_VP.height}`}
      className="w-full h-full select-none"
      onPointerMove={drag.handlePointerMove}
      onPointerUp={drag.endDrag}
      onPointerCancel={drag.endDrag}
      aria-label="Coaxal pencil and limiting points canvas"
    >
      <PlaneGrid showUnitCircle={false} />

      {/* Orthogonal dual pencil */}
      {showOrthogonal &&
        data.orthMembers.map((H, i) => (
          <ClineShape key={`o-${i}`} cline={H} color="emerald" strokeWidth={1.1} opacity={0.45} dashed />
        ))}

      {/* Primary pencil members */}
      {data.members.map((H, i) => (
        <ClineShape key={`m-${i}`} cline={H} color="primary" strokeWidth={1.05} opacity={0.35} />
      ))}

      {/* Radical axis (unique member with a = 0 passing through infinity) */}
      <ClineShape
        cline={data.radical}
        color="amber"
        strokeWidth={2.3}
        dashed
        showOrientation={studio.showOrientation}
      />

      {/* Highlighted lambda member */}
      <ClineShape cline={data.HLambda} color="slate" strokeWidth={2.0} />

      {/* Generators */}
      <ClineShape cline={data.dH1} color="primary" strokeWidth={2.4} showOrientation={studio.showOrientation} />
      <ClineShape cline={data.dH2} color="crimson" strokeWidth={2.4} showOrientation={studio.showOrientation} />

      {/* Base points or limiting points */}
      {!data.canInvertLimiting &&
        data.basePts.map((p, i) =>
          p ? <PointHandle key={`b-${i}`} point={p} label={`B${i + 1}`} color="emerald" ring /> : null,
        )}
      {!data.canInvertLimiting &&
        data.analysis.type === 'non-intersecting' &&
        data.limPts.map((p, i) =>
          p ? <PointHandle key={`l-${i}`} point={p} label={i === 0 ? 'p' : 'p*'} color="amber" ring /> : null,
        )}

      {!data.canInvertLimiting && (
        <>
          {data.c1Disp && (
            <PointHandle
              point={data.c1Disp}
              label="O₁"
              color="primary"
              draggable={Math.abs(studio.poleTilt) < 0.02}
              onPointerDown={drag.beginDrag('c1')}
              offset={{ dx: -24, dy: -8 }}
            />
          )}
          {data.c2Disp && (
            <PointHandle
              point={data.c2Disp}
              label="O₂"
              color="crimson"
              draggable={studio.degenerate < 0.05 && Math.abs(studio.poleTilt) < 0.02}
              onPointerDown={drag.beginDrag('c2')}
              offset={{ dx: 10, dy: -8 }}
            />
          )}
        </>
      )}
    </svg>
  );

  const controls = (
    <>
      <div className="space-y-1.5">
        <div className="text-xs font-medium text-[#64748B]">Pencil classification</div>
        <div className="text-sm font-semibold text-[#0F172A]">{typeLabel}</div>
        <div className="text-xs text-[#475569] leading-relaxed">
          <MathText text={failureNote} />
        </div>
      </div>

      {/* Quick family selector */}
      <div className="grid grid-cols-3 gap-1.5">
        <button
          type="button"
          onClick={() => applyFamilyPreset('elliptic')}
          className={`px-2 py-1.5 text-[11px] font-medium rounded-lg border cursor-pointer transition-colors min-h-[34px] ${
            data.analysis.type === 'intersecting'
              ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]'
              : 'bg-white border-[#D8E0EA] text-[#475569]'
          }`}
        >
          Elliptic
        </button>
        <button
          type="button"
          onClick={() => applyFamilyPreset('parabolic')}
          className={`px-2 py-1.5 text-[11px] font-medium rounded-lg border cursor-pointer transition-colors min-h-[34px] ${
            data.analysis.type === 'tangent'
              ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
              : 'bg-white border-[#D8E0EA] text-[#475569]'
          }`}
        >
          Parabolic
        </button>
        <button
          type="button"
          onClick={() => applyFamilyPreset('hyperbolic')}
          className={`px-2 py-1.5 text-[11px] font-medium rounded-lg border cursor-pointer transition-colors min-h-[34px] ${
            data.analysis.type === 'non-intersecting'
              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
              : 'bg-white border-[#D8E0EA] text-[#475569]'
          }`}
        >
          Hyperbolic
        </button>
      </div>

      {/* Live pencil metrics */}
      <div className="bg-white border border-[#D8E0EA] rounded-lg px-3.5 py-2.5 space-y-1.5 text-[11px] font-mono tabular-nums">
        <div className="flex justify-between gap-2">
          <span className="text-[#64748B]">Discriminant</span>
          <span className="text-[#0F172A]"><Tex expr={`\\Delta = ${formatNum(data.analysis.discriminant, 2)}`} /></span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-[#64748B]">Active <Tex expr="a(\lambda)" /></span>
          <span className="text-[#0F172A]">
            {formatNum(data.hLambdaA, 2)}{' '}
            <span className="text-[#64748B]">({data.hLambdaGeom.kind === 'line' ? 'line' : data.hLambdaGeom.kind})</span>
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-[#64748B]">Active <Tex expr="\det H(\lambda)" /></span>
          <span className={data.hLambdaDet >= 0 ? 'text-[#BE123C]' : 'text-[#0F172A]'}>
            {formatNum(data.hLambdaDet, 2)}
          </span>
        </div>
        <div className="flex justify-between gap-2 border-t border-[#EDF2F7] pt-1.5">
          <span className="text-[#64748B]">Dual ortho</span>
          <span className="text-[#047857]">
            <Tex expr={`|\\langle H, H_\\perp \\rangle| = ${formatNum(data.dualInner, 2)}`} />
          </span>
        </div>
      </div>

      <div className="border-t border-[#E2E8F0] pt-3 space-y-2.5">
        <ControlSlider
          id="pencil-lambda-slider"
          label="H(\lambda) \text{ mix}"
          isMathLabel
          value={lambda}
          min={-0.6}
          max={1.6}
          step={0.05}
          readout={lambda.toFixed(2)}
          onChange={setLambda}
        />
        <ControlSlider
          id="pencil-r1-slider"
          label="r_1"
          isMathLabel
          value={r1}
          min={0.4}
          max={1.5}
          step={0.05}
          readout={r1.toFixed(2)}
          onChange={setR1}
        />
        <ControlSlider
          id="pencil-r2-slider"
          label="r_2"
          isMathLabel
          value={r2}
          min={0.4}
          max={1.5}
          step={0.05}
          readout={r2.toFixed(2)}
          onChange={setR2}
        />
      </div>

      <div className="border-t border-[#E2E8F0] pt-3 space-y-2">
        <button
          type="button"
          onClick={() => setShowOrthogonal((v) => !v)}
          aria-pressed={showOrthogonal}
          className={`w-full px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer min-h-[36px] ${
            showOrthogonal
              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
              : 'bg-white border-[#D8E0EA] text-[#475569]'
          }`}
        >
          {showOrthogonal ? 'Hide orthogonal pencil' : 'Show orthogonal pencil'}
        </button>

        <button
          type="button"
          disabled={data.analysis.type === 'intersecting'}
          onClick={() => setConcentricGauge((v) => !v)}
          aria-pressed={concentricGauge}
          className={`w-full px-3 py-2 text-xs font-medium rounded-lg border transition-colors min-h-[36px] ${
            data.analysis.type === 'intersecting'
              ? 'bg-[#F1F5F9] border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
              : concentricGauge
                ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E] cursor-pointer'
                : 'bg-white border-[#D8E0EA] text-[#334155] hover:bg-[#F1F5F9] cursor-pointer'
          }`}
        >
          {concentricGauge
            ? 'Exit limiting-point inversion'
            : data.analysis.type === 'tangent'
              ? 'Invert at tangency (parallel lines)'
              : 'Invert at limiting point p'}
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
      showSpherePlanes={studio.viewMode !== '2d'}
      sphereClines={[
        { cline: data.dH1, color: 'primary', showPlane: true },
        { cline: data.dH2, color: 'crimson', showPlane: true },
        { cline: data.radical, color: 'amber', dashed: true, showPlane: true },
      ]}
      spherePoints={
        data.analysis.type === 'intersecting'
          ? data.basePts.filter((p): p is Complex => p !== null).map((p, i) => ({ point: p, label: `B${i + 1}`, color: 'emerald' as const }))
          : data.limPts.filter((p): p is Complex => p !== null).map((p, i) => ({ point: p, label: i === 0 ? 'p' : 'p*', color: 'amber' as const }))
      }
      hermitianEntries={[
        { label: 'C_1', cline: data.dH1, color: 'primary' },
        { label: 'C_2', cline: data.dH2, color: 'crimson' },
        { label: '\\mathcal{R}\\text{ (radical axis)}', cline: data.radical, color: 'amber' },
      ]}
      statusBanner={
        data.canInvertLimiting && data.analysis.type === 'tangent' ? (
          <span>
            <MathText text="▲ Parallel-line gauge active: inverting at the tangency point sends that shared point to $\infty$, turning the entire parabolic pencil into parallel lines." />
          </span>
        ) : data.analysis.type === 'tangent' ? (
          <span>
            <MathText text="▲ Parabolic limit ($\Delta = 0$): base points coalesce at one tangency point; inverting there turns the pencil into parallel lines." />
          </span>
        ) : data.canInvertLimiting ? (
          <span>
            <MathText text="▲ Concentric gauge active: inverting at limiting point $p$ sends $p^* \to \infty$ and transforms the radical axis into the line through $\infty$." />
          </span>
        ) : undefined
      }
    />
  );
};
