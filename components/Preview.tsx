
import React, { useState, useRef, useEffect } from 'react';
import { type ImageFile } from '../types';
import { Loader } from './Loader';

interface PreviewProps {
  image: ImageFile;
}

export const Preview: React.FC<PreviewProps> = ({ image }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const originalSrc = image.originalSrc;
  const enhancedSrc = image.history[image.history.length - 1];
  const isPristine = image.history.length === 1;

  useEffect(() => {
    // Reset slider when image changes
    setSliderPos(50);
  }, [image.id]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.buttons !== 1) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const x = e.clientX - rect.left;
      const newPos = (x / rect.width) * 100;
      setSliderPos(Math.max(0, Math.min(100, newPos)));
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const x = e.touches[0].clientX - rect.left;
      const newPos = (x / rect.width) * 100;
      setSliderPos(Math.max(0, Math.min(100, newPos)));
    }
  };
  

  return (
    <div className="w-full h-[60vh] lg:h-full bg-brand-gray/50 rounded-lg flex items-center justify-center p-4 relative overflow-hidden">
      {image.status === 'processing' && <Loader />}
      {image.status === 'error' && (
        <div className="text-red-500 z-20 bg-black/50 p-4 rounded-lg">
          <p>Something went wrong. Please try again.</p>
        </div>
      )}

      <div
        ref={containerRef}
        className="relative w-full h-full select-none"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        <img
          src={originalSrc}
          alt="Original"
          className="absolute top-0 left-0 w-full h-full object-contain"
        />
        {!isPristine && (
          <>
            <img
              src={enhancedSrc}
              alt="Enhanced"
              className="absolute top-0 left-0 w-full h-full object-contain"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            />
            <div
              className="absolute top-0 bottom-0 w-1 bg-brand-teal cursor-ew-resize"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -left-4 w-8 h-8 rounded-full bg-brand-teal flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" /></svg>
              </div>
            </div>
            <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">BEFORE</div>
            <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">AFTER</div>
          </>
        )}
      </div>
    </div>
  );
};
