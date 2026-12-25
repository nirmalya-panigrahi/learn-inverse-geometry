import React, { useMemo, useRef, useState } from 'react';
import { c, formatNum, type Complex } from '../math/complex';
import { clineEvaluate, clineNormalize } from '../math/hermitian';
import { applyPoleTiltToCline, applyPoleTiltToPoint } from '../math/sphere';
import { buildMiquelBundle } from '../math/theorems';
import { useSvgDrag } from '../hooks/useSvgDrag';
import { ControlSlider } from '../components/ControlSlider';
import { MathText, Tex } from '../components/MathText';
import {
  ClineShape,
  DEFAULT_VP,
  PlaneGrid,
  PointHandle,
  type InkKey,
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

type PtKey = 'A' | 'B' | 'C' | 'D';

const INITIAL_SEEDS: Record<PtKey, Complex> = {
  A: c(-1.45, 0.25),
  B: c(-0.35, 1.38),
  C: c(1.25, 0.72),
  D: c(0.7285, -1.3356),
};

export const MiquelBundleLab: React.FC<Props> = (props) => {
  const { studio, onReset } = props;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [seeds, setSeeds] = useState<Record<PtKey, Complex>>(INITIAL_SEEDS);
  const [bulgeE, setBulgeE] = useState(0.45);
  const [bulgeF, setBulgeF] = useState(0.5);
  const [bulgeG, setBulgeG] = useState(0.55);
  const [showPlanes, setShowPlanes] = useState(true);

  const drag = useSvgDrag<PtKey>(svgRef, DEFAULT_VP, (key, pos) => {
    setSeeds((prev) => ({ ...prev, [key]: pos }));
  });

  const data = useMemo(() => {
    const bundle = buildMiquelBundle(
      seeds.A,
      seeds.B,
      seeds.C,
      seeds.D,
      bulgeE,
      bulgeF,
      bulgeG,
      studio.degenerate,
    );
    const omega2 = bundle.circles.find((cc) => cc.label === '\\omega_2')?.cline;
    const residual = omega2 ? Math.abs(clineEvaluate(clineNormalize(omega2), bundle.H)) : 0;

    return {
      bundle,
      residual,
      circles: bundle.circles.map((cc) => ({
        ...cc,
        display: applyPoleTiltToCline(cc.cline, studio.poleTilt),
      })),
      pts: {
        A: applyPoleTiltToPoint(bundle.A, studio.poleTilt),
        B: applyPoleTiltToPoint(bundle.B, studio.poleTilt),
        C: applyPoleTiltToPoint(bundle.C, studio.poleTilt),
        D: applyPoleTiltToPoint(bundle.D, studio.poleTilt),
        E: applyPoleTiltToPoint(bundle.E, studio.poleTilt),
        F: applyPoleTiltToPoint(bundle.F, studio.poleTilt),
        G: applyPoleTiltToPoint(bundle.G, studio.poleTilt),
        H: applyPoleTiltToPoint(bundle.H, studio.poleTilt),
      },
    };
  }, [seeds, bulgeE, bulgeF, bulgeG, studio.degenerate, studio.poleTilt]);

  const handleReset = () => {
    setSeeds(INITIAL_SEEDS);
    setBulgeE(0.45);
    setBulgeF(0.5);
    setBulgeG(0.55);
    setShowPlanes(true);
    onReset();
  };

  const holds = data.residual < 0.04;

  const planeCanvas = (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${DEFAULT_VP.width} ${DEFAULT_VP.height}`}
      className="w-full h-full select-none"
      onPointerMove={drag.handlePointerMove}
      onPointerUp={drag.endDrag}
      onPointerCancel={drag.endDrag}
      aria-label="Miquel six-circle configuration canvas"
    >
      <PlaneGrid showUnitCircle={false} />

      {data.circles.map((item, i) => (
        <ClineShape
          key={i}
          cline={item.display}
          color={item.colorKey as InkKey}
          strokeWidth={item.label.startsWith('\\omega') ? 2.4 : 1.5}
          dashed={item.label.startsWith('\\Gamma')}
          opacity={item.label.startsWith('\\omega') ? 0.95 : 0.72}
          showOrientation={studio.showOrientation && item.label.startsWith('\\omega')}
        />
      ))}

      {data.pts.A && (
        <PointHandle point={data.pts.A} label="A" color="primary" draggable onPointerDown={drag.beginDrag('A')} offset={{ dx: -18, dy: -8 }} />
      )}
      {data.pts.B && (
        <PointHandle point={data.pts.B} label="B" color="primary" draggable onPointerDown={drag.beginDrag('B')} offset={{ dx: 8, dy: -10 }} />
      )}
      {data.pts.C && (
        <PointHandle point={data.pts.C} label="C" color="primary" draggable onPointerDown={drag.beginDrag('C')} offset={{ dx: 10, dy: 4 }} />
      )}
      {data.pts.D && (
        <PointHandle point={data.pts.D} label="D" color="primary" draggable onPointerDown={drag.beginDrag('D')} offset={{ dx: 10, dy: 14 }} />
      )}

      {data.pts.E && <PointHandle point={data.pts.E} label="A'" color="emerald" offset={{ dx: -20, dy: -6 }} />}
      {data.pts.F && <PointHandle point={data.pts.F} label="B'" color="emerald" offset={{ dx: 8, dy: -8 }} />}
      {data.pts.G && <PointHandle point={data.pts.G} label="C'" color="emerald" offset={{ dx: 8, dy: 12 }} />}
      {data.pts.H && (
        <PointHandle
          point={data.pts.H}
          label="D'"
          color={holds ? 'emerald' : 'crimson'}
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
          <span className="text-[#64748B]">6th circle <Tex expr="\omega_2" /></span>
          <span className={`font-semibold ${holds ? 'text-[#047857]' : 'text-[#BE123C]'}`}>
            {holds ? "✓ D' ∈ ω₂" : "× D' leaves ω₂"}
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-[#64748B]">Cline residual <Tex expr="|H_{\omega_2}(D')|" /></span>
          <span className="font-mono text-[#0F172A] tabular-nums">{formatNum(data.residual, 3)}</span>
        </div>
      </div>

      <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
        <ControlSlider id="miquel-e" label="\Gamma_1 \text{ bulge}" isMathLabel value={bulgeE} min={0.1} max={0.9} step={0.02} readout={bulgeE.toFixed(2)} onChange={setBulgeE} />
        <ControlSlider id="miquel-f" label="\Gamma_2 \text{ bulge}" isMathLabel value={bulgeF} min={0.1} max={0.9} step={0.02} readout={bulgeF.toFixed(2)} onChange={setBulgeF} />
        <ControlSlider id="miquel-g" label="\Gamma_3 \text{ bulge}" isMathLabel value={bulgeG} min={0.1} max={0.9} step={0.02} readout={bulgeG.toFixed(2)} onChange={setBulgeG} />
        <button
          type="button"
          onClick={() => setShowPlanes((v) => !v)}
          aria-pressed={showPlanes}
          className={`w-full px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer min-h-[38px] ${
            showPlanes
              ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]'
              : 'bg-white border-[#D8E0EA] text-[#475569]'
          }`}
        >
          {showPlanes ? 'Hide R³ cutting planes' : 'Show R³ cutting planes'}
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
      showSpherePlanes={showPlanes}
      sphereClines={data.circles.map((cc) => ({
        cline: cc.display,
        color: cc.colorKey as InkKey,
        showPlane: cc.label.startsWith('\\omega') || cc.label === '\\Gamma_1',
        strokeWidth: cc.label.startsWith('\\omega') ? 2.2 : 1.4,
      }))}
      spherePoints={[
        { point: data.pts.A, label: 'A', color: 'primary' },
        { point: data.pts.B, label: 'B', color: 'primary' },
        { point: data.pts.C, label: 'C', color: 'primary' },
        { point: data.pts.D, label: 'D', color: 'primary' },
        { point: data.pts.H, label: "D'", color: holds ? 'emerald' : 'crimson' },
      ]}
      hermitianEntries={data.circles.slice(0, 3).map((cc) => ({
        label: cc.label,
        cline: cc.display,
        color: cc.colorKey as InkKey,
      }))}
      statusBanner={
        !holds ? (
          <span>
            <MathText text="▲ Hypothesis broken: $A, B, C, D$ are no longer concyclic on $\omega_1$, so $D'$ drifts off the forced circle $\omega_2$." />
          </span>
        ) : undefined
      }
    />
  );
};
