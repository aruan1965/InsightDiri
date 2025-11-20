import React, { useState } from 'react';
import { Header } from './components/Header';
import { WelcomeScreen } from './components/WelcomeScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { AppState, Answer, PsychologyResult } from './types';
import { analyzePersonality } from './services/geminiService';
import { AlertCircle } from 'lucide-react';

export default function App() {
  const [state, setState] = useState<AppState>(AppState.WELCOME);
  const [result, setResult] = useState<PsychologyResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStart = () => {
    setState(AppState.QUIZ);
    setError(null);
  };

  const handleComplete = async (answers: Answer[]) => {
    setState(AppState.ANALYZING);
    try {
      const analysisResult = await analyzePersonality(answers);
      setResult(analysisResult);
      setState(AppState.RESULT);
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan saat menghubungkan ke AI. Mohon periksa koneksi internet Anda atau API Key.");
      setState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setResult(null);
    setState(AppState.WELCOME);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Header />
      
      <main className="flex-grow flex flex-col">
        {state === AppState.WELCOME && (
          <WelcomeScreen onStart={handleStart} />
        )}

        {state === AppState.QUIZ && (
          <QuizScreen onComplete={handleComplete} />
        )}

        {state === AppState.ANALYZING && (
          <LoadingScreen />
        )}

        {state === AppState.RESULT && result && (
          <ResultScreen result={result} onReset={handleReset} />
        )}

        {state === AppState.ERROR && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] px-4 text-center">
            <div className="bg-red-50 p-4 rounded-full mb-4">
              <AlertCircle className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Oops, Terjadi Kesalahan</h2>
            <p className="text-gray-600 max-w-md mb-6">{error}</p>
            <button 
              onClick={handleReset}
              className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              Kembali ke Awal
            </button>
          </div>
        )}
      </main>
      
      <footer className="py-6 border-t border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} InsightDiri. Dibangun dengan React & Google Gemini AI.
        </div>
      </footer>
    </div>
  );
}