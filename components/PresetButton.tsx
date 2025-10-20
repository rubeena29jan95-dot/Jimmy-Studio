
import React from 'react';

interface PresetButtonProps {
  onClick: () => void;
  children: React.ReactNode;
}

export const PresetButton: React.FC<PresetButtonProps> = ({ onClick, children }) => {
  return (
    <button
      onClick={onClick}
      className="bg-brand-gray text-sm text-brand-light py-2 px-3 rounded-md hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-teal"
    >
      {children}
    </button>
  );
};
