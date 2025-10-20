
import React from 'react';

interface SliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

export const Slider: React.FC<SliderProps> = ({ label, value, onChange, min = 0, max = 100, step = 1 }) => {
  return (
    <div>
      <div className="flex justify-between items-center text-sm mb-1">
        <label className="text-gray-300">{label}</label>
        <span className="text-white font-medium bg-brand-gray px-2 py-0.5 rounded text-xs">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value, 10))}
        className="w-full h-2 bg-brand-gray rounded-lg appearance-none cursor-pointer accent-brand-teal"
      />
    </div>
  );
};
