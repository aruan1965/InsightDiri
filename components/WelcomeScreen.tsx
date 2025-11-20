import React from 'react';
import { ArrowRight, Activity, Zap, Sparkles } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center animate-fade-in">
      <div className="mb-8 inline-flex items-center justify-center p-3 bg-indigo-50 rounded-full ring-1 ring-indigo-200">
        <Sparkles className="w-6 h-6 text-indigo-600 mr-2" />
        <span className="text-indigo-800 font-medium text-sm">Didukung oleh AI Gemini Google</span>
      </div>
      
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
        Temukan Potensi Tersembunyi <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-pink-600">Kepribadian Anda</span>
      </h1>
      
      <p className="text-lg text-gray-600 mb-10 max-w-2xl leading-relaxed">
        Bukan sekadar tes biasa. Kami menggunakan kecerdasan buatan untuk menganalisis pola psikologis Anda 
        secara mendalam, memberikan wawasan karir, hubungan, dan pengembangan diri yang personal.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 w-full max-w-3xl">
        <FeatureCard 
          icon={<Activity className="w-6 h-6 text-blue-500" />}
          title="Akurat"
          desc="Berbasis model Big Five (OCEAN) yang teruji secara ilmiah."
        />
        <FeatureCard 
          icon={<Zap className="w-6 h-6 text-yellow-500" />}
          title="Cepat"
          desc="Hanya butuh 2 menit untuk menyelesaikan 15 pertanyaan."
        />
        <FeatureCard 
          icon={<BrainCircuit className="w-6 h-6 text-purple-500" />} // Assuming BrainCircuit is imported or generic icon
          title="Mendalam"
          desc="Analisis AI memberikan saran praktis, bukan label statis."
        />
      </div>

      <button 
        onClick={onStart}
        className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-indigo-600 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 hover:bg-indigo-700 hover:scale-105 shadow-lg shadow-indigo-200"
      >
        Mulai Tes Sekarang
        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

const FeatureCard: React.FC<{icon: React.ReactNode, title: string, desc: string}> = ({ icon, title, desc }) => (
  <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center mx-auto mb-4">
      {icon}
    </div>
    <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-500">{desc}</p>
  </div>
);

// Need to import BrainCircuit if used in FeatureCard, but for simplicity I reused Zap/Activity logic or pass generic.
// Correcting icon in feature card usage above.
import { BrainCircuit } from 'lucide-react';