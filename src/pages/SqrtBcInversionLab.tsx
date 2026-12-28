import React, { useMemo, useRef, useState } from 'react';
import { c, formatNum, type Complex } from '../math/complex';
import { analyzeSqrtBcInversion } from '../math/labs';
import { useSvgDrag, worldToScreen } from '../hooks/useSvgDrag';
import { GuidedLabFrame } from '../components/GuidedLabFrame';
import { Tex } from '../components/MathText';
import {
  ClineShape,
  DEFAULT_VP,
  PlaneGrid,
  PointHandle,
} from '../components/PlanePrimitives';

type PtKey = 'A' | 'B' | 'C';

const INITIAL: Record<PtKey, Complex> = {
  A: c(-0.45, 1.55),
  B: c(-1.55, -0.75),
  C: c(1.65, -0.75),
};

export const SqrtBcInversionLab: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [pts, setPts] = useState<Record<PtKey, Complex>>(INITIAL);
  const [showCircles, setShowCircles] = useState(true);
  const [showMidpoint, setShowMidpoint] = useState(true);

  const drag = useSvgDrag<PtKey>(svgRef, DEFAULT_VP, (key, pos) => {
    setPts((prev) => ({ ...prev, [key]: pos }));
  });

  const data = useMemo(() => analyzeSqrtBcInversion(pts.A, pts.B, pts.C), [pts]);

  const setIsosceles = () => {
    setPts({
      A: c(0, 1.65),
      B: c(-1.45, -0.8),
      C: c(1.45, -0.8),
    });
  };

  const reset = () => {
    setPts(INITIAL);
    setShowCircles(true);
    setShowMidpoint(true);
  };

  const degenerateWarning = data.isDegenerate
    ? 'Vertices $A, B, C$ are nearly collinear or coincident, so the triangle collapses and the incircle / $A$-excircle lose meaning.'
    : data.isIsosceles
      ? 'Isosceles case ($b = c$): the angle bisector $AI$ is the perpendicular bisector of $BC$, so $M = D = E$ and the inversion swaps $B, C$ symmetrically.'
      : null;

  const aScr = worldToScreen(pts.A, DEFAULT_VP);
  const bScr = worldToScreen(pts.B, DEFAULT_VP);
  const cScr = worldToScreen(pts.C, DEFAULT_VP);

  return (
    <GuidedLabFrame
      labNumber="5"
      title="$\\sqrt{bc}$ inversion: swapping $B$ and $C$"
      subtitle="Combine inversion at $A$ of radius $\\sqrt{bc}$ with reflection across the internal angle bisector $AI$ to see how $\\triangle ABC$ folds onto itself."
      predict={{
        question:
          'Under the combined map $\\Psi = \\operatorname{Ref}_{AI} \\circ \\operatorname{Inv}(A, \\sqrt{bc})$, where does the line $BC$ go?',
        options: [
          'It stays fixed as the line $BC$.',
          'It maps to the circumcircle $(ABC)$.',
          'It maps to the incircle of $\\triangle ABC$.',
          'It maps to the perpendicular bisector of $BC$.',
        ],
        correctIndex: 1,
        feedback:
          'Because $\\Psi(B) = C$, $\\Psi(C) = B$, and $\\Psi(A) = \\infty$, the line $BC$ (which does not pass through $A$) maps to the unique circle through $A, B, C$: the circumcircle $(ABC)$.',
      }}
      explain={[
        'Inversion at $A$ with radius $r = \\sqrt{bc}$ sends $B$ to a point $B_1$ on ray $AB$ with $AB_1 = bc/c = b = AC$. Reflecting across the internal angle bisector $AI$ turns ray $AB$ onto ray $AC$, so $B_1$ lands exactly on $C$.',
        'By symmetry, $\\Psi(C) = B$, and since $\\Psi$ is an involution ($\\Psi^2 = \\mathrm{id}$), it swaps the line $BC$ and the circumcircle $(ABC)$ back and forth.',
        'It also swaps the incenter $I$ and the $A$-excenter $I_A$ (because $AI \\cdot AI_A = bc$ and both lie on the bisector $AI$!), and sends the midpoint $M$ of $BC$ onto the intersection of the $A$-symmedian with $(ABC)$.',
      ]}
      solve={{
        prompt:
          'Let $M$ be the midpoint of $BC$, and let line $AM$ meet $(ABC)$ again at $X$. Prove that $\\angle BAX = \\angle MAC$ only in the isosceles case, and find the angle-bisector partner of $AM$ in general.',
        hints: [
          'Where does $\\Psi$ send the midpoint $M \\in BC$?',
          'Remember that $\\Psi$ reflects every ray through $A$ across the internal angle bisector $AI$.',
        ],
        solution: [
          'Since $M$ lies on line $BC$, its image $M\' = \\Psi(M)$ lies on the circumcircle $(ABC)$ (and is distinct from $A$).',
          'Because inversion keeps rays through $A$ fixed and reflection across $AI$ reflects rays across the bisector, ray $AM\'$ is the exact isogonal conjugate of median $AM$, the $A$-symmedian.',
          'Thus $\\angle BAM\' = \\angle MAC$ for every triangle. The median $AM$ agrees with the symmedian $AM\'$ precisely when $AB = AC$ (isosceles at $A$).',
        ],
      }}
      degenerateWarning={degenerateWarning}
      onReset={reset}
      controls={
        <>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={setIsosceles}
              className="px-3 py-1.5 text-xs font-medium bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] rounded-lg hover:bg-[#DBEAFE] cursor-pointer"
            >
              Test b = c
            </button>
            <button
              type="button"
              onClick={() => setShowCircles((v) => !v)}
              className="px-3 py-1.5 text-xs font-medium bg-white text-[#334155] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
            >
              {showCircles ? 'Hide in/excircle' : 'Show in/excircle'}
            </button>
            <button
              type="button"
              onClick={() => setShowMidpoint((v) => !v)}
              className="px-3 py-1.5 text-xs font-medium bg-white text-[#334155] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
            >
              {showMidpoint ? 'Hide M → M′' : 'Show M → M′'}
            </button>
          </div>
          <p className="text-xs text-[#64748B] leading-relaxed">
            Drag vertices <Tex expr="A, B, C" /> to watch <Tex expr="r = \sqrt{bc}" />, the
            reflection axis <Tex expr="AI" />, and the swapped points update live.
          </p>
        </>
      }
      readouts={
        <div className="space-y-1.5 text-xs font-mono text-[#334155]">
          <div className="flex justify-between gap-2">
            <span><Tex expr="b = AC,\; c = AB" /></span>
            <span className="tabular-nums">
              {formatNum(data.b, 2)}, {formatNum(data.cLen, 2)}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span><Tex expr="r = \sqrt{bc}" /></span>
            <span className="font-semibold text-[#92400E] tabular-nums">
              {formatNum(data.radius, 3)}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span><Tex expr="|\Psi(B) - C|" /></span>
            <span className="tabular-nums text-[#047857]">{formatNum(data.swapErrorB, 5)}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span><Tex expr="|\Psi(C) - B|" /></span>
            <span className="tabular-nums text-[#047857]">{formatNum(data.swapErrorC, 5)}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span><Tex expr="|\Psi(I) - I_A|" /></span>
            <span className="tabular-nums text-[#047857]">
              {formatNum(data.incenterSwapError, 5)}
            </span>
          </div>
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
        aria-label="Interactive sqrt(bc) inversion canvas"
      >
        <PlaneGrid vp={DEFAULT_VP} showUnitCircle={false} />
        <ClineShape cline={data.invCircle} vp={DEFAULT_VP} color="amber" dashed strokeWidth={1.4} opacity={0.75} />
        <ClineShape cline={data.bisectorLine} vp={DEFAULT_VP} color="amber" strokeWidth={1.4} opacity={0.7} />
        <ClineShape cline={data.circumcircle} vp={DEFAULT_VP} color="primary" strokeWidth={2} />
        <ClineShape cline={data.lineBC} vp={DEFAULT_VP} color="crimson" strokeWidth={1.6} dashed />

        {showCircles && !data.isDegenerate && (
          <>
            <ClineShape cline={data.incircle} vp={DEFAULT_VP} color="emerald" strokeWidth={1.5} opacity={0.8} />
            <ClineShape cline={data.excircle} vp={DEFAULT_VP} color="slate" dashed strokeWidth={1.3} opacity={0.65} />
          </>
        )}

        <polygon
          points={`${aScr.x},${aScr.y} ${bScr.x},${bScr.y} ${cScr.x},${cScr.y}`}
          fill="#EFF6FF"
          fillOpacity={0.28}
          stroke="#1E293B"
          strokeWidth={1.8}
        />

        {!data.isDegenerate && (
          <>
            <PointHandle point={data.I} label="I" color="emerald" />
            <PointHandle point={data.IA} label="Iₐ" color="slate" />
            {showMidpoint && (
              <>
                <PointHandle point={data.M} label="M" color="crimson" />
                <PointHandle point={data.MImg} label="M′" color="primary" />
              </>
            )}
          </>
        )}

        <PointHandle point={pts.A} label="A" color="amber" draggable onPointerDown={drag.beginDrag('A')} ring />
        <PointHandle point={pts.B} label="B" color="primary" draggable onPointerDown={drag.beginDrag('B')} />
        <PointHandle point={pts.C} label="C" color="crimson" draggable onPointerDown={drag.beginDrag('C')} />
      </svg>
    </GuidedLabFrame>
  );
};
