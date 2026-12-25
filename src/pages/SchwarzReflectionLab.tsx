import React, { useMemo, useRef, useState } from 'react';
import { c, cAbs, cScale, cSub, crossRatio, formatComplexTex, type Complex } from '../math/complex';
import {
  clineFromCircle,
  clineFromLine,
  clineThroughThreePoints,
  clineToGeometry,
  invertPointAcrossCline,
} from '../math/hermitian';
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

type PtKey = 'z' | 'center';

export const SchwarzReflectionLab: React.FC<Props> = (props) => {
  const { studio, onReset } = props;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [pts, setPts] = useState<Record<PtKey, Complex>>({
    z: c(0.62, 0.36),
    center: c(-0.2, 0),
  });
  const [radius, setRadius] = useState(1.25);
  const [showHarmonic, setShowHarmonic] = useState(true);

  const drag = useSvgDrag<PtKey>(svgRef, DEFAULT_VP, (key, pos) => {
    setPts((prev) => ({ ...prev, [key]: pos }));
  });

  const data = useMemo(() => {
    // Degenerate scrubber smoothly flattens curvature a -> 0 while keeping rightmost point fixed!
    const anchor = c(pts.center.re + radius, pts.center.im);
    const curv = Math.max(0, 1 - studio.degenerate);
    const isLineLimit = curv < 0.02;

    const gammaBase = isLineLimit
      ? clineFromLine(anchor, c(anchor.re, anchor.im + 1))
      : clineFromCircle(c(anchor.re - radius / curv, anchor.im), radius / curv, 1);

    const zStarRaw = invertPointAcrossCline(pts.z, gammaBase);
    const gGeom = clineToGeometry(gammaBase);

    // Harmonic diameter pair (A, B) along ray from center through z (or perpendicular to line)
    let A: Complex | null = null;
    let B: Complex | null = null;
    let orthCircle = null;
    let rayLine = null;
    if (gGeom.kind === 'circle') {
      const diff = cSub(pts.z, gGeom.center);
      const len = cAbs(diff);
      const dir = len > 1e-4 ? cScale(diff, 1 / len) : c(1, 0);
      A = c(gGeom.center.re + dir.re * gGeom.radius, gGeom.center.im + dir.im * gGeom.radius);
      B = c(gGeom.center.re - dir.re * gGeom.radius, gGeom.center.im - dir.im * gGeom.radius);
      rayLine = clineFromLine(gGeom.center, A);
      if (zStarRaw) {
        const perp = c(-dir.im, dir.re);
        const mid = cScale(c(pts.z.re + zStarRaw.re, pts.z.im + zStarRaw.im), 0.5);
        orthCircle = clineThroughThreePoints(pts.z, zStarRaw, c(mid.re + perp.re * 0.75, mid.im + perp.im * 0.75));
      }
    } else if (gGeom.kind === 'line') {
      const proj =
        (pts.z.re - gGeom.point.re) * gGeom.dir.re +
        (pts.z.im - gGeom.point.im) * gGeom.dir.im;
      A = c(gGeom.point.re + gGeom.dir.re * proj, gGeom.point.im + gGeom.dir.im * proj);
      B = null; // infinity!
      rayLine = clineFromLine(A, pts.z);
    }

    const harmonicCR = crossRatio(pts.z, zStarRaw, A, B);

    const gamma = applyPoleTiltToCline(gammaBase, studio.poleTilt);
    const z = applyPoleTiltToPoint(pts.z, studio.poleTilt);
    const zStar = applyPoleTiltToPoint(zStarRaw, studio.poleTilt);
    const dA = A ? applyPoleTiltToPoint(A, studio.poleTilt) : null;
    const dB = B ? applyPoleTiltToPoint(B, studio.poleTilt) : null;
    const dRay = rayLine ? applyPoleTiltToCline(rayLine, studio.poleTilt) : null;
    const dOrth = orthCircle ? applyPoleTiltToCline(orthCircle, studio.poleTilt) : null;

    const dCenter = gGeom.kind === 'circle' ? applyPoleTiltToPoint(gGeom.center, studio.poleTilt) : null;
    return { gamma, gammaBase, z, zStar, zStarRaw, dA, dB, dRay, dOrth, dCenter, harmonicCR, isLineLimit, gGeom };
  }, [pts, radius, studio.degenerate, studio.poleTilt]);

  const handleReset = () => {
    setPts({ z: c(0.62, 0.36), center: c(-0.2, 0) });
    setRadius(1.25);
    setShowHarmonic(true);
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
      aria-label="Schwarz reflection and symmetric pairs canvas"
    >
      <PlaneGrid showUnitCircle={false} />

      {/* Reference cline Gamma */}
      <ClineShape cline={data.gamma} color="primary" strokeWidth={2.5} showOrientation={studio.showOrientation} />

      {/* Harmonic diameter & orthogonal circle */}
      {showHarmonic && data.dRay && (
        <ClineShape cline={data.dRay} color="slate" strokeWidth={1.2} dashed opacity={0.65} />
      )}
      {showHarmonic && data.dOrth && (
        <ClineShape cline={data.dOrth} color="emerald" strokeWidth={1.4} dashed opacity={0.75} />
      )}

      {/* Line segment joining z and z* */}
      {data.z && data.zStar && Math.hypot(data.zStar.re, data.zStar.im) < 12 && (
        <line
          x1={worldToScreen(data.z, DEFAULT_VP).x}
          y1={worldToScreen(data.z, DEFAULT_VP).y}
          x2={worldToScreen(data.zStar, DEFAULT_VP).x}
          y2={worldToScreen(data.zStar, DEFAULT_VP).y}
          stroke="#BE123C"
          strokeWidth={1.4}
          strokeDasharray="3 3"
          opacity={0.7}
        />
      )}

      {showHarmonic && data.dA && Math.hypot(data.dA.re, data.dA.im) < 8 && (
        <PointHandle point={data.dA} label="A" color="emerald" offset={{ dx: 8, dy: -8 }} />
      )}
      {showHarmonic && data.dB && Math.hypot(data.dB.re, data.dB.im) < 8 && (
        <PointHandle point={data.dB} label="B" color="emerald" offset={{ dx: -18, dy: -8 }} />
      )}

      {!data.isLineLimit && studio.degenerate < 0.1 && data.dCenter && (
        <PointHandle
          point={data.dCenter}
          label="O"
          color="primary"
          draggable={Math.abs(studio.poleTilt) < 0.02}
          onPointerDown={drag.beginDrag('center')}
          offset={{ dx: -18, dy: 16 }}
        />
      )}
      {data.z && (
        <PointHandle
          point={data.z}
          label="z"
          color="crimson"
          draggable
          onPointerDown={drag.beginDrag('z')}
          ring
          offset={{ dx: 10, dy: -10 }}
        />
      )}
      {data.zStar && Math.hypot(data.zStar.re, data.zStar.im) < 12 && (
        <PointHandle
          point={data.zStar}
          label="z*"
          color="amber"
          ring
          offset={{ dx: 10, dy: 14 }}
        />
      )}
    </svg>
  );

  const controls = (
    <>
      <div className="bg-white border border-[#D8E0EA] rounded-lg px-3.5 py-3 space-y-2 text-xs">
        <div className="flex justify-between gap-2">
          <span className="text-[#64748B]">Point <Tex expr="z" /></span>
          <span className="font-mono text-[#0F172A] tabular-nums">
            <Tex expr={formatComplexTex(pts.z, 2)} />
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-[#64748B]">Reflected <Tex expr="z^*_\Gamma" /></span>
          <span className="font-mono text-[#92400E] tabular-nums font-medium">
            <Tex expr={formatComplexTex(data.zStarRaw, 2)} />
          </span>
        </div>
        <div className="border-t border-[#EDF2F7] pt-2 flex justify-between gap-2">
          <span className="text-[#64748B]">Harmonic ratio</span>
          <span className="font-mono text-[#047857] tabular-nums">
            {data.harmonicCR.degenerate ? (
              <span>degenerate (z ∈ Γ)</span>
            ) : (
              <Tex expr={`(z, z^*; A, B) = ${formatComplexTex(data.harmonicCR.value, 2)}`} />
            )}
          </span>
        </div>
      </div>

      <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
        <ControlSlider
          id="reflect-radius"
          label="Radius R"
          value={radius}
          min={0.6}
          max={1.9}
          step={0.05}
          readout={radius.toFixed(2)}
          onChange={setRadius}
        />
        <button
          type="button"
          onClick={() => setShowHarmonic((v) => !v)}
          aria-pressed={showHarmonic}
          className={`w-full px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer min-h-[38px] ${
            showHarmonic
              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
              : 'bg-white border-[#D8E0EA] text-[#475569]'
          }`}
        >
          {showHarmonic ? 'Hide harmonic diameter' : 'Show harmonic diameter'}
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
        { cline: data.gamma, color: 'primary' },
        ...(data.dOrth ? [{ cline: data.dOrth, color: 'emerald' as const, dashed: true }] : []),
      ]}
      spherePoints={[
        { point: data.z, label: 'z', color: 'crimson' },
        { point: data.zStar, label: 'z*', color: 'amber' },
      ]}
      hermitianEntries={[{ label: '\\Gamma', cline: data.gamma, color: 'primary' }]}
      statusBanner={
        data.isLineLimit ? (
          <span>
            <MathText text="▲ Line limit reached ($a = 0$): circle inversion has reduced cleanly to Euclidean mirror reflection." />
          </span>
        ) : data.zStarRaw === null ? (
          <span>
            <MathText text="▲ Center hit: $z = O$ reflects directly to $z^*_\Gamma = \infty$ (the North Pole on $\mathbb{S}^2$)." />
          </span>
        ) : undefined
      }
    />
  );
};
