
export interface ImageFile {
  id: string;
  originalFile: File;
  originalSrc: string;
  history: string[]; // Array of image sources (URL or base64)
  status: 'idle' | 'processing' | 'done' | 'error';
}

export interface ManualAdjustments {
  noiseReduction: number;
  sharpness: number;
  contrast: number;
  saturation: number;
  warmth: number;
  exposure: number;
  aiStrength: number;
}
