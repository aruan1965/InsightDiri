import React, { useState } from 'react';
import { Question, Answer } from '../types';
import { QUESTIONS, LIKERT_SCALE } from '../constants';
import { CheckCircle2, ArrowRight } from 'lucide-react';

interface QuizScreenProps {
  onComplete: (answers: Answer[]) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentQuestion = QUESTIONS[currentIndex];
  const progress = ((currentIndex) / QUESTIONS.length) * 100;

  const handleOptionSelect = (value: number) => {
    setSelectedOption(value);
    
    // Auto advance after a short delay for better UX
    setTimeout(() => {
      handleNext(value);
    }, 400);
  };

  const handleNext = (value: number) => {
    const newAnswer: Answer = { questionId: currentQuestion.id, value };
    const newAnswers = [...answers, newAnswer];
    
    setAnswers(newAnswers);
    setSelectedOption(null);

    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full px-4 py-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-xs font-semibold text-gray-500 mb-2">
          <span>Pertanyaan {currentIndex + 1} dari {QUESTIONS.length}</span>
          <span>{Math.round(progress)}% Selesai</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
          <div 
            className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-10 animate-fade-in-up">
        <h2 className="text-2xl font-serif font-medium text-gray-900 mb-8 text-center leading-relaxed">
          "{currentQuestion.text}"
        </h2>

        <div className="space-y-3">
          {LIKERT_SCALE.map((option) => {
            const isSelected = selectedOption === option.value;
            return (
              <button
                key={option.value}
                onClick={() => handleOptionSelect(option.value)}
                className={`w-full p-4 rounded-xl border-2 flex items-center justify-between group transition-all duration-200
                  ${isSelected 
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                    : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50 text-gray-700'
                  }`}
              >
                <span className="font-medium">{option.label}</span>
                {isSelected && <CheckCircle2 className="w-5 h-5 text-indigo-600" />}
                <div className={`w-5 h-5 rounded-full border-2 ${isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300'} flex items-center justify-center`}>
                   {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
      
      <div className="mt-8 text-center text-sm text-gray-400">
        Jawablah dengan jujur, tidak ada jawaban benar atau salah.
      </div>
    </div>
  );
};