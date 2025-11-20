import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Answer, PsychologyResult } from "../types";
import { QUESTIONS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePersonality = async (answers: Answer[]): Promise<PsychologyResult> => {
  const model = "gemini-2.5-flash";
  
  // Prepare the prompt data
  const answerSummary = answers.map(a => {
    const q = QUESTIONS.find(q => q.id === a.questionId);
    return `${q?.category}: "${q?.text}" - Score: ${a.value}/5`;
  }).join('\n');

  const prompt = `
    Bertindaklah sebagai psikolog ahli. Analisis jawaban pengguna berikut dari tes kepribadian Big Five (OCEAN).
    Berikan profil psikologis yang mendalam, empatik, dan akurat dalam bahasa Indonesia.
    
    Jawaban Pengguna:
    ${answerSummary}
    
    Hasilkan output JSON yang valid sesuai dengan skema yang diberikan.
    Untuk 'traits', hitung perkiraan skor 0-100 untuk setiap kategori (Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism) berdasarkan jawaban.
  `;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      archetype: { type: Type.STRING, description: "Nama arketipe kepribadian yang kreatif (misal: 'Sang Inovator', 'Pelindung Setia')." },
      summary: { type: Type.STRING, description: "Ringkasan kepribadian 2-3 paragraf." },
      traits: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            trait: { type: Type.STRING },
            score: { type: Type.NUMBER, description: "Nilai 0-100" },
            description: { type: Type.STRING, description: "Penjelasan singkat tentang skor ini." }
          }
        }
      },
      strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
      weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
      careerSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
      compatibility: { type: Type.STRING, description: "Tipe orang yang cocok untuk berteman atau berpasangan." }
    },
    required: ["archetype", "summary", "traits", "strengths", "weaknesses", "careerSuggestions", "compatibility"]
  };

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7, 
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as PsychologyResult;
  } catch (error) {
    console.error("Gemini analysis error:", error);
    throw error;
  }
};