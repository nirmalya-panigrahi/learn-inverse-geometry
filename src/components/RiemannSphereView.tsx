import React, { useRef } from 'react';
import type { Complex } from '../math/complex';
import type { HermitianCline } from '../math/hermitian';
import {
  cameraProject,
  clineToSpherePlane,
  sampleClineOnSphere,
  stereographicLift,
  v3Add,
  v3Cross,
  v3Normalize,
  v3Scale,
  type Vec3,
} from '../math/sphere';
import { INK_HEX, type InkKey } from './PlanePrimitives';

export interface SphereClineOverlay {
  cline: HermitianCline;
  color: InkKey;
  dashed?: boolean;
  strokeWidth?: number;
  showPlane?: boolean;
  label?: string;
}

export interface SpherePointOverlay {
  point: Complex | null;
  label: string;
  color: InkKey;
}

interface RiemannSphereViewProps {
  clines: SphereClineOverlay[];
  points: SpherePointOverlay[];
  yaw: number;
  pitch: number;
  onRotate: (yaw: number, pitch: number) => void;
  showPlanes?: boolean;
  poleTilt?: number;
  caption?: string;
}

export const RiemannSphereView: React.FC<RiemannSphereViewProps> = ({
  clines,
  points,
  yaw,
  pitch,
  onRotate,
  showPlanes = false,
  caption = 'Drag to orbit S²',
}) => {
  const dragRef = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);
  const W = 420;
  const H = 360;
  const cx = W / 2;
  const cy = H / 2 + 8;
  const R = 132;

  const proj = (v: Vec3) => {
    const p = cameraProject(v, yaw, pitch);
    return { x: cx + p.sx * R, y: cy + p.sy * R, depth: p.depth };
  };

  const renderCurve = (
    samples: Vec3[],
    stroke: string,
    strokeWidth: number,
    baseDash?: string,
    opacity = 1,
  ) => {
    const frontPaths: string[] = [];
    const backPaths: string[] = [];
    let currentFront = '';
    let currentBack = '';

    for (let i = 0; i < samples.length; i++) {
      const p = proj(samples[i]);
      const isFront = p.depth >= -0.02;
      if (isFront) {
        if (currentBack) {
          backPaths.push(currentBack);
          currentBack = '';
        }
        currentFront += currentFront ? ` L ${p.x.toFixed(1)} ${p.y.toFixed(1)}` : `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      } else {
        if (currentFront) {
          frontPaths.push(currentFront);
          currentFront = '';
        }
        currentBack += currentBack ? ` L ${p.x.toFixed(1)} ${p.y.toFixed(1)}` : `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      }
    }
    if (currentFront) frontPaths.push(currentFront);
    if (currentBack) backPaths.push(currentBack);

    return (
      <g opacity={opacity}>
        {backPaths.map((d, idx) => (
          <path
            key={`b-${idx}`}
            d={d}
            fill="none"
            stroke={stroke}
            strokeWidth={strokeWidth * 0.78}
            strokeDasharray={baseDash ?? '4 4'}
            strokeOpacity={0.35}
          />
        ))}
        {frontPaths.map((d, idx) => (
          <path
            key={`f-${idx}`}
            d={d}
            fill="none"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={baseDash}
            strokeLinecap="round"
          />
        ))}
      </g>
    );
  };

  // Graticule: equator + 2 prime meridians
  const equator: Vec3[] = [];
  const mer0: Vec3[] = [];
  const mer90: Vec3[] = [];
  for (let i = 0; i <= 72; i++) {
    const t = (i / 72) * Math.PI * 2;
    equator.push({ x: Math.cos(t), y: Math.sin(t), z: 0 });
    mer0.push({ x: Math.cos(t), y: 0, z: Math.sin(t) });
    mer90.push({ x: 0, y: Math.cos(t), z: Math.sin(t) });
  }

  const north = proj({ x: 0, y: 0, z: 1 });
  const south = proj({ x: 0, y: 0, z: -1 });

  return (
    <div className="relative flex flex-col w-full h-full bg-[#F8FAFC]">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-full select-none cursor-grab active:cursor-grabbing"
        style={{ touchAction: 'none' }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          dragRef.current = { x: e.clientX, y: e.clientY, yaw, pitch };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current) return;
          const dx = e.clientX - dragRef.current.x;
          const dy = e.clientY - dragRef.current.y;
          onRotate(dragRef.current.yaw - dx * 0.01, dragRef.current.pitch + dy * 0.01);
        }}
        onPointerUp={() => {
          dragRef.current = null;
        }}
        onPointerCancel={() => {
          dragRef.current = null;
        }}
        aria-label="Interactive Riemann sphere stereographic projection"
      >
        <defs>
          <radialGradient id="sphere-body-grad" cx="38%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#EEF2F7" />
            <stop offset="100%" stopColor="#DCE4F0" />
          </radialGradient>
        </defs>

        {/* Sphere shading */}
        <circle
          cx={cx}
          cy={cy}
          r={R}
          fill="url(#sphere-body-grad)"
          stroke="#94A3B8"
          strokeWidth={1.2}
        />

        {/* Latitude/longitude graticule */}
        {renderCurve(equator, '#94A3B8', 1, '3 3', 0.65)}
        {renderCurve(mer0, '#CBD5E1', 0.9, '3 3', 0.6)}
        {renderCurve(mer90, '#CBD5E1', 0.9, '3 3', 0.6)}

        {/* Optional R^3 cutting planes for bundle/coaxal visualization */}
        {showPlanes &&
          clines.map((item, idx) => {
            if (!item.showPlane) return null;
            const { normal, d } = clineToSpherePlane(item.cline);
            if (Math.abs(d) > 0.99) return null;
            const cPlane = v3Scale(normal, -d);
            const ref = Math.abs(normal.z) < 0.85 ? { x: 0, y: 0, z: 1 } : { x: 1, y: 0, z: 0 };
            const u = v3Normalize(v3Cross(normal, ref));
            const v = v3Normalize(v3Cross(normal, u));
            const s = 1.08;
            const corners = [
              v3Add(cPlane, v3Add(v3Scale(u, s), v3Scale(v, s))),
              v3Add(cPlane, v3Add(v3Scale(u, -s), v3Scale(v, s))),
              v3Add(cPlane, v3Add(v3Scale(u, -s), v3Scale(v, -s))),
              v3Add(cPlane, v3Add(v3Scale(u, s), v3Scale(v, -s))),
            ].map(proj);
            const poly = corners.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
            return (
              <polygon
                key={`plane-${idx}`}
                points={poly}
                fill={INK_HEX[item.color]}
                fillOpacity={0.07}
                stroke={INK_HEX[item.color]}
                strokeOpacity={0.35}
                strokeWidth={0.9}
              />
            );
          })}

        {/* Lifted clines on S^2 */}
        {clines.map((item, idx) => {
          const pts = sampleClineOnSphere(item.cline, 96);
          if (pts.length === 0) return null;
          return (
            <React.Fragment key={idx}>
              {renderCurve(
                pts,
                INK_HEX[item.color],
                item.strokeWidth ?? 2.1,
                item.dashed ? '5 4' : undefined,
              )}
            </React.Fragment>
          );
        })}

        {/* South pole 0 marker */}
        <circle cx={south.x} cy={south.y} r={2.8} fill="#64748B" opacity={south.depth >= 0 ? 0.9 : 0.35} />
        <text
          x={south.x + 8}
          y={south.y + 4}
          fill="#64748B"
          fontSize={11}
          fontFamily="IBM Plex Mono, monospace"
          opacity={south.depth >= 0 ? 0.95 : 0.45}
        >
          0
        </text>

        {/* North pole infinity marker */}
        <circle
          cx={north.x}
          cy={north.y}
          r={4.2}
          fill="#B45309"
          stroke="#FFFFFF"
          strokeWidth={1.5}
        />
        <text
          x={north.x + 8}
          y={north.y - 6}
          fill="#B45309"
          fontSize={12}
          fontWeight={600}
          fontFamily="IBM Plex Mono, monospace"
        >
          N (∞)
        </text>

        {/* Lifted points */}
        {points.map((pt, idx) => {
          const v = stereographicLift(pt.point);
          const p = proj(v);
          const visible = p.depth >= -0.05;
          return (
            <g key={idx} opacity={visible ? 1 : 0.4}>
              <circle
                cx={p.x}
                cy={p.y}
                r={visible ? 4.8 : 3.5}
                fill={INK_HEX[pt.color]}
                stroke="#FFFFFF"
                strokeWidth={1.6}
              />
              <text
                x={p.x + 8}
                y={p.y - 6}
                fill="#0F172A"
                fontSize={11}
                fontWeight={600}
                fontFamily="Fraunces, Georgia, serif"
                fontStyle="italic"
              >
                {pt.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-[#64748B] pointer-events-none">
        <span>Riemann sphere S²</span>
        <span>{caption}</span>
      </div>
    </div>
  );
};
