import React, { useMemo, useRef, useState } from 'react';
import { c, formatNum, type Complex } from '../math/complex';
import { analyzePowerRadicalAxis } from '../math/labs';
import { useSvgDrag, worldToScreen } from '../hooks/useSvgDrag';
import { clineFromCircle } from '../math/hermitian';
import { ControlSlider } from '../components/ControlSlider';
import { GuidedLabFrame } from '../components/GuidedLabFrame';
import { Tex } from '../components/MathText';
import {
  ClineShape,
  DEFAULT_VP,
  PlaneGrid,
  PointHandle,
} from '../components/PlanePrimitives';

type PtKey = 'P' | 'O1' | 'O2' | 'O3';

const INITIAL: Record<PtKey, Complex> = {
  P: c(0.05, 1.55),
  O1: c(-1.1, -0.15),
  O2: c(1.05, -0.1),
  O3: c(0.15, -1.25),
};

export const PowerRadicalAxisLab: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [pts, setPts] = useState<Record<PtKey, Complex>>(INITIAL);
  const [r1, setR1] = useState(0.88);
  const [r2, setR2] = useState(0.76);
  const [r3, setR3] = useState(0.68);
  const [showThird, setShowThird] = useState(true);

  const drag = useSvgDrag<PtKey>(svgRef, DEFAULT_VP, (key, pos) => {
    setPts((prev) => ({ ...prev, [key]: pos }));
  });

  const data = useMemo(
    () =>
      analyzePowerRadicalAxis(
        pts.P,
        { center: pts.O1, radius: r1 },
        { center: pts.O2, radius: r2 },
        showThird ? { center: pts.O3, radius: r3 } : undefined,
      ),
    [pts, r1, r2, r3, showThird],
  );

  const snapConcentric = () => {
    setPts((prev) => ({ ...prev, O2: prev.O1 }));
  };

  const snapCollinear = () => {
    setShowThird(true);
    setPts((prev) => ({
      ...prev,
      O1: c(-1.45, 0),
      O2: c(0, 0),
      O3: c(1.45, 0),
    }));
  };

  const reset = () => {
    setPts(INITIAL);
    setR1(0.88);
    setR2(0.76);
    setR3(0.68);
    setShowThird(true);
  };

  const degenerateWarning = data.isConcentric12
    ? 'Circles $\\omega_1$ and $\\omega_2$ are concentric ($O_1 = O_2$), so their power difference is constant and no finite radical axis $\\ell_{12}$ exists.'
    : showThird && data.isCollinearCenters
      ? 'The three centres $O_1, O_2, O_3$ are collinear (or two coincide), so the three radical axes are parallel and the radical centre escapes to $\\infty$.'
      : null;

  const pScr = worldToScreen(pts.P, DEFAULT_VP);
  const o1Scr = worldToScreen(pts.O1, DEFAULT_VP);
  const o2Scr = worldToScreen(pts.O2, DEFAULT_VP);

  return (
    <GuidedLabFrame
      labNumber="1"
      title="Power of a point and radical axes"
      subtitle="Compare $\\operatorname{Pow}(P, \\omega_1)$ and $\\operatorname{Pow}(P, \\omega_2)$, watch the radical axis stay perpendicular to $O_1O_2$, and locate the radical centre of three circles."
      predict={{
        question:
          'When two circles $\\omega_1$ and $\\omega_2$ intersect at $A$ and $B$, where is their radical axis?',
        options: [
          'The perpendicular bisector of $O_1O_2$.',
          'The line $AB$ through their two intersections.',
          'The common external tangent line.',
          'The line joining their centres $O_1O_2$.',
        ],
        correctIndex: 1,
        feedback:
          'At both $A$ and $B$, the power to each circle is $0$, so $\\operatorname{Pow}(A, \\omega_1) = \\operatorname{Pow}(A, \\omega_2) = 0$. The unique line containing both is the common chord $AB$!',
      }}
      explain={[
        'The signed power of $P$ with respect to $\\omega(O, r)$ is $\\operatorname{Pow}(P, \\omega) = PO^2 - r^2$. It is positive outside $\\omega$ (equal to the squared tangent length $PT^2$), zero on $\\omega$, and negative inside $\\omega$.',
        'Subtracting $\\operatorname{Pow}(z, \\omega_1) - \\operatorname{Pow}(z, \\omega_2) = 0$ cancels the $|z|^2$ term! What remains is a linear equation: the radical axis $\\ell_{12}$, always perpendicular to the line of centres $O_1O_2$.',
        'For three circles with non-collinear centres, the intersection $K = \\ell_{12} \\cap \\ell_{23}$ satisfies $\\operatorname{Pow}(K, \\omega_1) = \\operatorname{Pow}(K, \\omega_2) = \\operatorname{Pow}(K, \\omega_3)$, so it automatically lies on $\\ell_{31}$ as well.',
      ]}
      solve={{
        prompt:
          'Three circles $\\omega_1, \\omega_2, \\omega_3$ intersect pairwise in chords $A_1B_1$, $A_2B_2$, and $A_3B_3$. Prove that these three chords are either concurrent or all parallel.',
        hints: [
          'Each common chord is the radical axis of a pair of circles.',
          'If two of the chords meet at a point $K$, compare the powers of $K$ to all three circles.',
        ],
        solution: [
          'Suppose two common chords (say $\\ell_{12}$ and $\\ell_{23}$) intersect at a point $K$.',
          'Then $\\operatorname{Pow}(K, \\omega_1) = \\operatorname{Pow}(K, \\omega_2)$ and $\\operatorname{Pow}(K, \\omega_2) = \\operatorname{Pow}(K, \\omega_3)$, hence $\\operatorname{Pow}(K, \\omega_1) = \\operatorname{Pow}(K, \\omega_3)$.',
          'Therefore $K$ also lies on the third common chord $\\ell_{31}$. If no two chords meet, all three are parallel (which happens when $O_1, O_2, O_3$ are collinear).',
        ],
      }}
      degenerateWarning={degenerateWarning}
      onReset={reset}
      controls={
        <>
          <ControlSlider
            id="lab3-r1"
            label="r_1"
            isMathLabel
            value={r1}
            min={0.35}
            max={1.4}
            step={0.05}
            readout={formatNum(r1, 2)}
            onChange={setR1}
          />
          <ControlSlider
            id="lab3-r2"
            label="r_2"
            isMathLabel
            value={r2}
            min={0.35}
            max={1.4}
            step={0.05}
            readout={formatNum(r2, 2)}
            onChange={setR2}
          />
          {showThird && (
            <ControlSlider
              id="lab3-r3"
              label="r_3"
              isMathLabel
              value={r3}
              min={0.35}
              max={1.4}
              step={0.05}
              readout={formatNum(r3, 2)}
              onChange={setR3}
            />
          )}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowThird((v) => !v)}
              className="px-3 py-1.5 text-xs font-medium bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] rounded-lg hover:bg-[#DBEAFE] cursor-pointer"
            >
              {showThird ? 'Hide 3rd circle' : 'Show 3rd circle'}
            </button>
            <button
              type="button"
              onClick={snapConcentric}
              className="px-3 py-1.5 text-xs font-medium bg-white text-[#334155] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
            >
              Concentric
            </button>
            <button
              type="button"
              onClick={snapCollinear}
              className="px-3 py-1.5 text-xs font-medium bg-white text-[#334155] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
            >
              Collinear centres
            </button>
          </div>
        </>
      }
      readouts={
        <div className="space-y-1.5 text-xs font-mono text-[#334155]">
          <div className="flex justify-between gap-2">
            <span><Tex expr="\operatorname{Pow}(P, \omega_1)" /></span>
            <span className="tabular-nums text-[#1D4ED8]">{formatNum(data.pow1, 3)}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span><Tex expr="\operatorname{Pow}(P, \omega_2)" /></span>
            <span className="tabular-nums text-[#BE123C]">{formatNum(data.pow2, 3)}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span><Tex expr="PT_1,\; PT_2" /></span>
            <span className="tabular-nums">
              {data.tangentLen1 !== null ? formatNum(data.tangentLen1, 2) : '—'},{' '}
              {data.tangentLen2 !== null ? formatNum(data.tangentLen2, 2) : '—'}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span><Tex expr="\text{Pow}_1 - \text{Pow}_2" /></span>
            <span className="tabular-nums font-semibold">
              {formatNum(data.pow1 - data.pow2, 3)}
            </span>
          </div>
          {showThird && (
            <div className="flex justify-between gap-2">
              <span>Radical centre</span>
              <span className="font-semibold text-[#047857]">
                {data.radicalCenter ? 'finite K' : '∞'}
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
        aria-label="Interactive power of a point and radical axis canvas"
      >
        <PlaneGrid vp={DEFAULT_VP} showUnitCircle={false} />
        <line x1={o1Scr.x} y1={o1Scr.y} x2={o2Scr.x} y2={o2Scr.y} stroke="#CBD5E1" strokeWidth={1.3} strokeDasharray="4 4" />

        <ClineShape cline={clineFromCircle(pts.O1, r1, 1)} vp={DEFAULT_VP} color="primary" strokeWidth={2} />
        <ClineShape cline={clineFromCircle(pts.O2, r2, 1)} vp={DEFAULT_VP} color="crimson" strokeWidth={2} />
        {showThird && (
          <ClineShape cline={clineFromCircle(pts.O3, r3, 1)} vp={DEFAULT_VP} color="slate" strokeWidth={1.8} />
        )}

        {data.radical12 && (
          <ClineShape cline={data.radical12} vp={DEFAULT_VP} color="amber" strokeWidth={2.2} />
        )}
        {showThird && data.radical23 && (
          <ClineShape cline={data.radical23} vp={DEFAULT_VP} color="amber" dashed strokeWidth={1.4} opacity={0.75} />
        )}
        {showThird && data.radical31 && (
          <ClineShape cline={data.radical31} vp={DEFAULT_VP} color="amber" dashed strokeWidth={1.4} opacity={0.75} />
        )}

        {data.tangents1.slice(0, 1).map((t, i) => {
          const ts = worldToScreen(t, DEFAULT_VP);
          return <line key={`t1-${i}`} x1={pScr.x} y1={pScr.y} x2={ts.x} y2={ts.y} stroke="#1D4ED8" strokeWidth={1.5} strokeDasharray="4 3" />;
        })}
        {data.tangents2.slice(0, 1).map((t, i) => {
          const ts = worldToScreen(t, DEFAULT_VP);
          return <line key={`t2-${i}`} x1={pScr.x} y1={pScr.y} x2={ts.x} y2={ts.y} stroke="#BE123C" strokeWidth={1.5} strokeDasharray="4 3" />;
        })}

        {showThird && data.radicalCenter && (
          <PointHandle point={data.radicalCenter} label="K" color="emerald" ring />
        )}
        <PointHandle point={pts.O1} label="O₁" color="primary" draggable onPointerDown={drag.beginDrag('O1')} />
        <PointHandle point={pts.O2} label="O₂" color="crimson" draggable onPointerDown={drag.beginDrag('O2')} />
        {showThird && (
          <PointHandle point={pts.O3} label="O₃" color="slate" draggable onPointerDown={drag.beginDrag('O3')} />
        )}
        <PointHandle point={pts.P} label="P" color="emerald" draggable onPointerDown={drag.beginDrag('P')} ring />
      </svg>
    </GuidedLabFrame>
  );
};
