import React from 'react';
import { PsychologyResult, TraitScore } from '../types';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar } from 'recharts';
import { Share2, Download, RefreshCw, Briefcase, Heart, ShieldAlert, Star } from 'lucide-react';

interface ResultScreenProps {
  result: PsychologyResult;
  onReset: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ result, onReset }) => {
  
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-fade-in">
      {/* Header Summary */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 sm:p-12 text-white shadow-2xl mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10">
          <h2 className="text-indigo-200 font-bold uppercase tracking-wider text-sm mb-2">Arketipe Kepribadian Anda</h2>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6">{result.archetype}</h1>
          <p className="text-lg sm:text-xl text-indigo-50 leading-relaxed max-w-3xl opacity-90">
            {result.summary}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Stats & Charts */}
        <div className="lg:col-span-1 space-y-8">
          
          {/* Trait Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Peta Kepribadian (OCEAN)</h3>
            <div className="h-64 w-full">
               <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={result.traits}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="trait" tick={{ fill: '#4b5563', fontSize: 10 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Score"
                    dataKey="score"
                    stroke="#4f46e5"
                    strokeWidth={3}
                    fill="#6366f1"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Compatibility */}
          <div className="bg-pink-50 rounded-2xl p-6 border border-pink-100">
            <div className="flex items-center gap-3 mb-3">
              <Heart className="w-5 h-5 text-pink-600" />
              <h3 className="font-bold text-pink-900">Kecocokan Sosial</h3>
            </div>
            <p className="text-pink-800 text-sm leading-relaxed">
              {result.compatibility}
            </p>
          </div>

        </div>

        {/* Right Column: Details */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Detailed Traits Breakdown */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Analisis Dimensi</h3>
            <div className="space-y-6">
              {result.traits.map((trait) => (
                <div key={trait.trait}>
                  <div className="flex justify-between items-end mb-1">
                    <span className="font-medium text-gray-700">{trait.trait}</span>
                    <span className="text-sm font-bold text-indigo-600">{trait.score}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full transition-all duration-1000" 
                      style={{ width: `${trait.score}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500">{trait.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Weaknesses Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-emerald-900">Kekuatan Utama</h3>
              </div>
              <ul className="space-y-2">
                {result.strengths.map((str, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-emerald-800">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    {str}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
              <div className="flex items-center gap-2 mb-4">
                <ShieldAlert className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-amber-900">Area Pengembangan</h3>
              </div>
              <ul className="space-y-2">
                {result.weaknesses.map((weak, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-amber-800">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                    {weak}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Career */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <Briefcase className="w-6 h-6 text-blue-600" />
              <h3 className="text-lg font-bold text-gray-900">Rekomendasi Karir</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.careerSuggestions.map((job, idx) => (
                <span key={idx} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100">
                  {job}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

      <div className="mt-12 flex justify-center gap-4 pb-12">
        <button 
          onClick={onReset}
          className="flex items-center px-6 py-3 bg-white border border-gray-300 rounded-full text-gray-700 font-medium hover:bg-gray-50 transition-colors"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Tes Ulang
        </button>
        <button 
          onClick={() => window.print()}
          className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
        >
          <Download className="w-4 h-4 mr-2" />
          Simpan PDF
        </button>
      </div>
    </div>
  );
};