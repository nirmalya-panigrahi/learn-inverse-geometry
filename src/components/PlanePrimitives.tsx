import React from 'react';
import type { Complex } from '../math/complex';
import {
  clineEvaluate,
  clineToGeometry,
  type HermitianCline,
} from '../math/hermitian';
import { worldToScreen, type PlaneViewport } from '../hooks/useSvgDrag';

export type InkKey = 'primary' | 'crimson' | 'emerald' | 'amber' | 'slate';

export const INK_HEX: Record<InkKey, string> = {
  primary: '#1D4ED8',
  crimson: '#BE123C',
  emerald: '#047857',
  amber: '#B45309',
  slate: '#475569',
};

export const DEFAULT_VP: PlaneViewport = {
  width: 640,
  height: 460,
  halfSpan: 2.65,
};

export const PlaneGrid: React.FC<{ vp?: PlaneViewport; showUnitCircle?: boolean }> = ({
  vp = DEFAULT_VP,
  showUnitCircle = true,
}) => {
  const ticks = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  const origin = worldToScreen({ re: 0, im: 0 }, vp);
  const scale = Math.min(vp.width, vp.height) / (2 * vp.halfSpan);

  return (
    <g aria-hidden="true">
      {ticks.map((t) => {
        const vx = worldToScreen({ re: t, im: 0 }, vp).x;
        const hy = worldToScreen({ re: 0, im: t }, vp).y;
        return (
          <React.Fragment key={t}>
            <line
              x1={vx}
              y1={0}
              x2={vx}
              y2={vp.height}
              stroke={t === 0 ? '#CBD5E1' : '#EDF2F7'}
              strokeWidth={t === 0 ? 1.4 : 1}
            />
            <line
              x1={0}
              y1={hy}
              x2={vp.width}
              y2={hy}
              stroke={t === 0 ? '#CBD5E1' : '#EDF2F7'}
              strokeWidth={t === 0 ? 1.4 : 1}
            />
          </React.Fragment>
        );
      })}
      {showUnitCircle && (
        <circle
          cx={origin.x}
          cy={origin.y}
          r={scale}
          fill="none"
          stroke="#CBD5E1"
          strokeWidth={1}
          strokeDasharray="4 4"
        />
      )}
      <text
        x={vp.width - 14}
        y={origin.y - 6}
        fill="#64748B"
        fontSize={11}
        textAnchor="end"
        fontFamily="IBM Plex Mono, monospace"
      >
        Re
      </text>
      <text
        x={origin.x + 8}
        y={16}
        fill="#64748B"
        fontSize={11}
        fontFamily="IBM Plex Mono, monospace"
      >
        Im
      </text>
    </g>
  );
};

interface ClineShapeProps {
  cline: HermitianCline;
  vp?: PlaneViewport;
  color?: InkKey;
  strokeWidth?: number;
  dashed?: boolean;
  opacity?: number;
  showOrientation?: boolean;
  fill?: string;
}

