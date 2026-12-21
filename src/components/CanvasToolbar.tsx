import React from 'react';
import { Compass, RotateCcw, Sigma } from 'lucide-react';
import type { ViewMode } from '../hooks/useStudioState';
import { MathText, Tex } from './MathText';

interface CanvasToolbarProps {
  viewMode: ViewMode;
  onViewMode: (m: ViewMode) => void;
  poleTilt: number;
  onPoleTilt: (phi: number) => void;
  showOrientation: boolean;
  onToggleOrientation: () => void;
  showHermitian: boolean;
  onToggleHermitian: () => void;
  onReset: () => void;
  degenerateLabel: string;
  degenerate: number;
  onDegenerate: (v: number) => void;
}

export const CanvasToolbar: React.FC<CanvasToolbarProps> = ({
  viewMode,
  onViewMode,
  poleTilt,
  onPoleTilt,
  showOrientation,
  onToggleOrientation,
  showHermitian,
  onToggleHermitian,
  onReset,
  degenerateLabel,
  degenerate,
  onDegenerate,
}) => {
  const poleDeg = Math.round((poleTilt * 180) / Math.PI);
  const modes: Array<{ id: ViewMode; label: string }> = [
    { id: '2d', label: 'Plane' },
    { id: 'split', label: 'Split' },
    { id: 'sphere', label: 'Sphere' },
  ];

  return (
    <div className="border-b border-[#D8E0EA] bg-[#F8FAFC] px-4 py-3 sm:px-6 flex flex-col gap-3">
      {/* Row 1: Global projection & layer controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex items-center gap-0.5 p-0.5 bg-[#E6ECF3] rounded-lg"
          role="group"
          aria-label="Projection view mode"
        >
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onViewMode(m.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[34px] ${
                viewMode === m.id
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleOrientation}
            aria-pressed={showOrientation}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[34px] ${
              showOrientation
                ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]'
                : 'bg-white border-[#D8E0EA] text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            Arrows
          </button>

          <button
            type="button"
            onClick={onToggleHermitian}
            aria-pressed={showHermitian}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[34px] ${
              showHermitian
                ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]'
                : 'bg-white border-[#D8E0EA] text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            <Sigma className="w-3.5 h-3.5" aria-hidden="true" />
            Matrix
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#D8E0EA] bg-white text-[#475569] hover:text-[#0F172A] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[34px]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* Row 2: Infinity Pole scrubber + Degenerate Limit scrubber */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E6ECF3]">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="pole-tilt-slider" className="font-medium text-[#334155]">
              Infinity pole tilt <Tex expr="\phi" />
            </label>
            <span className="font-mono text-[#0F172A] tabular-nums">{poleDeg}°</span>
          </div>
          <input
            id="pole-tilt-slider"
            type="range"
            min={-Math.PI * 0.72}
            max={Math.PI * 0.72}
            step={0.02}
            value={poleTilt}
            onChange={(e) => onPoleTilt(parseFloat(e.target.value))}
            className="studio-slider w-full"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="degenerate-limit-slider" className="font-medium text-[#92400E]">
              Degenerate limit: <MathText text={degenerateLabel} />
            </label>
            <span className="font-mono text-[#92400E] tabular-nums">
              {Math.round(degenerate * 100)}%
            </span>
          </div>
          <input
            id="degenerate-limit-slider"
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={degenerate}
            onChange={(e) => onDegenerate(parseFloat(e.target.value))}
            className="studio-slider studio-slider-amber w-full"
          />
        </div>
      </div>
    </div>
  );
};
