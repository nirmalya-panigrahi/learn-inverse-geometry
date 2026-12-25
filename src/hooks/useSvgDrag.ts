import { useCallback, useEffect, useRef } from 'react';
import type { PointerEvent as ReactPointerEvent, RefObject } from 'react';
import { c, type Complex } from '../math/complex';

export interface PlaneViewport {
  width: number;
  height: number;
  halfSpan: number; // world units from center to edge (horizontal/min axis)
}

export function worldToScreen(z: Complex, vp: PlaneViewport): { x: number; y: number } {
  const scale = Math.min(vp.width, vp.height) / (2 * vp.halfSpan);
  return {
    x: vp.width / 2 + z.re * scale,
    y: vp.height / 2 - z.im * scale,
  };
}

export function screenToWorld(sx: number, sy: number, vp: PlaneViewport): Complex {
  const scale = Math.min(vp.width, vp.height) / (2 * vp.halfSpan);
  return c((sx - vp.width / 2) / scale, -(sy - vp.height / 2) / scale);
}

export function useSvgDrag<K extends string>(
  svgRef: RefObject<SVGSVGElement | null>,
  vp: PlaneViewport,
  onDrag: (key: K, worldPos: Complex) => void,
) {
  const activeKeyRef = useRef<K | null>(null);

  const clientToWorld = useCallback(
    (clientX: number, clientY: number): Complex | null => {
      const svg = svgRef.current;
      if (!svg) return null;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      const sx = ((clientX - rect.left) / rect.width) * vp.width;
      const sy = ((clientY - rect.top) / rect.height) * vp.height;
      const raw = screenToWorld(sx, sy, vp);
      const limit = vp.halfSpan * 1.45;
      return c(
        Math.max(-limit, Math.min(limit, raw.re)),
        Math.max(-limit, Math.min(limit, raw.im)),
      );
    },
    [svgRef, vp],
  );

  const endDrag = useCallback(() => {
    activeKeyRef.current = null;
  }, []);

  useEffect(() => {
    const handleWindowUp = () => {
      activeKeyRef.current = null;
    };
    window.addEventListener('pointerup', handleWindowUp);
    window.addEventListener('pointercancel', handleWindowUp);
    return () => {
      window.removeEventListener('pointerup', handleWindowUp);
      window.removeEventListener('pointercancel', handleWindowUp);
    };
  }, []);

  const beginDrag = useCallback(
    (key: K) => (e: ReactPointerEvent<SVGElement>) => {
      e.stopPropagation();
      e.currentTarget.setPointerCapture?.(e.pointerId);
      activeKeyRef.current = key;
      const w = clientToWorld(e.clientX, e.clientY);
      if (w) onDrag(key, w);
    },
    [clientToWorld, onDrag],
  );

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      const key = activeKeyRef.current;
      if (!key) return;
      const w = clientToWorld(e.clientX, e.clientY);
      if (w) onDrag(key, w);
    },
    [clientToWorld, onDrag],
  );

  return { beginDrag, handlePointerMove, endDrag };
}
