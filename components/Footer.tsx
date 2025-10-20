
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-4 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
        <p>© 2025 Jimmy Studio — Powered by Google AI</p>
        <p className="text-xs mt-2">Uploaded images are processed via Google AI and are not stored on our servers. They are automatically deleted after processing for your privacy.</p>
      </div>
    </footer>
  );
};
