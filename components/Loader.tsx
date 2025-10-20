
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

export const Loader: React.FC = () => {
  const messages = [
    "Analyzing pixels...",
    "Consulting with AI artists...",
    "Enhancing details...",
    "Sharpening focus...",
    "Polishing the final image...",
  ];
  const [message, setMessage] = React.useState(messages[0]);

  React.useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % messages.length;
      setMessage(messages[index]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center z-10 backdrop-blur-sm">
      <SparklesIcon className="w-16 h-16 text-brand-teal animate-pulse" />
      <p className="mt-4 text-white text-lg font-semibold">{message}</p>
    </div>
  );
};
