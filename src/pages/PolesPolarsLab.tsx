import React, { useMemo, useRef, useState } from 'react';
import { c, formatNum, type Complex } from '../math/complex';
import { clineFromCircle, clineToGeometry } from '../math/hermitian';
import { analyzePolePolar } from '../math/labs';
import { useSvgDrag, worldToScreen } from '../hooks/useSvgDrag';
import { GuidedLabFrame } from '../components/GuidedLabFrame';
import { Tex } from '../components/MathText';
import {
  ClineShape,
  DEFAULT_VP,
  PlaneGrid,
  PointHandle,
} from '../components/PlanePrimitives';

type PtKey = 'P' | 'Q';

const CENTER = c(0, 0);
const RADIUS = 1.15;

const INITIAL: Record<PtKey, Complex> = {
  P: c(1.95, 0.35),
  Q: c(-0.3, 1.55),
};

export const PolesPolarsLab: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [pts, setPts] = useState<Record<PtKey, Complex>>(INITIAL);
  const [showLaHire, setShowLaHire] = useState(true);

  const drag = useSvgDrag<PtKey>(svgRef, DEFAULT_VP, (key, pos) => {
    setPts((prev) => ({ ...prev, [key]: pos }));
  });

  const data = useMemo(
    () => analyzePolePolar(pts.P, pts.Q, CENTER, RADIUS),
    [pts],
  );

  const snapQOntoPolarP = () => {
    if (!data.polar) return;
    const g = clineToGeometry(data.polar);
    if (g.kind === 'line') {
      setShowLaHire(true);
      setPts((prev) => ({
        ...prev,
        Q: c(g.point.re + g.dir.re * 0.9, g.point.im + g.dir.im * 0.9),
      }));
    }
  };

  const snapPToCircle = () => {
    setPts((prev) => ({ ...prev, P: c(RADIUS, 0) }));
  };

  const snapPToCenter = () => {
    setPts((prev) => ({ ...prev, P: CENTER }));
  };

  const reset = () => {
    setPts(INITIAL);
    setShowLaHire(true);
  };

  const degenerateWarning =
    data.kind === 'at-center'
      ? 'Point $P$ is at the circle centre $O$, so its polar $p$ is the line at infinity $\\ell_\\infty$.'
      : data.kind === 'on-circle'
        ? 'Point $P$ lies on $\\omega$, so its polar $p$ is simply the tangent line to $\\omega$ at $P$.'
        : null;

  const oScr = worldToScreen(CENTER, DEFAULT_VP);
  const pScr = worldToScreen(pts.P, DEFAULT_VP);
  const xScr = worldToScreen(data.diameterX, DEFAULT_VP);
  const yScr = worldToScreen(data.diameterY, DEFAULT_VP);

  return (
    <GuidedLabFrame
      labNumber="4"
      title="Poles, polars, and La Hire's theorem"
      subtitle="Move $P$ inside, on, or outside the circle $\\omega$ to watch its polar $p$ switch between the exterior line, tangent, and chord of contact, and test La Hire reciprocity with $Q$."
      predict={{
        question:
          'When you put point $Q$ anywhere on the polar line $p$ of point $P$, what is true about the polar line $q$ of $Q$?',
        options: [
          '$q$ is parallel to $p$.',
          '$q$ is perpendicular to $p$.',
          '$q$ always passes through $P$.',
          '$q$ is tangent to $\\omega$.',
        ],
        correctIndex: 2,
        feedback:
          'By La Hire’s theorem, $Q \\in p \\iff \\overrightarrow{OP} \\cdot \\overrightarrow{OQ} = r^2 \\iff P \\in q$. The symmetric dot product makes incidence completely reciprocal!',
      }}
      explain={[
        'For any point $P \\neq O$, its polar $p$ with respect to $\\omega(O, r)$ is the line perpendicular to $OP$ passing through the inverse point $P\'$ (where $OP \\cdot OP\' = r^2$). Equivalently, $p = \\{X : \\overrightarrow{OP} \\cdot \\overrightarrow{OX} = r^2\\}$.',
        'That dot-product definition immediately proves La Hire’s theorem: $Q \\in p \\iff \\overrightarrow{OP} \\cdot \\overrightarrow{OQ} = r^2 \\iff P \\in q$.',
        'Along the diameter $XY$ on line $OP$, the inverse pair $(P, P\')$ satisfies $(X, Y; P, P\') = -1$ whenever $P$ is not on $\\omega$ or at $O$.',
      ]}
      solve={{
        prompt:
          'A point $P$ lies outside $\\omega$, and its two tangents touch $\\omega$ at $T_1, T_2$. A secant through $P$ cuts $\\omega$ at $A, B$ and cuts the chord $T_1T_2$ at $M$. Prove that $(A, B; P, M) = -1$.',
        hints: [
          'What is the polar line of $P$ with respect to $\\omega$?',
          'Compare with a second point $M$ lying on $T_1T_2$ using La Hire’s theorem.',
        ],
        solution: [
          'The chord of contact $T_1T_2$ is the polar of $P$ with respect to $\\omega$.',
          'Since $M \\in T_1T_2$, La Hire’s theorem says $P$ lies on the polar $m$ of $M$.',
          'In the projective plane, a line through $P$ meets a circle $\\omega$ at $A, B$ and the polar of $P$ at $M$ if and only if $(A, B; P, M) = -1$. (To prove it directly: invert at $M$ or project onto the circle via a tangent-based pencil.)',
        ],
      }}
      degenerateWarning={degenerateWarning}
      onReset={reset}
      controls={
        <>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={snapQOntoPolarP}
              className="px-3 py-1.5 text-xs font-medium bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] rounded-lg hover:bg-[#DBEAFE] cursor-pointer"
            >
              Put Q on polar p
            </button>
            <button
              type="button"
              onClick={snapPToCircle}
              className="px-3 py-1.5 text-xs font-medium bg-white text-[#334155] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
            >
              P on ω
            </button>
            <button
              type="button"
              onClick={snapPToCenter}
              className="px-3 py-1.5 text-xs font-medium bg-white text-[#334155] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
            >
              P at O
            </button>
            <button
              type="button"
              onClick={() => setShowLaHire((v) => !v)}
              className="px-3 py-1.5 text-xs font-medium bg-white text-[#334155] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
            >
              {showLaHire ? 'Hide Q & q' : 'Show Q & q'}
            </button>
          </div>
          <p className="text-xs text-[#64748B] leading-relaxed">
            Drag <Tex expr="P" /> (blue) and <Tex expr="Q" /> (emerald). Notice that when{' '}
            <Tex expr="Q" /> sits on <Tex expr="p" />, <Tex expr="P" /> lands on <Tex expr="q" />.
          </p>
        </>
      }
      readouts={
        <div className="space-y-1.5 text-xs font-mono text-[#334155]">
          <div className="flex justify-between gap-2">
            <span><Tex expr="P" /> position</span>
            <span className="font-semibold text-[#0F172A]">{data.kind}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span><Tex expr="(X, Y; P, P')" /></span>
            <span className="tabular-nums text-[#047857]">
              {data.harmonicCrossRatio !== null ? formatNum(data.harmonicCrossRatio, 3) : '—'}
            </span>
          </div>
          {showLaHire && (
            <>
              <div className="flex justify-between gap-2">
                <span><Tex expr="d(Q, p)" /></span>
                <span className="tabular-nums">
                  {data.qOnPolarPResidual !== null ? formatNum(data.qOnPolarPResidual, 3) : '∞'}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span><Tex expr="d(P, q)" /></span>
                <span className="tabular-nums">
                  {data.pOnPolarQResidual !== null ? formatNum(data.pOnPolarQResidual, 3) : '∞'}
                </span>
              </div>
            </>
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
        aria-label="Interactive poles and polars canvas"
      >
        <PlaneGrid vp={DEFAULT_VP} showUnitCircle={false} />
        <ClineShape cline={clineFromCircle(CENTER, RADIUS, 1)} vp={DEFAULT_VP} color="slate" strokeWidth={2.2} />

        {data.kind !== 'at-center' && (
          <line x1={xScr.x} y1={xScr.y} x2={yScr.x} y2={yScr.y} stroke="#CBD5E1" strokeWidth={1.3} strokeDasharray="4 4" />
        )}
        {data.inversePoint && (() => {
          const pDist = Math.hypot(pts.P.re - CENTER.re, pts.P.im - CENTER.im);
          const invDist = Math.hypot(
            data.inversePoint.re - CENTER.re,
            data.inversePoint.im - CENTER.im,
          );
          const rayLen = Math.min(4.2, Math.max(pDist, invDist));
          const ux = pDist > 1e-6 ? (pts.P.re - CENTER.re) / pDist : 1;
          const uy = pDist > 1e-6 ? (pts.P.im - CENTER.im) / pDist : 0;
          const tip = worldToScreen(c(CENTER.re + ux * rayLen, CENTER.im + uy * rayLen), DEFAULT_VP);
          return (
            <line
              x1={oScr.x}
              y1={oScr.y}
              x2={tip.x}
              y2={tip.y}
              stroke="#94A3B8"
              strokeWidth={1.2}
              opacity={0.75}
            />
          );
        })()}

        {data.polar && (
          <ClineShape cline={data.polar} vp={DEFAULT_VP} color="primary" strokeWidth={2.2} />
        )}
        {showLaHire && data.polarQ && (
          <ClineShape cline={data.polarQ} vp={DEFAULT_VP} color="emerald" dashed strokeWidth={1.8} />
        )}

        {data.kind === 'outside' &&
          data.tangents.map((t, idx) => {
            const ts = worldToScreen(t, DEFAULT_VP);
            return (
              <React.Fragment key={idx}>
                <line x1={pScr.x} y1={pScr.y} x2={ts.x} y2={ts.y} stroke="#BE123C" strokeWidth={1.4} strokeDasharray="4 3" />
                <PointHandle point={t} label={idx === 0 ? 'T₁' : 'T₂'} color="crimson" />
              </React.Fragment>
            );
          })}

        <PointHandle point={CENTER} label="O" color="slate" />
        {data.inversePoint && data.kind !== 'on-circle' && (
          <PointHandle point={data.inversePoint} label="P′" color="amber" />
        )}
        <PointHandle point={pts.P} label="P" color="primary" draggable onPointerDown={drag.beginDrag('P')} ring />
        {showLaHire && (
          <PointHandle point={pts.Q} label="Q" color="emerald" draggable onPointerDown={drag.beginDrag('Q')} />
        )}
      </svg>
    </GuidedLabFrame>
  );
};
