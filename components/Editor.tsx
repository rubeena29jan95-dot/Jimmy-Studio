
import React from 'react';
import { type ImageFile, type ManualAdjustments } from '../types';
import { Preview } from './Preview';
import { ControlPanel } from './ControlPanel';
import { BatchQueue } from './BatchQueue';

interface EditorProps {
  images: ImageFile[];
  activeImage: ImageFile | null;
  setActiveImageId: (id: string) => void;
  onEnhance: (imageId: string, prompt: string) => void;
  onManualEnhance: (imageId: string, adjustments: ManualAdjustments) => void;
  onUndo: (imageId: string) => void;
  onReset: (imageId: string) => void;
  onRemoveImage: (imageId: string) => void;
  onAddImages: (files: File[]) => void;
}

export const Editor: React.FC<EditorProps> = ({
  images,
  activeImage,
  setActiveImageId,
  onEnhance,
  onManualEnhance,
  onUndo,
  onReset,
  onRemoveImage,
  onAddImages
}) => {
  if (!activeImage) {
    return (
      <div className="text-center text-gray-400">
        <p>No image selected. Please upload an image to begin.</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col lg:flex-row gap-4">
        <div className="flex-grow flex flex-col gap-4">
            <BatchQueue 
                images={images} 
                activeImageId={activeImage.id} 
                onSelectImage={setActiveImageId}
                onRemoveImage={onRemoveImage}
                onAddImages={onAddImages}
            />
            <Preview image={activeImage} />
        </div>
        <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
            <ControlPanel 
                image={activeImage} 
                onEnhance={onEnhance} 
                onManualEnhance={onManualEnhance}
                onUndo={onUndo}
                onReset={onReset}
            />
        </div>
    </div>
  );
};