export const ClineShape: React.FC<ClineShapeProps> = ({
  cline,
  vp = DEFAULT_VP,
  color = 'primary',
  strokeWidth = 2,
  dashed = false,
  opacity = 1,
  showOrientation = false,
  fill = 'none',
}) => {
  const geom = clineToGeometry(cline);
  const stroke = INK_HEX[color];
  const scale = Math.min(vp.width, vp.height) / (2 * vp.halfSpan);

  if (geom.kind === 'imaginary') return null;

  if (geom.kind === 'point') {
    if (!geom.point) return null;
    const p = worldToScreen(geom.point, vp);
    return <circle cx={p.x} cy={p.y} r={3.5} fill={stroke} opacity={opacity} />;
  }

  if (geom.kind === 'line') {
    const ext = 20;
    const p1 = worldToScreen(
      { re: geom.point.re - geom.dir.re * ext, im: geom.point.im - geom.dir.im * ext },
      vp,
    );
    const p2 = worldToScreen(
      { re: geom.point.re + geom.dir.re * ext, im: geom.point.im + geom.dir.im * ext },
      vp,
    );
    const mid = worldToScreen(geom.point, vp);
    const angleDeg = (-Math.atan2(geom.dir.im, geom.dir.re) * 180) / Math.PI;
    return (
      <g opacity={opacity}>
        <line
          x1={p1.x}
          y1={p1.y}
          x2={p2.x}
          y2={p2.y}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={dashed ? '6 5' : undefined}
        />
        {showOrientation && (
          <path
            d="M -6 -4 L 4 0 L -6 4"
            fill="none"
            stroke={stroke}
            strokeWidth={Math.max(1.5, strokeWidth * 0.85)}
            strokeLinecap="round"
            strokeLinejoin="round"
            transform={`translate(${mid.x}, ${mid.y}) rotate(${angleDeg})`}
          />
        )}
      </g>
    );
  }

  // Guard against ultra-huge circle radii rendering clumsily — approximate as line near viewport
  if (geom.radius > 120) {
    const dx = -geom.center.re;
    const dy = -geom.center.im;
    const dist = Math.hypot(dx, dy);
    if (dist > 1e-4) {
      const ux = dx / dist;
      const uy = dy / dist;
      const foot = {
        re: geom.center.re + ux * geom.radius,
        im: geom.center.im + uy * geom.radius,
      };
      const dir = { re: -uy * geom.orientation, im: ux * geom.orientation };
      const p1 = worldToScreen({ re: foot.re - dir.re * 20, im: foot.im - dir.im * 20 }, vp);
      const p2 = worldToScreen({ re: foot.re + dir.re * 20, im: foot.im + dir.im * 20 }, vp);
      return (
        <line
          x1={p1.x}
          y1={p1.y}
          x2={p2.x}
          y2={p2.y}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={dashed ? '6 5' : undefined}
          opacity={opacity}
        />
      );
    }
  }

  const center = worldToScreen(geom.center, vp);
  const rPx = geom.radius * scale;
  const arrowAngle = Math.PI / 4;
  const ax = center.x + rPx * Math.cos(arrowAngle);
  const ay = center.y - rPx * Math.sin(arrowAngle);
  // Screen-space tangent angle (y flips downward)
  const dirAngleRad =
    geom.orientation > 0 ? arrowAngle + Math.PI / 2 : arrowAngle - Math.PI / 2;
  const deg = (-dirAngleRad * 180) / Math.PI;

  return (
    <g opacity={opacity}>
      <circle
        cx={center.x}
        cy={center.y}
        r={rPx}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '6 5' : undefined}
      />
      {showOrientation && rPx > 14 && rPx < 900 && (
        <path
          d="M -5 -4 L 4 0 L -5 4"
          fill="none"
          stroke={stroke}
          strokeWidth={Math.max(1.4, strokeWidth * 0.85)}
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={`translate(${ax}, ${ay}) rotate(${deg})`}
        />
      )}
    </g>
  );
};

interface PointHandleProps {
  point: Complex;
  label: string;
  vp?: PlaneViewport;
  color?: InkKey;
  draggable?: boolean;
  onPointerDown?: (e: React.PointerEvent<SVGElement>) => void;
  subLabel?: string;
  ring?: boolean;
  offset?: { dx: number; dy: number };
}

export const PointHandle: React.FC<PointHandleProps> = ({
  point,
  label,
  vp = DEFAULT_VP,
  color = 'primary',
  draggable = false,
  onPointerDown,
  ring = false,
  offset = { dx: 10, dy: -10 },
}) => {
  const p = worldToScreen(point, vp);
  const fill = INK_HEX[color];
  return (
    <g
      onPointerDown={draggable ? onPointerDown : undefined}
      style={draggable ? { cursor: 'grab', touchAction: 'none' } : undefined}
      role={draggable ? 'slider' : undefined}
      tabIndex={draggable ? 0 : undefined}
      aria-label={draggable ? `Drag point ${label}` : `Point ${label}`}
      aria-valuemin={draggable ? -Math.round(vp.halfSpan * 1.45 * 10) / 10 : undefined}
      aria-valuemax={draggable ? Math.round(vp.halfSpan * 1.45 * 10) / 10 : undefined}
      aria-valuenow={draggable ? Number(point.re.toFixed(2)) : undefined}
      aria-valuetext={
        draggable ? `(${point.re.toFixed(2)}, ${point.im.toFixed(2)})` : undefined
      }
    >
      {draggable && <circle cx={p.x} cy={p.y} r={22} fill="transparent" />}
      {ring && (
        <circle
          cx={p.x}
          cy={p.y}
          r={10}
          fill="none"
          stroke={fill}
          strokeWidth={1.4}
          strokeOpacity={0.45}
        />
      )}
      <circle
        cx={p.x}
        cy={p.y}
        r={draggable ? 6.5 : 4.5}
        fill={draggable ? fill : '#FFFFFF'}
        stroke={draggable ? '#FFFFFF' : fill}
        strokeWidth={2}
      />
      <text
        x={p.x + offset.dx}
        y={p.y + offset.dy}
        fill="#0F172A"
        fontSize={13}
        fontWeight={600}
        fontFamily="Fraunces, Georgia, serif"
        fontStyle="italic"
        style={{ paintOrder: 'stroke', stroke: '#FFFFFF', strokeWidth: 3.5 }}
      >
        {label}
      </text>
    </g>
  );
};

export function pointOnClineError(H: HermitianCline, z: Complex): number {
  return Math.abs(clineEvaluate(H, z));
}
