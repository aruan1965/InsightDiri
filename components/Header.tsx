import React from 'react';
import { BrainCircuit } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <BrainCircuit className="w-6 h-6 text-indigo-600" />
          </div>
          <span className="font-bold text-xl text-gray-900 tracking-tight">InsightDiri</span>
        </div>
        <nav>
          <a href="#" onClick={(e) => e.preventDefault()} className="text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors">
            Tentang Tes
          </a>
        </nav>
      </div>
    </header>
  );
};