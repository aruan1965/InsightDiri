export interface Question {
  id: number;
  text: string;
  category: 'Openness' | 'Conscientiousness' | 'Extraversion' | 'Agreeableness' | 'Neuroticism';
}

export interface Answer {
  questionId: number;
  value: number; // 1 (Strongly Disagree) to 5 (Strongly Agree)
}

export interface TraitScore {
  trait: string;
  score: number;
  description: string;
}

export interface PsychologyResult {
  archetype: string;
  summary: string;
  traits: TraitScore[];
  strengths: string[];
  weaknesses: string[];
  careerSuggestions: string[];
  compatibility: string;
}

export enum AppState {
  WELCOME = 'WELCOME',
  QUIZ = 'QUIZ',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}