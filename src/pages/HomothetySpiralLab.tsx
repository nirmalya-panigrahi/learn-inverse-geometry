import React, { useMemo, useRef, useState } from 'react';
import { c, formatNum, type Complex } from '../math/complex';
import { analyzeHomothetySpiral } from '../math/labs';
import { useSvgDrag, worldToScreen } from '../hooks/useSvgDrag';
import { GuidedLabFrame } from '../components/GuidedLabFrame';
import { Tex } from '../components/MathText';
import {
  ClineShape,
  DEFAULT_VP,
  PlaneGrid,
  PointHandle,
} from '../components/PlanePrimitives';

type PtKey = 'A' | 'B' | 'C' | 'D';

const INITIAL: Record<PtKey, Complex> = {
  A: c(-1.65, 0.15),
  B: c(-0.7, 1.05),
  C: c(0.65, 1.0),
  D: c(1.65, -0.15),
};

export const HomothetySpiralLab: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [pts, setPts] = useState<Record<PtKey, Complex>>(INITIAL);
  const [showCircles, setShowCircles] = useState(true);

  const drag = useSvgDrag<PtKey>(svgRef, DEFAULT_VP, (key, pos) => {
    setPts((prev) => ({ ...prev, [key]: pos }));
  });

  const data = useMemo(
    () => analyzeHomothetySpiral(pts.A, pts.B, pts.C, pts.D),
    [pts],
  );

  const applyPreset = (preset: 'spiral' | 'homothety' | 'rotation' | 'translation') => {
    if (preset === 'spiral') {
      setPts(INITIAL);
    } else if (preset === 'homothety') {
      setPts({
        A: c(-1.45, -0.3),
        B: c(-0.55, 0.65),
        C: c(-0.25, -0.9),
        D: c(1.55, 1.0),
      });
    } else if (preset === 'rotation') {
      setPts({
        A: c(-1.2, 0.1),
        B: c(-0.2, 0.9),
        C: c(0.45, 0.35),
        D: c(-0.35, 1.35),
      });
    } else {
      setPts({
        A: c(-1.6, -0.2),
        B: c(-0.6, 0.8),
        C: c(0.4, -0.3),
        D: c(1.4, 0.7),
      });
    }
  };

  const degenerateWarning =
    data.kind === 'degenerate'
      ? 'Segment $AB$ or $CD$ has shrunk to a point, so the similarity ratio $\\lambda = (D - C)/(B - A)$ is undefined.'
      : data.kind === 'translation'
        ? 'Since $AB \\parallel CD$ and $AB = CD$ with the same direction, $\\lambda = 1$: the map is a pure translation and its centre $S$ escapes to $\\infty$.'
        : data.kind === 'homothety'
          ? `Pure ${data.isPositiveHomothety ? 'positive' : 'negative'} homothety ($\\theta \\approx 0^\\circ$ or $180^\\circ$): lines $AC$ and $BD$ meet directly at the centre $S$.`
          : null;

  const aScr = worldToScreen(pts.A, DEFAULT_VP);
  const bScr = worldToScreen(pts.B, DEFAULT_VP);
  const cScr = worldToScreen(pts.C, DEFAULT_VP);
  const dScr = worldToScreen(pts.D, DEFAULT_VP);
  const sScr = data.center ? worldToScreen(data.center, DEFAULT_VP) : null;

  return (
    <GuidedLabFrame
      labNumber="3"
      title="Homothety and spiral similarity"
      subtitle="Drag segments $AB$ and $CD$ to watch the unique spiral centre $S$ slide onto $(PAC) \\cap (PBD)$, and see when it degenerates into a homothety, rotation, or translation."
      predict={{
        question:
          'When $S$ is the centre of the spiral similarity sending $(A, B) \\mapsto (C, D)$, what other pair of segments does $S$ relate by a second spiral similarity?',
        options: [
          'It sends $(A, D) \\mapsto (C, B)$.',
          'It sends $(A, C) \\mapsto (B, D)$.',
          'It sends $(A, B) \\mapsto (D, C)$.',
          'No other pair exists.',
        ],
        correctIndex: 1,
        feedback:
          'In complex numbers, $(C - S)/(A - S) = (D - S)/(B - S)$ rearranges immediately to $(B - S)/(A - S) = (D - S)/(C - S)$! So $\\triangle SAC \\sim \\triangle SBD$ automatically.',
      }}
      explain={[
        'Any two non-degenerate directed segments $AB$ and $CD$ determine a unique orientation-preserving similarity $f(z) = \\lambda z + \\mu$ with $\\lambda = \\dfrac{D - C}{B - A}$. Its scale factor is $k = |\\lambda|$ and rotation angle is $\\theta = \\arg(\\lambda)$.',
        'Whenever $\\lambda \\neq 1$, there is a unique fixed centre $S = \\dfrac{C - \\lambda A}{1 - \\lambda}$. If $P = AB \\cap CD$, directed angles give $\\measuredangle(SA, SC) = \\measuredangle(SB, SD) = \\measuredangle(AB, CD) = \\measuredangle(PA, PC)$, so $S$ is the second intersection of $(PAC)$ and $(PBD)$!',
        'Three special cases arise immediately from $\\lambda$: real $\\lambda \\neq 1$ gives a homothety; $|\\lambda| = 1$ with $\\lambda \\neq 1$ gives a pure rotation; and $\\lambda = 1$ gives a translation with $S = \\infty$.',
      ]}
      solve={{
        prompt:
          'Two circles $\\omega_1$ and $\\omega_2$ intersect at distinct points $P$ and $Q$. A line through $P$ meets $\\omega_1, \\omega_2$ again at $A, C$, and a second line through $P$ meets them again at $B, D$ (with all six points distinct). Prove that $Q$ is the centre of the spiral similarity sending $(A, B) \\mapsto (C, D)$.',
        hints: [
          'Show $\\measuredangle(QA, QB) = \\measuredangle(QC, QD)$ using the cyclic quads $QABP$ and $QCDP$.',
          'Then show $\\measuredangle(QA, AB) = \\measuredangle(QC, CD)$ using the collinear triples $(A, P, C)$ and $(B, P, D)$.',
        ],
        solution: [
          'Since $A, B, P, Q$ lie on $\\omega_1$ and $C, D, P, Q$ lie on $\\omega_2$, directed angles give $\\measuredangle(QA, QB) = \\measuredangle(PA, PB) = \\measuredangle(PC, PD) = \\measuredangle(QC, QD)$ (because $A, P, C$ and $B, P, D$ are collinear).',
          'Similarly, $\\measuredangle(QA, AB) = \\measuredangle(QP, PB) = \\measuredangle(QP, PD) = \\measuredangle(QC, CD)$.',
          'Having two equal pairs of directed angles implies $\\triangle QAB \\sim \\triangle QCD$ directly (same orientation), so $Q$ is the centre of the spiral similarity sending $(A, B) \\mapsto (C, D)$. Note that $AB \\parallel CD$ would give $\\measuredangle(QA, QC) = \\measuredangle(QA, QP) + \\measuredangle(QP, QC) = \\measuredangle(BA, BP) + \\measuredangle(DP, DC) = \\measuredangle(BA, CD) = 0$, forcing $Q$ to lie on $AC$ (the degenerate case $AC = PQ$, ruled out by distinctness of $A, B, C, D, P, Q$).',
        ],
      }}
      degenerateWarning={degenerateWarning}
      onReset={() => applyPreset('spiral')}
      controls={
        <>
          <div className="flex flex-wrap gap-2">
            {(['spiral', 'homothety', 'rotation', 'translation'] as const).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer capitalize ${
                  data.kind === preset
                    ? 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]'
                    : 'bg-white text-[#334155] border-[#CBD5E1] hover:bg-[#F1F5F9]'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setShowCircles((v) => !v)}
            className="w-fit px-3 py-1.5 text-xs font-medium bg-white text-[#334155] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
          >
            {showCircles ? 'Hide (PAC) & (PBD)' : 'Show (PAC) & (PBD)'}
          </button>
          <p className="text-xs text-[#64748B] leading-relaxed">
            Drag <Tex expr="A, B" /> (blue) and <Tex expr="C, D" /> (crimson) to inspect the
            centre <Tex expr="S" /> (emerald).
          </p>
        </>
      }
      readouts={
        <div className="space-y-1.5 text-xs font-mono text-[#334155]">
          <div className="flex justify-between gap-2">
            <span>Type</span>
            <span className="font-semibold text-[#0F172A] capitalize">{data.kind}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span>Scale <Tex expr="k = |\lambda|" /></span>
            <span className="tabular-nums">{formatNum(data.scaleFactor, 3)}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span>Angle <Tex expr="\theta = \arg(\lambda)" /></span>
            <span className="tabular-nums">{formatNum(data.angleDeg, 1)}°</span>
          </div>
          <div className="flex justify-between gap-2">
            <span><Tex expr="S" /> status</span>
            <span className="font-semibold text-[#047857]">
              {data.center ? 'finite S' : '∞'}
            </span>
          </div>
          {data.centerOnPACResidual !== null && (
            <div className="flex justify-between gap-2">
              <span><Tex expr="d(S, (PAC))" /></span>
              <span className="tabular-nums text-[#047857]">
                {formatNum(data.centerOnPACResidual, 5)}
              </span>
            </div>
          )}
        </div>
      }
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${DEFAULT_VP.width} ${DEFAULT_VP.height}`}
        className="w-full h-auto block select-none"
        onPointerMove={drag.handlePointerMove}
        onPointerUp={drag.endDrag}
        onPointerCancel={drag.endDrag}
        aria-label="Interactive homothety and spiral similarity canvas"
      >
        <PlaneGrid vp={DEFAULT_VP} showUnitCircle={false} />
        {showCircles && data.circlePAC && (
          <ClineShape cline={data.circlePAC} vp={DEFAULT_VP} color="primary" dashed strokeWidth={1.3} opacity={0.6} />
        )}
        {showCircles && data.circlePBD && (
          <ClineShape cline={data.circlePBD} vp={DEFAULT_VP} color="crimson" dashed strokeWidth={1.3} opacity={0.6} />
        )}

        {sScr && (
          <g opacity={0.45}>
            <line x1={sScr.x} y1={sScr.y} x2={aScr.x} y2={aScr.y} stroke="#047857" strokeWidth={1.2} strokeDasharray="3 3" />
            <line x1={sScr.x} y1={sScr.y} x2={cScr.x} y2={cScr.y} stroke="#047857" strokeWidth={1.2} strokeDasharray="3 3" />
            <line x1={sScr.x} y1={sScr.y} x2={bScr.x} y2={bScr.y} stroke="#64748B" strokeWidth={1.1} strokeDasharray="3 3" />
            <line x1={sScr.x} y1={sScr.y} x2={dScr.x} y2={dScr.y} stroke="#64748B" strokeWidth={1.1} strokeDasharray="3 3" />
          </g>
        )}

        <line x1={aScr.x} y1={aScr.y} x2={bScr.x} y2={bScr.y} stroke="#1D4ED8" strokeWidth={2.6} />
        <line x1={cScr.x} y1={cScr.y} x2={dScr.x} y2={dScr.y} stroke="#BE123C" strokeWidth={2.6} />

        {data.intersectionP && (
          <PointHandle point={data.intersectionP} label="P" color="amber" />
        )}
        {data.center && (
          <PointHandle point={data.center} label="S" color="emerald" ring />
        )}

        <PointHandle point={pts.A} label="A" color="primary" draggable onPointerDown={drag.beginDrag('A')} />
        <PointHandle point={pts.B} label="B" color="primary" draggable onPointerDown={drag.beginDrag('B')} />
        <PointHandle point={pts.C} label="C" color="crimson" draggable onPointerDown={drag.beginDrag('C')} />
        <PointHandle point={pts.D} label="D" color="crimson" draggable onPointerDown={drag.beginDrag('D')} />
      </svg>
    </GuidedLabFrame>
  );
};
