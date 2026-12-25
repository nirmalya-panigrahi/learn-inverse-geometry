import React, { useMemo, useRef, useState } from 'react';
import { c, cAbs, cScale, cSub, formatNum, type Complex, type MobiusMatrix } from '../math/complex';
import {
  applyMobiusToCline,
  clineFromCircle,
  clineIntersectionAngle,
  clineOrientedAngleAt,
  clineTangentAt,
  hermitianInner,
  intersectClines,
  invertClineAcrossCline,
  invertPointAcrossCline,
  type HermitianCline,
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

type PtKey = 'c1' | 'c2' | 'origin';

/**
 * Draws oriented tangent vectors and a shaded signed angle wedge from H1 -> H2 at point P.
 */
const OrientedAngleWedge: React.FC<{
  P: Complex;
  H1: HermitianCline;
  H2: HermitianCline;
  signedDeg: number;
  isImage?: boolean;
}> = ({ P, H1, H2, signedDeg, isImage = false }) => {
  if (!Number.isFinite(signedDeg) || Math.hypot(P.re, P.im) > 10) return null;
  const sP = worldToScreen(P, DEFAULT_VP);
  const t1 = clineTangentAt(H1, P);
  const t2 = clineTangentAt(H2, P);
  const len = isImage ? 44 : 52;
  const arcR = isImage ? 22 : 27;

  // Screen coordinates flip y downward
  const e1 = { x: sP.x + t1.re * len, y: sP.y - t1.im * len };
  const e2 = { x: sP.x + t2.re * len, y: sP.y - t2.im * len };

  const a1 = Math.atan2(-t1.im, t1.re);
  const a2 = Math.atan2(-t2.im, t2.re);
  const start = { x: sP.x + Math.cos(a1) * arcR, y: sP.y + Math.sin(a1) * arcR };
  const end = { x: sP.x + Math.cos(a2) * arcR, y: sP.y + Math.sin(a2) * arcR };
  // In screen coords, math CCW (signedDeg > 0) corresponds to SVG sweep=0
  const sweep = signedDeg >= 0 ? 0 : 1;
  const arcPath = `M ${sP.x.toFixed(1)} ${sP.y.toFixed(1)} L ${start.x.toFixed(1)} ${start.y.toFixed(1)} A ${arcR} ${arcR} 0 0 ${sweep} ${end.x.toFixed(1)} ${end.y.toFixed(1)} Z`;
  const rimPath = `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} A ${arcR} ${arcR} 0 0 ${sweep} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
  const midMathRad = Math.atan2(t1.im, t1.re) + ((signedDeg * Math.PI) / 180) * 0.5;
  const lblX = sP.x + Math.cos(midMathRad) * (arcR + 13);
  const lblY = sP.y - Math.sin(midMathRad) * (arcR + 13);

  const color = signedDeg >= 0 ? '#047857' : '#BE123C';
  return (
    <g pointerEvents="none">
      <path d={arcPath} fill={color} fillOpacity={0.14} />
      <path
        d={rimPath}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeDasharray={isImage ? '3 2' : undefined}
      />
      <line
        x1={sP.x}
        y1={sP.y}
        x2={e1.x}
        y2={e1.y}
        stroke="#1D4ED8"
        strokeWidth={1.8}
        strokeDasharray={isImage ? '4 3' : undefined}
      />
      <line
        x1={sP.x}
        y1={sP.y}
        x2={e2.x}
        y2={e2.y}
        stroke="#BE123C"
        strokeWidth={1.8}
        strokeDasharray={isImage ? '4 3' : undefined}
      />
      <text
        x={lblX}
        y={lblY + 4}
        fill={color}
        fontSize={10.5}
        fontWeight={600}
        fontFamily="IBM Plex Mono, monospace"
        textAnchor="middle"
        style={{ paintOrder: 'stroke', stroke: '#FFFFFF', strokeWidth: 3 }}
      >
        {signedDeg >= 0 ? `+${Math.round(signedDeg)}°` : `${Math.round(signedDeg)}°`}
      </text>
    </g>
  );
};

export const ConformalAngleLab: React.FC<Props> = (props) => {
  const { studio, onReset, onDegenerate } = props;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [pts, setPts] = useState<Record<PtKey, Complex>>({
    c1: c(-0.75, 0.25),
    c2: c(0.65, 0.1),
    origin: c(-1.45, -1.05),
  });
  const [r1, setR1] = useState(1.1);
  const [r2, setR2] = useState(1.05);
  const [mode, setMode] = useState<'mobius' | 'inversion'>('inversion');

  const drag = useSvgDrag<PtKey>(svgRef, DEFAULT_VP, (key, pos) => {
    setPts((prev) => ({ ...prev, [key]: pos }));
  });

  const computed = useMemo(() => {
    const H1Base = clineFromCircle(pts.c1, r1, 1);
    const H2Base = clineFromCircle(pts.c2, r2, 1);
    const rawHits = intersectClines(H1Base, H2Base);
    const hasHit = rawHits.length > 0;
    const hitP: Complex | null = rawHits[0] ?? null;

    // Degenerate scrubber drives map center O straight onto intersection point P (when present)
    const effO = hitP
      ? c(
          pts.origin.re + (hitP.re - pts.origin.re) * studio.degenerate,
          pts.origin.im + (hitP.im - pts.origin.im) * studio.degenerate,
        )
      : pts.origin;

    const invCircle = clineFromCircle(effO, 0.9, 1);
    let H1ImgBase = H1Base;
    let H2ImgBase = H2Base;
    let hitImg: Complex | null = null;

    if (mode === 'inversion') {
      H1ImgBase = invertClineAcrossCline(H1Base, invCircle);
      H2ImgBase = invertClineAcrossCline(H2Base, invCircle);
      hitImg = hitP ? invertPointAcrossCline(hitP, invCircle) : null;
    } else {
      // Bound |oSafe| <= 2 so det(M) = 1 - 0.1125 |oSafe|^2 >= 0.55 everywhere
      const oLen = cAbs(effO);
      const oSafe = oLen > 2 ? cScale(effO, 2 / oLen) : effO;
      const M: MobiusMatrix = {
        a: c(1, 0),
        b: c(-oSafe.re * 0.45, -oSafe.im * 0.45),
        c: c(-oSafe.re * 0.25, oSafe.im * 0.25),
        d: c(1, 0),
      };
      H1ImgBase = applyMobiusToCline(M, H1Base);
      H2ImgBase = applyMobiusToCline(M, H2Base);
      const qHits = intersectClines(H1ImgBase, H2ImgBase);
      hitImg = qHits[0] ?? null;
    }

    const baseAngleInfo = clineIntersectionAngle(H1Base, H2Base);
    const imgAngleInfo = clineIntersectionAngle(H1ImgBase, H2ImgBase);
    const innerBefore = hermitianInner(H1Base, H2Base);
    const signedBefore =
      rawHits.length > 0 ? (clineOrientedAngleAt(H1Base, H2Base, hitP) * 180) / Math.PI : NaN;
    const signedAfter =
      hitImg && Number.isFinite(signedBefore)
        ? (clineOrientedAngleAt(H1ImgBase, H2ImgBase, hitImg) * 180) / Math.PI
        : NaN;

    const H1 = applyPoleTiltToCline(H1Base, studio.poleTilt);
    const H2 = applyPoleTiltToCline(H2Base, studio.poleTilt);
    const H1Img = applyPoleTiltToCline(H1ImgBase, studio.poleTilt);
    const H2Img = applyPoleTiltToCline(H2ImgBase, studio.poleTilt);
    const O = applyPoleTiltToPoint(effO, studio.poleTilt);
    const P = hitP ? applyPoleTiltToPoint(hitP, studio.poleTilt) : null;
    const PImg = hitImg ? applyPoleTiltToPoint(hitImg, studio.poleTilt) : null;
    const C1Disp = applyPoleTiltToPoint(pts.c1, studio.poleTilt);
    const C2Disp = applyPoleTiltToPoint(pts.c2, studio.poleTilt);

    return {
      H1,
      H2,
      H1Img,
      H2Img,
      invCircle: applyPoleTiltToCline(invCircle, studio.poleTilt),
      O,
      P,
      PImg,
      C1Disp,
      C2Disp,
      hasHit,
      baseAngleInfo,
      imgAngleInfo,
      innerBefore,
      signedBefore,
      signedAfter,
      hitDistToO: hitP ? Math.hypot(cSub(hitP, effO).re, cSub(hitP, effO).im) : Number.POSITIVE_INFINITY,
    };
  }, [pts, r1, r2, mode, studio.degenerate, studio.poleTilt]);

  const applyAnglePreset = (kind: 'orthogonal' | 'tangent' | 'oblique') => {
    onDegenerate(0);
    if (kind === 'orthogonal') {
      setR1(1.0);
      setR2(1.0);
      setPts((prev) => ({ ...prev, c1: c(-Math.SQRT1_2, 0.1), c2: c(Math.SQRT1_2, 0.1) }));
    } else if (kind === 'tangent') {
      setR1(0.95);
      setR2(0.85);
      setPts((prev) => ({ ...prev, c1: c(-0.9, 0.1), c2: c(0.9, 0.1) }));
    } else {
      setR1(1.1);
      setR2(1.05);
      setPts((prev) => ({ ...prev, c1: c(-0.75, 0.25), c2: c(0.65, 0.1) }));
    }
  };

  const handleReset = () => {
    setPts({ c1: c(-0.75, 0.25), c2: c(0.65, 0.1), origin: c(-1.45, -1.05) });
    setR1(1.1);
    setR2(1.05);
    setMode('inversion');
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
      aria-label="Conformal angles and orientation flip canvas"
    >
      <PlaneGrid showUnitCircle={false} />

      {/* Reference inversion circle */}
      {mode === 'inversion' && (
        <ClineShape cline={computed.invCircle} color="amber" strokeWidth={1.3} dashed opacity={0.7} />
      )}

      {/* Original clines */}
      <ClineShape
        cline={computed.H1}
        color="primary"
        strokeWidth={2.2}
        showOrientation={studio.showOrientation}
      />
      <ClineShape
        cline={computed.H2}
        color="crimson"
        strokeWidth={2.2}
        showOrientation={studio.showOrientation}
      />

      {/* Transformed clines */}
      <ClineShape
        cline={computed.H1Img}
        color="primary"
        strokeWidth={1.8}
        dashed
        opacity={0.75}
        showOrientation={studio.showOrientation}
      />
      <ClineShape
        cline={computed.H2Img}
        color="crimson"
        strokeWidth={1.8}
        dashed
        opacity={0.75}
        showOrientation={studio.showOrientation}
      />

      {/* Oriented tangent vectors & signed angle wedges */}
      {studio.showOrientation && computed.P && (
        <OrientedAngleWedge
          P={computed.P}
          H1={computed.H1}
          H2={computed.H2}
          signedDeg={computed.signedBefore}
        />
      )}
      {studio.showOrientation && computed.PImg && (
        <OrientedAngleWedge
          P={computed.PImg}
          H1={computed.H1Img}
          H2={computed.H2Img}
          signedDeg={computed.signedAfter}
          isImage
        />
      )}

      {computed.P && <PointHandle point={computed.P} label="P" color="emerald" offset={{ dx: 8, dy: -10 }} />}
      {computed.PImg && Math.hypot(computed.PImg.re, computed.PImg.im) < 12 && (
        <PointHandle point={computed.PImg} label="P'" color="emerald" offset={{ dx: 8, dy: 14 }} />
      )}

      {computed.C1Disp && (
        <PointHandle
          point={computed.C1Disp}
          label="O₁"
          color="primary"
          draggable={Math.abs(studio.poleTilt) < 0.02}
          onPointerDown={drag.beginDrag('c1')}
          offset={{ dx: -24, dy: -8 }}
        />
      )}
      {computed.C2Disp && (
        <PointHandle
          point={computed.C2Disp}
          label="O₂"
          color="crimson"
          draggable={Math.abs(studio.poleTilt) < 0.02}
          onPointerDown={drag.beginDrag('c2')}
          offset={{ dx: 10, dy: -8 }}
        />
      )}
      {computed.O && (
        <PointHandle
          point={computed.O}
          label="O"
          color="amber"
          draggable={studio.degenerate < 0.05}
          onPointerDown={drag.beginDrag('origin')}
          ring
          offset={{ dx: 10, dy: 12 }}
        />
      )}
    </svg>
  );

  const controls = (
    <>
      <div className="space-y-2.5">
        <div className="text-xs font-medium text-[#64748B]">Transformation type</div>
        <div className="grid grid-cols-2 gap-1 p-0.5 bg-[#E6ECF3] rounded-lg">
          <button
            type="button"
            onClick={() => setMode('mobius')}
            className={`px-2.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer min-h-[36px] ${
              mode === 'mobius' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#475569]'
            }`}
          >
            Möbius
          </button>
          <button
            type="button"
            onClick={() => setMode('inversion')}
            className={`px-2.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer min-h-[36px] ${
              mode === 'inversion' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#475569]'
            }`}
          >
            Inversion
          </button>
        </div>
        <div className="text-xs text-[#475569]">
          <MathText
            text={
              mode === 'mobius'
                ? 'Holomorphic map $f \\in \\operatorname{PGL}_2(\\mathbb{C})$: preserves $+\\theta$.'
                : 'Anti-holomorphic inversion across $O$: sends $\\theta \\mapsto -\\theta$.'
            }
          />
        </div>
      </div>

      <div className="bg-white border border-[#D8E0EA] rounded-lg px-3.5 py-3 space-y-2 text-xs">
        <div className="flex justify-between gap-2">
          <span className="text-[#64748B]">Magnitude <Tex expr="|\theta|" /></span>
          <span className="font-mono text-[#0F172A] tabular-nums">
            {Number.isFinite(computed.baseAngleInfo.degrees)
              ? `${formatNum(computed.baseAngleInfo.degrees, 1)}°`
              : 'disjoint'}
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-[#64748B]">Image <Tex expr="|\theta'|" /></span>
          <span className="font-mono text-[#047857] tabular-nums font-medium">
            {Number.isFinite(computed.imgAngleInfo.degrees)
              ? `${formatNum(computed.imgAngleInfo.degrees, 1)}°`
              : 'disjoint'}
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-[#64748B]">Inner prod.</span>
          <span className="font-mono text-[#0F172A] tabular-nums">
            <Tex expr={`\\langle H_1, H_2 \\rangle = ${formatNum(computed.innerBefore, 2)}`} />
          </span>
        </div>
        <div className="border-t border-[#EDF2F7] pt-2 flex justify-between gap-2">
          <span className="text-[#64748B]">Signed <Tex expr="\theta \to \theta'" /></span>
          <span className="font-mono text-[#0F172A] tabular-nums">
            {Number.isFinite(computed.signedBefore) && Number.isFinite(computed.signedAfter)
              ? `${formatNum(computed.signedBefore, 0)}° → ${formatNum(computed.signedAfter, 0)}°`
              : '—'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        <button
          type="button"
          onClick={() => applyAnglePreset('orthogonal')}
          className="px-2 py-1.5 text-[11px] font-medium rounded-lg border border-[#D8E0EA] bg-white text-[#334155] hover:bg-[#F1F5F9] cursor-pointer min-h-[34px]"
        >
          90°
        </button>
        <button
          type="button"
          onClick={() => applyAnglePreset('tangent')}
          className="px-2 py-1.5 text-[11px] font-medium rounded-lg border border-[#D8E0EA] bg-white text-[#334155] hover:bg-[#F1F5F9] cursor-pointer min-h-[34px]"
        >
          Tangent
        </button>
        <button
          type="button"
          onClick={() => applyAnglePreset('oblique')}
          className="px-2 py-1.5 text-[11px] font-medium rounded-lg border border-[#D8E0EA] bg-white text-[#334155] hover:bg-[#F1F5F9] cursor-pointer min-h-[34px]"
        >
          Oblique
        </button>
      </div>

      <div className="space-y-3 border-t border-[#E2E8F0] pt-3">
        <ControlSlider
          id="r1-slider"
          label="r_1"
          isMathLabel
          value={r1}
          min={0.5}
          max={1.7}
          step={0.05}
          readout={r1.toFixed(2)}
          onChange={setR1}
        />
        <ControlSlider
          id="r2-slider"
          label="r_2"
          isMathLabel
          value={r2}
          min={0.5}
          max={1.7}
          step={0.05}
          readout={r2.toFixed(2)}
          onChange={setR2}
        />
      </div>

      <div className="text-xs text-[#64748B] leading-relaxed border-t border-[#E2E8F0] pt-2">
        Solid curves are <Tex expr="C_1, C_2" />; dashed curves are <Tex expr="C_1', C_2'" />. Green wedges show <Tex expr="+\theta" />, crimson wedges show <Tex expr="-\theta" />.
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
        { cline: computed.H1, color: 'primary', showPlane: true },
        { cline: computed.H2, color: 'crimson', showPlane: true },
        { cline: computed.H1Img, color: 'primary', dashed: true },
        { cline: computed.H2Img, color: 'crimson', dashed: true },
      ]}
      spherePoints={[
        ...(computed.P ? [{ point: computed.P, label: 'P', color: 'emerald' as const }] : []),
        ...(computed.O ? [{ point: computed.O, label: 'O', color: 'amber' as const }] : []),
      ]}
      hermitianEntries={[
        { label: 'C_1', cline: computed.H1, color: 'primary' },
        { label: 'C_2', cline: computed.H2, color: 'crimson' },
        { label: "C_1'", cline: computed.H1Img, color: 'primary' },
      ]}
      statusBanner={
        !computed.hasHit ? (
          <span>
            <MathText text="▲ Circles $C_1$ and $C_2$ are disjoint: no real intersection point $P$ exists to invert onto $\infty$." />
          </span>
        ) : mode === 'inversion' && computed.hitDistToO < 0.08 ? (
          <span>
            <MathText text="▲ Pole $O$ meets $P = C_1 \cap C_2$: both circles straighten into Euclidean lines preserving $|\theta|$ (parallel lines when tangent)." />
          </span>
        ) : undefined
      }
    />
  );
};
