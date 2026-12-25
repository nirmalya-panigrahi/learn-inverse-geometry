import React, { useMemo, useRef, useState } from 'react';
import {
  c,
  cAbs,
  formatComplexTex,
  mobiusApply,
  type Complex,
} from '../math/complex';
import { clineFromCircle, clineFromLine } from '../math/hermitian';
import { applyPoleTiltToCline, applyPoleTiltToPoint } from '../math/sphere';
import { buildMobiusFromFixedPoints } from '../math/theorems';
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

type PtKey = 'alpha' | 'beta' | 'seed';

export const MobiusFormsLab: React.FC<Props> = (props) => {
  const { studio, onReset } = props;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [pts, setPts] = useState<Record<PtKey, Complex>>({
    alpha: c(-1.0, 0),
    beta: c(1.0, 0),
    seed: c(-0.2, 0.9),
  });
  const [logMod, setLogMod] = useState(0.35);
  const [argDeg, setArgDeg] = useState(32);
  const [showFlow, setShowFlow] = useState(true);

  const drag = useSvgDrag<PtKey>(svgRef, DEFAULT_VP, (key, pos) => {
    setPts((prev) => ({ ...prev, [key]: pos }));
  });

  const data = useMemo(() => {
    // Degenerate scrubber coalesces fixed point beta onto alpha => parabolic Jordan block!
    const effBeta = c(
      pts.beta.re + (pts.alpha.re - pts.beta.re) * studio.degenerate,
      pts.beta.im + (pts.alpha.im - pts.beta.im) * studio.degenerate,
    );
    const argRad = (argDeg * Math.PI) / 180;
    const cls = buildMobiusFromFixedPoints(pts.alpha, effBeta, logMod, argRad, 0.85);

    // Orbit sequence z_0, f(z_0), f^2(z_0), ...
    const forward: Array<Complex | null> = [pts.seed];
    let cur: Complex | null = pts.seed;
    for (let i = 0; i < 8; i++) {
      cur = mobiusApply(cls.matrix, cur);
      forward.push(cur);
    }

    // Build invariant Apollonian circle overlays around alpha & beta (or tangent circles if parabolic)
    const invariantClines = [];
    const sep = cAbs({ re: pts.alpha.re - effBeta.re, im: pts.alpha.im - effBeta.im });
    if (sep >= 0.08) {
      const ks = [0.38, 0.62, 1.61, 2.63];
      for (const k of ks) {
        const k2 = k * k;
        const center = c(
          (pts.alpha.re - k2 * effBeta.re) / (1 - k2),
          (pts.alpha.im - k2 * effBeta.im) / (1 - k2),
        );
        const radius = (k * sep) / Math.abs(1 - k2);
        invariantClines.push(applyPoleTiltToCline(clineFromCircle(center, radius), studio.poleTilt));
      }
      // Line through alpha and beta
      invariantClines.push(applyPoleTiltToCline(clineFromLine(pts.alpha, effBeta), studio.poleTilt));
    } else {
      // Parabolic tangent pencil at alpha oriented along -argRad to match 1/(w-alpha)=1/(z-alpha)+s
      const normalAng = -argRad + Math.PI / 2;
      const nx = Math.cos(normalAng);
      const ny = Math.sin(normalAng);
      for (const r of [0.45, 0.85, 1.35]) {
        invariantClines.push(
          applyPoleTiltToCline(
            clineFromCircle(c(pts.alpha.re + nx * r, pts.alpha.im + ny * r), r),
            studio.poleTilt,
          ),
        );
        invariantClines.push(
          applyPoleTiltToCline(
            clineFromCircle(c(pts.alpha.re - nx * r, pts.alpha.im - ny * r), r),
            studio.poleTilt,
          ),
        );
      }
    }

    return {
      cls,
      effBeta,
      alphaDisplay: applyPoleTiltToPoint(pts.alpha, studio.poleTilt),
      betaDisplay: applyPoleTiltToPoint(effBeta, studio.poleTilt),
      orbitDisplay: forward.map((p) => applyPoleTiltToPoint(p, studio.poleTilt)),
      invariantClines,
    };
  }, [pts, logMod, argDeg, studio.degenerate, studio.poleTilt]);

  const handleReset = () => {
    setPts({ alpha: c(-1.0, 0), beta: c(1.0, 0), seed: c(-0.2, 0.9) });
    setLogMod(0.35);
    setArgDeg(32);
    setShowFlow(true);
    onReset();
  };

  const ensureSeparateFixedPoints = () => {
    setPts((prev) => {
      const dist = Math.hypot(prev.alpha.re - prev.beta.re, prev.alpha.im - prev.beta.im);
      if (dist < 0.25) {
        return { ...prev, alpha: c(-1.0, 0), beta: c(1.0, 0) };
      }
      return prev;
    });
  };

  const applyPreset = (preset: 'elliptic' | 'hyperbolic' | 'loxodromic' | 'parabolic') => {
    if (preset === 'elliptic') {
      ensureSeparateFixedPoints();
      setLogMod(0);
      setArgDeg(40);
      props.onDegenerate(0);
    } else if (preset === 'hyperbolic') {
      ensureSeparateFixedPoints();
      setLogMod(0.55);
      setArgDeg(0);
      props.onDegenerate(0);
    } else if (preset === 'loxodromic') {
      ensureSeparateFixedPoints();
      setLogMod(0.35);
      setArgDeg(35);
      props.onDegenerate(0);
    } else {
      props.onDegenerate(1);
    }
  };

  const planeCanvas = (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${DEFAULT_VP.width} ${DEFAULT_VP.height}`}
      className="w-full h-full select-none"
      onPointerMove={drag.handlePointerMove}
      onPointerUp={drag.endDrag}
      onPointerCancel={drag.endDrag}
      aria-label="Mobius canonical forms and fixed points canvas"
    >
      <PlaneGrid showUnitCircle={false} />

      {showFlow &&
        data.invariantClines.map((H, i) => (
          <ClineShape key={i} cline={H} color="slate" strokeWidth={1.1} opacity={0.35} dashed />
        ))}

      {/* Orbit polyline & iterates */}
      {data.orbitDisplay.map((pt, i) => {
        if (!pt || Math.hypot(pt.re, pt.im) > 10) return null;
        const next = data.orbitDisplay[i + 1];
        const s1 = worldToScreen(pt, DEFAULT_VP);
        const s2 = next && Math.hypot(next.re, next.im) < 10 ? worldToScreen(next, DEFAULT_VP) : null;
        return (
          <g key={i}>
            {s2 && (
              <line
                x1={s1.x}
                y1={s1.y}
                x2={s2.x}
                y2={s2.y}
                stroke="#047857"
                strokeWidth={1.5}
                strokeOpacity={0.65}
              />
            )}
            {i > 0 && (
              <circle
                cx={s1.x}
                cy={s1.y}
                r={3.5}
                fill="#047857"
                fillOpacity={Math.max(0.35, 1 - i * 0.08)}
                stroke="#FFFFFF"
                strokeWidth={1}
              />
            )}
          </g>
        );
      })}

      {/* Fixed points */}
      {data.alphaDisplay && (
        <PointHandle
          point={data.alphaDisplay}
          label="α"
          color="primary"
          draggable
          onPointerDown={drag.beginDrag('alpha')}
          ring
          offset={{ dx: -20, dy: -10 }}
        />
      )}
      {data.cls.kind !== 'parabolic' && data.betaDisplay && (
        <PointHandle
          point={data.betaDisplay}
          label="β"
          color="crimson"
          draggable={studio.degenerate < 0.05}
          onPointerDown={drag.beginDrag('beta')}
          ring
          offset={{ dx: 10, dy: -10 }}
        />
      )}
      {data.orbitDisplay[0] && (
        <PointHandle
          point={data.orbitDisplay[0]}
          label="z₀"
          color="emerald"
          draggable
          onPointerDown={drag.beginDrag('seed')}
          offset={{ dx: 10, dy: -10 }}
        />
      )}
    </svg>
  );

  const controls = (
    <>
      <div className="bg-white border border-[#D8E0EA] rounded-lg px-3.5 py-3 space-y-2 text-xs">
        <div className="flex justify-between gap-2">
          <span className="text-[#64748B]">Canonical class</span>
          <span className="font-semibold capitalize text-[#1D4ED8]">
            {data.cls.kind}
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-[#64748B]">Normal form</span>
          <span className="text-[#0F172A]">
            <Tex expr={data.cls.conjugacyTex} />
          </span>
        </div>
        <div className="border-t border-[#EDF2F7] pt-2 flex justify-between gap-2">
          <span className="text-[#64748B]">Trace invariant</span>
          <span className="font-mono text-[#0F172A] tabular-nums">
            <Tex expr={`\\tau = ${formatComplexTex(data.cls.traceSq, 2)}`} />
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {(['elliptic', 'hyperbolic', 'loxodromic', 'parabolic'] as const).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => applyPreset(p)}
            className={`px-2 py-1.5 text-xs font-medium rounded-lg border capitalize cursor-pointer transition-colors min-h-[34px] ${
              data.cls.kind === p
                ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]'
                : 'bg-white border-[#D8E0EA] text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
        <ControlSlider
          id="mobius-logmod"
          label="\ln|\lambda|"
          isMathLabel
          value={logMod}
          min={-0.9}
          max={0.9}
          step={0.05}
          readout={Math.exp(logMod).toFixed(2)}
          onChange={setLogMod}
        />
        <ControlSlider
          id="mobius-arg"
          label="\arg\lambda"
          isMathLabel
          value={argDeg}
          min={-180}
          max={180}
          step={5}
          readout={`${argDeg}°`}
          onChange={setArgDeg}
        />
        <button
          type="button"
          onClick={() => setShowFlow((v) => !v)}
          aria-pressed={showFlow}
          className="w-full px-3 py-2 text-xs font-medium rounded-lg border border-[#D8E0EA] bg-white text-[#334155] hover:bg-[#F1F5F9] cursor-pointer min-h-[36px]"
        >
          {showFlow ? 'Hide invariant clines' : 'Show invariant clines'}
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
      sphereClines={data.invariantClines.slice(0, 4).map((H) => ({ cline: H, color: 'slate' as const, dashed: true, strokeWidth: 1.4 }))}
      spherePoints={[
        { point: data.alphaDisplay, label: 'α', color: 'primary' },
        ...(data.cls.kind !== 'parabolic' ? [{ point: data.betaDisplay, label: 'β', color: 'crimson' as const }] : []),
        { point: data.orbitDisplay[0], label: 'z₀', color: 'emerald' },
      ]}
      hermitianEntries={data.invariantClines.slice(0, 2).map((H, i) => ({
        label: `\\mathcal{I}_${i + 1}`,
        cline: H,
        color: 'slate',
      }))}
      statusBanner={
        data.cls.kind === 'parabolic' ? (
          <span>
            <MathText text="▲ Parabolic limit ($\tau = 4$): fixed points $\alpha, \beta$ coalesced into a single Jordan fixed point." />
          </span>
        ) : undefined
      }
    />
  );
};
