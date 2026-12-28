import React, { useMemo, useRef, useState } from 'react';
import { c, formatNum, type Complex } from '../math/complex';
import { analyzeInversionChoice } from '../math/labs';
import { useSvgDrag, worldToScreen } from '../hooks/useSvgDrag';
import { ControlSlider } from '../components/ControlSlider';
import { GuidedLabFrame } from '../components/GuidedLabFrame';
import { Tex } from '../components/MathText';
import {
  ClineShape,
  DEFAULT_VP,
  PlaneGrid,
  PointHandle,
} from '../components/PlanePrimitives';

type PtKey = 'O' | 'omegaC' | 'A' | 'B';

const INITIAL: Record<PtKey, Complex> = {
  O: c(-1.1, -0.3),
  omegaC: c(0.65, 0.25),
  A: c(0.25, 1.15),
  B: c(1.35, -0.45),
};

export const InversionChoiceLab: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [pts, setPts] = useState<Record<PtKey, Complex>>(INITIAL);
  const [invR, setInvR] = useState(1.25);
  const [omegaR, setOmegaR] = useState(0.95);
  const [showRays, setShowRays] = useState(true);

  const drag = useSvgDrag<PtKey>(svgRef, DEFAULT_VP, (key, pos) => {
    setPts((prev) => ({ ...prev, [key]: pos }));
  });

  const data = useMemo(
    () => analyzeInversionChoice(pts.O, invR, pts.omegaC, omegaR, pts.A, pts.B),
    [pts, invR, omegaR],
  );

  const snapCenterToCircle = () => {
    setPts((prev) => ({
      ...prev,
      O: c(prev.omegaC.re - omegaR, prev.omegaC.im),
    }));
  };

  const reset = () => {
    setPts(INITIAL);
    setInvR(1.25);
    setOmegaR(0.95);
    setShowRays(true);
  };

  const degenerateWarning = data.aAtCenter
    ? 'Point $A$ is on the inversion centre $O$, so $A\' = \\infty$ and the distance formula divides by $OA = 0$.'
    : data.bAtCenter
      ? 'Point $B$ is on the inversion centre $O$, so $B\' = \\infty$ and the distance formula divides by $OB = 0$.'
      : data.targetImageIsLine
        ? 'The inversion centre $O$ lies on $\\omega$, so the circle $\\omega$ opens into a straight line $\\omega\'$ not through $O$.'
        : null;

  const oScr = worldToScreen(pts.O, DEFAULT_VP);
  const aScr = worldToScreen(pts.A, DEFAULT_VP);
  const bScr = worldToScreen(pts.B, DEFAULT_VP);
  const aImgScr = data.AImg ? worldToScreen(data.AImg, DEFAULT_VP) : null;
  const bImgScr = data.BImg ? worldToScreen(data.BImg, DEFAULT_VP) : null;

  return (
    <GuidedLabFrame
      labNumber="2"
      title="Choose the inversion centre and radius"
      subtitle="Move $O$, adjust $R$, and compare $\\omega, A, B$ with their images $\\omega', A', B'$ before and after inversion."
      predict={{
        question:
          'When you drag the inversion centre $O$ directly onto the circle $\\omega$, what happens to its image $\\omega\'$?',
        options: [
          'It stays a circle of the same radius.',
          'It becomes a straight line not passing through $O$.',
          'It shrinks to a single point at $O$.',
          'It becomes a straight line passing through $O$.',
        ],
        correctIndex: 1,
        feedback:
          'Since $O \\in \\omega$, its image $\\omega\'$ passes through $\\infty$, making it a straight line. It does not pass through $O$ unless $\\omega$ already passed through $\\infty$ (was a line).',
      }}
      explain={[
        'Inversion in $\\Gamma(O, R)$ maps every point $X \\neq O$ to the unique point $X\'$ on ray $OX$ satisfying $OX \\cdot OX\' = R^2$. Points on $\\Gamma$ stay fixed, and $O \\leftrightarrow \\infty$.',
        'Changing the radius $R$ only scales the entire inverted picture homothetically around $O$ by factor $(R_2/R_1)^2$. Choosing the right centre $O$ is what actually simplifies the geometry.',
        'For any two points $A, B \\neq O$, similar triangles $\\triangle OAB \\sim \\triangle OB\'A\'$ give the distance scaling law $A\'B\' = \\dfrac{R^2 \\cdot AB}{OA \\cdot OB}$. Notice this breaks only when $A = O$ or $B = O$.',
      ]}
      solve={{
        prompt:
          'Two circles $\\omega_1$ and $\\omega_2$ are tangent at a point $T$, and a line $\\ell$ passes through $T$. What happens if you invert in a circle centred at $T$?',
        hints: [
          'Which objects pass through the inversion centre $T$?',
          'Remember that inversion preserves tangency (angles) and sends circles through $T$ to lines not through $T$.',
        ],
        solution: [
          'Both $\\omega_1$ and $\\omega_2$ pass through $T$, so their images $\\omega_1\'$ and $\\omega_2\'$ are two straight lines.',
          'Because $\\omega_1$ and $\\omega_2$ meet only at $T$, their images have no finite intersection, so $\\omega_1\' \\parallel \\omega_2\'$.',
          'The line $\\ell$ passes through $T$, so it stays fixed as a transversal line $\\ell\' = \\ell$ crossing both parallel lines.',
        ],
      }}
      degenerateWarning={degenerateWarning}
      onReset={reset}
      controls={
        <>
          <ControlSlider
            id="lab1-inv-r"
            label="R"
            isMathLabel
            value={invR}
            min={0.4}
            max={2.2}
            step={0.05}
            readout={formatNum(invR, 2)}
            onChange={setInvR}
          />
          <ControlSlider
            id="lab1-omega-r"
            label="r(\omega)"
            isMathLabel
            value={omegaR}
            min={0.35}
            max={1.8}
            step={0.05}
            readout={formatNum(omegaR, 2)}
            onChange={setOmegaR}
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={snapCenterToCircle}
              className="px-3 py-1.5 text-xs font-medium bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] rounded-lg hover:bg-[#DBEAFE] cursor-pointer"
            >
              Snap O onto ω
            </button>
            <button
              type="button"
              onClick={() => setShowRays((v) => !v)}
              className="px-3 py-1.5 text-xs font-medium bg-white text-[#334155] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
            >
              {showRays ? 'Hide rays' : 'Show rays'}
            </button>
          </div>
          <p className="text-xs text-[#64748B] leading-relaxed">
            Drag <Tex expr="O" /> (amber), the centre of <Tex expr="\omega" /> (blue), or points{' '}
            <Tex expr="A, B" /> (emerald).
          </p>
        </>
      }
      readouts={
        <div className="space-y-1.5 text-xs font-mono text-[#334155]">
          <div className="flex justify-between gap-2">
            <span><Tex expr="O" /> relative to <Tex expr="\omega" /></span>
            <span className="font-semibold text-[#0F172A]">{data.centerPosition}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span><Tex expr="\omega'" /> shape</span>
            <span className="font-semibold text-[#BE123C]">
              {data.targetImageIsLine ? 'line' : 'circle'}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span><Tex expr="A'B'" /></span>
            <span className="tabular-nums">
              {data.distAImgBImg !== null ? formatNum(data.distAImgBImg, 3) : '∞'}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span><Tex expr="\frac{R^2 AB}{OA\cdot OB}" /></span>
            <span className="tabular-nums">
              {data.formulaRHS !== null ? formatNum(data.formulaRHS, 3) : 'undef'}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span>Formula error</span>
            <span className="tabular-nums text-[#047857]">
              {data.formulaError !== null ? formatNum(data.formulaError, 5) : '—'}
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
        aria-label="Interactive inversion centre and radius canvas"
      >
        <PlaneGrid vp={DEFAULT_VP} showUnitCircle={false} />
        <ClineShape cline={data.invCircle} vp={DEFAULT_VP} color="amber" dashed strokeWidth={1.6} />
        <ClineShape cline={data.targetCircle} vp={DEFAULT_VP} color="primary" strokeWidth={2.2} />
        <ClineShape cline={data.targetImage} vp={DEFAULT_VP} color="crimson" strokeWidth={2.2} />

        {showRays && (
          <g opacity={0.45}>
            <line x1={oScr.x} y1={oScr.y} x2={aImgScr ? aImgScr.x : aScr.x} y2={aImgScr ? aImgScr.y : aScr.y} stroke="#047857" strokeWidth={1.2} strokeDasharray="3 3" />
            <line x1={oScr.x} y1={oScr.y} x2={aScr.x} y2={aScr.y} stroke="#047857" strokeWidth={1.2} strokeDasharray="3 3" />
            <line x1={oScr.x} y1={oScr.y} x2={bImgScr ? bImgScr.x : bScr.x} y2={bImgScr ? bImgScr.y : bScr.y} stroke="#047857" strokeWidth={1.2} strokeDasharray="3 3" />
            <line x1={oScr.x} y1={oScr.y} x2={bScr.x} y2={bScr.y} stroke="#047857" strokeWidth={1.2} strokeDasharray="3 3" />
          </g>
        )}

        <line x1={aScr.x} y1={aScr.y} x2={bScr.x} y2={bScr.y} stroke="#1D4ED8" strokeWidth={1.3} opacity={0.55} />
        {aImgScr && bImgScr && (
          <line x1={aImgScr.x} y1={aImgScr.y} x2={bImgScr.x} y2={bImgScr.y} stroke="#BE123C" strokeWidth={1.3} opacity={0.65} />
        )}

        <PointHandle point={pts.omegaC} label="C" color="primary" draggable onPointerDown={drag.beginDrag('omegaC')} />
        <PointHandle point={pts.O} label="O" color="amber" draggable onPointerDown={drag.beginDrag('O')} ring />
        <PointHandle point={pts.A} label="A" color="emerald" draggable onPointerDown={drag.beginDrag('A')} />
        <PointHandle point={pts.B} label="B" color="emerald" draggable onPointerDown={drag.beginDrag('B')} />
        {data.AImg && <PointHandle point={data.AImg} label="A'" color="crimson" />}
        {data.BImg && <PointHandle point={data.BImg} label="B'" color="crimson" />}
      </svg>
    </GuidedLabFrame>
  );
};
