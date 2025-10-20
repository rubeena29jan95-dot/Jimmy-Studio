
import React, { useCallback, useState } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface ImageUploaderProps {
  onUpload: (files: File[]) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      onUpload(Array.from(event.target.files));
    }
  };

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUpload(Array.from(e.dataTransfer.files));
      e.dataTransfer.clearData();
    }
  }, [onUpload]);

  return (
    <div className="w-full max-w-2xl text-center">
      <input
        type="file"
        id="image-upload"
        className="hidden"
        multiple
        accept="image/jpeg, image/png, image/webp"
        onChange={handleFileChange}
      />
      <label
        htmlFor="image-upload"
        className={`flex flex-col items-center justify-center w-full h-80 px-4 transition-colors duration-200 ease-in-out border-2 border-dashed rounded-lg cursor-pointer
          ${isDragging ? 'border-brand-teal bg-brand-gray' : 'border-brand-gray hover:border-brand-teal'}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <UploadIcon className="w-10 h-10 mb-3 text-gray-400" />
          <p className="mb-2 text-sm text-gray-400">
            <span className="font-semibold text-brand-teal">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-500">JPG, PNG, or WebP</p>
        </div>
      </label>
      <p className="mt-4 text-sm text-gray-400">Enhance multiple images at once with batch processing.</p>
    </div>
  );
};
