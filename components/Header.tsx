
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-brand-gray/30 backdrop-blur-sm border-b border-brand-gray sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <SparklesIcon className="h-8 w-8 text-brand-teal" />
            <h1 className="ml-3 text-2xl font-bold text-white">
              Jimmy Studio
            </h1>
          </div>
          <div className="hidden md:block">
            <span className="text-sm text-gray-400">Image Enhancer & Quality Booster</span>
          </div>
        </div>
      </div>
    </header>
  );
};
