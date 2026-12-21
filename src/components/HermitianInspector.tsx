import React from 'react';
import { formatNum } from '../math/complex';
import {
  clineEquationTex,
  formatHermitianTex,
  hermitianDet,
  hermitianInner,
  hermitianSignature,
  type HermitianCline,
} from '../math/hermitian';
import { clineToSpherePlane } from '../math/sphere';
import { Tex } from './MathText';
import { INK_HEX, type InkKey } from './PlanePrimitives';

export interface HermitianEntry {
  label: string;
  cline: HermitianCline;
  color: InkKey;
}

interface HermitianInspectorProps {
  entries: HermitianEntry[];
  onClose: () => void;
}

export const HermitianInspector: React.FC<HermitianInspectorProps> = ({
  entries,
  onClose,
}) => {
  const pairInner =
    entries.length >= 2 ? hermitianInner(entries[0].cline, entries[1].cline) : null;
  const pairDetProd =
    entries.length >= 2
      ? hermitianDet(entries[0].cline) * hermitianDet(entries[1].cline)
      : null;
  const pairCos =
    pairInner !== null && pairDetProd !== null && pairDetProd > 1e-10
      ? -pairInner / Math.sqrt(pairDetProd)
      : null;

  return (
    <div className="border-t border-[#D8E0EA] bg-[#F8FAFC] px-4 py-4 sm:px-6 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-medium text-[#475569]">
          Hermitian &amp; Riemann Sphere Representation{' '}
          <Tex expr="H = \begin{pmatrix} a & \bar{b} \\ b & c \end{pmatrix} \in \operatorname{Herm}_2(\mathbb{C}) \;\leftrightarrow\; \mathbf{n}\cdot X + d = 0" />
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-xs font-medium text-[#475569] hover:text-[#0F172A] px-2 py-1 rounded hover:bg-[#E2E8F0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Hide matrix
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {entries.map((entry, idx) => {
          const det = hermitianDet(entry.cline);
          const sig = hermitianSignature(entry.cline);
          const plane = clineToSpherePlane(entry.cline);
          const kindLabel =
            Math.abs(det) < 1e-5
              ? 'Point-circle'
              : Math.abs(entry.cline.a) < 1e-4
                ? 'Line (∞ ∈ C)'
                : 'Circle';
          return (
            <div
              key={idx}
              className="bg-white border border-[#D8E0EA] rounded-lg px-3.5 py-3 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold" style={{ color: INK_HEX[entry.color] }}>
                  <Tex expr={entry.label} />
                </span>
                <span className="font-mono text-[#64748B] tabular-nums">
                  {kindLabel} · sig {sig}
                </span>
              </div>
              <div className="text-xs text-[#0F172A] overflow-x-auto">
                <Tex expr={formatHermitianTex(entry.cline)} />
              </div>
              <div className="text-[11px] text-[#475569] font-mono tabular-nums border-t border-[#EDF2F7] pt-1.5 flex items-center justify-between gap-2">
                <span className="truncate">
                  <Tex expr={clineEquationTex(entry.cline)} />
                </span>
                <span className="shrink-0">
                  <Tex expr={`\\det=${formatNum(det, 2)}`} />
                </span>
              </div>
              <div className="text-[11px] text-[#64748B] font-mono tabular-nums">
                <Tex
                  expr={`\\Pi: (${formatNum(plane.normal.x, 2)},\\,${formatNum(plane.normal.y, 2)},\\,${formatNum(plane.normal.z, 2)})\\cdot X + ${formatNum(plane.d, 2)} = 0`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {entries.length >= 2 && pairInner !== null && (
        <div className="pt-2 border-t border-[#E6ECF3] flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-[#334155]">
          <span>
            Pair inner product (<Tex expr={entries[0].label} />, <Tex expr={entries[1].label} />):{' '}
            <span className="font-mono tabular-nums text-[#0F172A]">
              <Tex expr={`\\langle H_1, H_2 \\rangle = ${formatNum(pairInner, 3)}`} />
            </span>
          </span>
          {pairCos !== null && (
            <span>
              <Tex expr={`\\cos\\theta = ${formatNum(pairCos, 3)}`} />{' '}
              <span className="text-[#64748B]">
                (
                {Math.abs(pairCos) < 0.03
                  ? 'orthogonal'
                  : Math.abs(Math.abs(pairCos) - 1) < 0.03
                    ? 'tangent'
                    : Math.abs(pairCos) > 1
                      ? 'disjoint'
                      : 'intersecting'}
                )
              </span>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
