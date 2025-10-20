
import React, { useState, useEffect } from 'react';
import { type ImageFile, type ManualAdjustments } from '../types';
import { PresetButton } from './PresetButton';
import { Slider } from './Slider';
import { DownloadIcon } from './icons/DownloadIcon';
import { UndoIcon } from './icons/UndoIcon';
import { ResetIcon } from './icons/ResetIcon';

interface ControlPanelProps {
  image: ImageFile;
  onEnhance: (imageId: string, prompt: string) => void;
  onManualEnhance: (imageId: string, adjustments: ManualAdjustments) => void;
  onUndo: (imageId: string) => void;
  onReset: (imageId: string) => void;
}

const initialAdjustments: ManualAdjustments = {
  noiseReduction: 0,
  sharpness: 0,
  contrast: 0,
  saturation: 0,
  warmth: 0,
  exposure: 0,
  aiStrength: 50,
};

export const ControlPanel: React.FC<ControlPanelProps> = ({ image, onEnhance, onManualEnhance, onUndo, onReset }) => {
  const [adjustments, setAdjustments] = useState<ManualAdjustments>(initialAdjustments);
  const [downloadFormat, setDownloadFormat] = useState<'png' | 'jpeg' | 'webp'>('png');

  useEffect(() => {
    setAdjustments(initialAdjustments);
  }, [image.id]);

  const handleAdjustmentChange = (key: keyof ManualAdjustments, value: number) => {
    setAdjustments(prev => ({...prev, [key]: value}));
  };
  
  const handleApplyManual = () => {
    onManualEnhance(image.id, adjustments);
  };
  
  const handleDownload = () => {
    const link = document.createElement('a');
    link.download = `enhanced-${image.originalFile.name.split('.')[0]}.${downloadFormat}`;
    link.href = image.history[image.history.length - 1];
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isPristine = image.history.length <= 1;

  return (
    <div className="bg-brand-gray/50 rounded-lg p-4 h-full flex flex-col space-y-4 overflow-y-auto">
      <div>
        <h3 className="text-lg font-semibold mb-2 text-white">AI Presets</h3>
        <div className="grid grid-cols-2 gap-2">
          <PresetButton onClick={() => onEnhance(image.id, 'Perform a basic but noticeable enhancement of the image. Improve clarity, balance colors, and slightly increase sharpness.')}>Basic Enhance</PresetButton>
          <PresetButton onClick={() => onEnhance(image.id, 'Enhance this portrait. Focus on natural skin texture, sharpen eyes and hair, and subtly improve the lighting on the face.')}>Portrait Enhance</PresetButton>
          <PresetButton onClick={() => onEnhance(image.id, 'Upscale this image to 2x its original size while enhancing details and maintaining clarity. Add fine details where appropriate.')}>Upscale ×2</PresetButton>
          <PresetButton onClick={() => onEnhance(image.id, 'Upscale this image to 4x its original size. Intelligently add detail, sharpen edges, and ensure the result is high-resolution and clear.')}>Upscale ×4</PresetButton>
          <PresetButton onClick={() => onEnhance(image.id, 'Denoise and sharpen the image. Remove digital noise and grain while enhancing edge definition and fine textures.')}>Denoise/Sharpen</PresetButton>
          <PresetButton onClick={() => onEnhance(image.id, 'Boost the colors in this image. Make them more vibrant and saturated, but keep them looking natural and balanced.')}>Color Boost</PresetButton>
          <PresetButton onClick={() => onEnhance(image.id, 'Restore this old photo. Fix scratches, reduce fading, correct color casts, and enhance details to bring it back to life.')}>Restore Old Photo</PresetButton>
          <PresetButton onClick={() => onEnhance(image.id, 'Remove the background, leaving only the main subject with a transparent background.')}>Remove BG</PresetButton>
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-2 text-white">Manual Adjustments</h3>
        <div className="space-y-3">
          <Slider label="Noise Reduction" value={adjustments.noiseReduction} onChange={(v) => handleAdjustmentChange('noiseReduction', v)} min={0} max={100} />
          <Slider label="Sharpness" value={adjustments.sharpness} onChange={(v) => handleAdjustmentChange('sharpness', v)} min={0} max={100} />
          <Slider label="Contrast" value={adjustments.contrast} onChange={(v) => handleAdjustmentChange('contrast', v)} min={-100} max={100} />
          <Slider label="Saturation" value={adjustments.saturation} onChange={(v) => handleAdjustmentChange('saturation', v)} min={-100} max={100} />
          <Slider label="Warmth" value={adjustments.warmth} onChange={(v) => handleAdjustmentChange('warmth', v)} min={-100} max={100} />
          <Slider label="Exposure" value={adjustments.exposure} onChange={(v) => handleAdjustmentChange('exposure', v)} min={-100} max={100} />
          <Slider label="AI Strength" value={adjustments.aiStrength} onChange={(v) => handleAdjustmentChange('aiStrength', v)} min={0} max={100} />
          <button onClick={handleApplyManual} className="w-full bg-brand-teal text-white font-bold py-2 px-4 rounded hover:bg-teal-500 transition-colors">
              Apply Adjustments
          </button>
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-brand-gray space-y-2">
        <div className="flex gap-2">
          <button onClick={() => onUndo(image.id)} disabled={isPristine} className="flex-1 flex items-center justify-center gap-2 bg-brand-gray text-white font-bold py-2 px-4 rounded hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            <UndoIcon className="w-5 h-5"/> Undo
          </button>
          <button onClick={() => onReset(image.id)} disabled={isPristine} className="flex-1 flex items-center justify-center gap-2 bg-brand-gray text-white font-bold py-2 px-4 rounded hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            <ResetIcon className="w-5 h-5"/> Reset
          </button>
        </div>
        <div className="flex items-center gap-2">
            <select value={downloadFormat} onChange={e => setDownloadFormat(e.target.value as any)} className="bg-brand-gray p-2 rounded text-white border border-transparent focus:outline-none focus:ring-2 focus:ring-brand-teal">
                <option value="png">PNG</option>
                <option value="jpeg">JPG</option>
                <option value="webp">WebP</option>
            </select>
            <button onClick={handleDownload} disabled={isPristine} className="w-full flex items-center justify-center gap-2 bg-brand-teal text-white font-bold py-2 px-4 rounded hover:bg-teal-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              <DownloadIcon className="w-5 h-5"/> Download
            </button>
        </div>
      </div>
    </div>
  );
};
