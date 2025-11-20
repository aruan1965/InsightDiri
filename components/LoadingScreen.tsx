import React from 'react';
import { BrainCircuit } from 'lucide-react';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <div className="relative">
        <div className="absolute inset-0 bg-indigo-200 rounded-full animate-ping opacity-20 h-20 w-20"></div>
        <div className="relative bg-white p-4 rounded-full shadow-xl border border-indigo-100">
          <BrainCircuit className="w-12 h-12 text-indigo-600 animate-pulse" />
        </div>
      </div>
      <h2 className="mt-8 text-2xl font-bold text-gray-900">Menganalisis Jawaban Anda...</h2>
      <p className="mt-2 text-gray-500 text-center max-w-md">
        AI sedang memproses pola jawaban Anda untuk menyusun profil kepribadian Big Five yang akurat.
      </p>
    </div>
  );
};