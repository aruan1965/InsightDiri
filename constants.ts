import { Question } from './types';

export const QUESTIONS: Question[] = [
  { id: 1, text: "Saya merasa nyaman berada di sekitar banyak orang.", category: "Extraversion" },
  { id: 2, text: "Saya memiliki imajinasi yang sangat jelas dan aktif.", category: "Openness" },
  { id: 3, text: "Saya sering lupa mengembalikan barang ke tempatnya.", category: "Conscientiousness" },
  { id: 4, text: "Saya mudah berempati dengan perasaan orang lain.", category: "Agreeableness" },
  { id: 5, text: "Saya mudah merasa cemas atau tertekan.", category: "Neuroticism" },
  { id: 6, text: "Saya suka menjadi pusat perhatian di pesta.", category: "Extraversion" },
  { id: 7, text: "Saya tertarik pada ide-ide abstrak dan filosofis.", category: "Openness" },
  { id: 8, text: "Saya selalu menyelesaikan tugas tepat waktu.", category: "Conscientiousness" },
  { id: 9, text: "Saya tidak ragu untuk menolong orang yang membutuhkan.", category: "Agreeableness" },
  { id: 10, text: "Suasana hati saya sering berubah-ubah.", category: "Neuroticism" },
  { id: 11, text: "Saya lebih suka bekerja sendiri daripada dalam tim.", category: "Extraversion" },
  { id: 12, text: "Saya suka mencoba makanan atau hobi baru.", category: "Openness" },
  { id: 13, text: "Saya sangat memperhatikan detail.", category: "Conscientiousness" },
  { id: 14, text: "Saya percaya bahwa kebanyakan orang pada dasarnya baik.", category: "Agreeableness" },
  { id: 15, text: "Saya tetap tenang bahkan dalam situasi penuh tekanan.", category: "Neuroticism" }
];

export const LIKERT_SCALE = [
  { value: 1, label: "Sangat Tidak Setuju" },
  { value: 2, label: "Tidak Setuju" },
  { value: 3, label: "Netral" },
  { value: 4, label: "Setuju" },
  { value: 5, label: "Sangat Setuju" }
];