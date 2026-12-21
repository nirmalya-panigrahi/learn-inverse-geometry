import React from 'react';
import { Tex } from './MathText';

interface ControlSliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  readout: string;
  onChange: (v: number) => void;
  tone?: 'primary' | 'amber';
  isMathLabel?: boolean;
}

export const ControlSlider: React.FC<ControlSliderProps> = ({
  id,
  label,
  value,
  min,
  max,
  step,
  readout,
  onChange,
  tone = 'primary',
  isMathLabel = false,
}) => {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <label htmlFor={id} className="font-medium text-[#334155]">
          {isMathLabel ? <Tex expr={label} /> : label}
        </label>
        <span className="font-mono text-[#0F172A] tabular-nums">{readout}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className={`studio-slider w-full ${tone === 'amber' ? 'studio-slider-amber' : ''}`}
      />
    </div>
  );
};
