
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ImageUploader } from './components/ImageUploader';
import { Editor } from './components/Editor';
import { type ImageFile, type ManualAdjustments } from './types';
import { enhanceImage } from './services/geminiService';

const App: React.FC = () => {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [activeImageId, setActiveImageId] = useState<string | null>(null);

  const handleImagesUpload = (files: File[]) => {
    const newImageFiles: ImageFile[] = files.map(file => {
      const id = `${file.name}-${Date.now()}`;
      const originalSrc = URL.createObjectURL(file);
      return {
        id,
        originalFile: file,
        originalSrc: originalSrc,
        history: [originalSrc],
        status: 'idle',
      };
    });
    setImages(prev => [...prev, ...newImageFiles]);
    if (!activeImageId) {
      setActiveImageId(newImageFiles[0].id);
    }
  };

  const updateImageState = (id: string, updates: Partial<ImageFile>) => {
    setImages(prevImages =>
      prevImages.map(img => (img.id === id ? { ...img, ...updates } : img))
    );
  };

  const handleEnhance = useCallback(async (imageId: string, prompt: string) => {
    const image = images.find(img => img.id === imageId);
    if (!image) return;

    updateImageState(imageId, { status: 'processing' });
    try {
      const currentImageSrc = image.history[image.history.length - 1];
      const enhancedImageBase64 = await enhanceImage(currentImageSrc, prompt);
      const newHistory = [...image.history, `data:image/png;base64,${enhancedImageBase64}`];
      updateImageState(imageId, { history: newHistory, status: 'done' });
    } catch (error) {
      console.error('Enhancement failed:', error);
      updateImageState(imageId, { status: 'error' });
    }
  }, [images]);

  const handleManualEnhance = useCallback(async (imageId: string, adjustments: ManualAdjustments) => {
    let prompt = "Apply the following adjustments to the image: ";
    const adjustmentPrompts = [];
    if (adjustments.noiseReduction > 0) adjustmentPrompts.push(`reduce noise by ${adjustments.noiseReduction}%`);
    if (adjustments.sharpness > 0) adjustmentPrompts.push(`increase sharpness by ${adjustments.sharpness}%`);
    if (adjustments.contrast !== 0) adjustmentPrompts.push(`${adjustments.contrast > 0 ? 'increase' : 'decrease'} contrast by ${Math.abs(adjustments.contrast)}%`);
    if (adjustments.saturation !== 0) adjustmentPrompts.push(`${adjustments.saturation > 0 ? 'increase' : 'decrease'} saturation by ${Math.abs(adjustments.saturation)}%`);
    if (adjustments.warmth !== 0) adjustmentPrompts.push(`adjust warmth ${adjustments.warmth > 0 ? 'warmer' : 'cooler'} by ${Math.abs(adjustments.warmth)}%`);
    if (adjustments.exposure !== 0) adjustmentPrompts.push(`${adjustments.exposure > 0 ? 'increase' : 'decrease'} exposure by ${Math.abs(adjustments.exposure)}%`);
    
    if (adjustmentPrompts.length === 0) return;

    prompt += adjustmentPrompts.join(', ');
    prompt += `. Apply these changes with an overall AI strength of ${adjustments.aiStrength}%.`;
    
    await handleEnhance(imageId, prompt);

  }, [handleEnhance]);

  const handleUndo = (imageId: string) => {
    const image = images.find(img => img.id === imageId);
    if (image && image.history.length > 1) {
      const newHistory = image.history.slice(0, -1);
      updateImageState(imageId, { history: newHistory });
    }
  };

  const handleReset = (imageId: string) => {
    const image = images.find(img => img.id === imageId);
    if(image) {
      updateImageState(imageId, { history: [image.originalSrc] });
    }
  };
  
  const handleRemoveImage = (imageId: string) => {
    setImages(prev => prev.filter(img => img.id !== imageId));
    if (activeImageId === imageId) {
      setActiveImageId(images.length > 1 ? images.filter(img => img.id !== imageId)[0].id : null);
    }
  };


  const activeImage = images.find(img => img.id === activeImageId) || null;

  return (
    <div className="flex flex-col min-h-screen bg-brand-dark">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center w-full p-4 md:p-8">
        {images.length === 0 ? (
          <ImageUploader onUpload={handleImagesUpload} />
        ) : (
          <Editor
            images={images}
            activeImage={activeImage}
            setActiveImageId={setActiveImageId}
            onEnhance={handleEnhance}
            onManualEnhance={handleManualEnhance}
            onUndo={handleUndo}
            onReset={handleReset}
            onRemoveImage={handleRemoveImage}
            onAddImages={handleImagesUpload}
          />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
