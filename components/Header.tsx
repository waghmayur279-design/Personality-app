
import React from 'react';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';

interface HeaderProps {
  onHomeClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onHomeClick }) => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <button onClick={onHomeClick} className="flex items-center gap-3 text-white hover:opacity-80 transition-opacity">
          <BrainCircuitIcon className="w-8 h-8 text-cyan-400" />
          <h1 className="text-xl md:text-2xl font-bold tracking-tight">
            Personality Insights <span className="text-cyan-400">AI</span>
          </h1>
        </button>
      </div>
    </header>
  );
};

export default Header;
