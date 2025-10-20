
import React from 'react';
import { type ImageFile } from '../types';
import { PlusIcon } from './icons/PlusIcon';
import { XIcon } from './icons/XIcon';

interface BatchQueueProps {
    images: ImageFile[];
    activeImageId: string;
    onSelectImage: (id: string) => void;
    onRemoveImage: (id: string) => void;
    onAddImages: (files: File[]) => void;
}

export const BatchQueue: React.FC<BatchQueueProps> = ({ images, activeImageId, onSelectImage, onRemoveImage, onAddImages }) => {
    
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files) {
            onAddImages(Array.from(event.target.files));
        }
    };

    return (
        <div className="w-full bg-brand-gray/50 rounded-lg p-2 flex items-center gap-2 overflow-x-auto">
            {images.map(image => (
                <div key={image.id} className="relative flex-shrink-0">
                    <button
                        onClick={() => onSelectImage(image.id)}
                        className={`w-20 h-20 rounded-md overflow-hidden border-2 transition-colors ${activeImageId === image.id ? 'border-brand-teal' : 'border-transparent hover:border-gray-500'}`}
                    >
                        <img src={image.originalSrc} alt={image.originalFile.name} className="w-full h-full object-cover" />
                    </button>
                    <button 
                      onClick={(e) => {
                          e.stopPropagation();
                          onRemoveImage(image.id);
                      }}
                      className="absolute -top-1 -right-1 bg-red-600 rounded-full w-5 h-5 flex items-center justify-center text-white hover:bg-red-700"
                      aria-label="Remove image"
                    >
                        <XIcon className="w-3 h-3"/>
                    </button>
                </div>
            ))}
            <label htmlFor="add-more-images" className="flex-shrink-0 w-20 h-20 bg-brand-gray rounded-md flex items-center justify-center cursor-pointer hover:bg-gray-600 transition-colors">
                <PlusIcon className="w-8 h-8 text-gray-400"/>
                <input
                    type="file"
                    id="add-more-images"
                    className="hidden"
                    multiple
                    accept="image/jpeg, image/png, image/webp"
                    onChange={handleFileChange}
                />
            </label>
        </div>
    );
}
