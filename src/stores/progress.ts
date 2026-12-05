import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nextReview, type Grade, type Review } from '@/lib/srs';
import { dayKey } from '@/lib/utils';

export interface QuestionStat {
  attempts: number;
  correct: number;
  last: boolean;
  review: Review;
}

export interface CaseStat {
  best: number;
  attempts: number;
  last: number;
}

interface ProgressState {
  cards: Record<string, Review>;
  questions: Record<string, QuestionStat>;
  cases: Record<string, CaseStat>;
  visited: Record<string, number>;
  days: string[];
  selfTest: boolean;
  gradeCard: (id: string, grade: Grade) => void;
  answerQuestion: (id: string, correct: boolean) => void;
  finishCase: (id: string, score: number) => void;
  visit: (conditionId: string) => void;
  setSelfTest: (on: boolean) => void;
  reset: () => void;
}

function touchDay(days: string[]): string[] {
  const today = dayKey();
  if (days[days.length - 1] === today) return days;
  return [...days, today].slice(-120);
}

const empty = { cards: {}, questions: {}, cases: {}, visited: {}, days: [] as string[], selfTest: false };

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ...empty,
      gradeCard: (id, grade) =>
        set((s) => ({
          cards: { ...s.cards, [id]: nextReview(s.cards[id], grade, Date.now()) },
          days: touchDay(s.days),
        })),
      answerQuestion: (id, correct) =>
        set((s) => {
          const prev = s.questions[id];
          return {
            questions: {
              ...s.questions,
              [id]: {
                attempts: (prev?.attempts ?? 0) + 1,
                correct: (prev?.correct ?? 0) + (correct ? 1 : 0),
                last: correct,
                review: nextReview(prev?.review, correct ? 'good' : 'again', Date.now()),
              },
            },
            days: touchDay(s.days),
          };
        }),
      finishCase: (id, score) =>
        set((s) => {
          const prev = s.cases[id];
          return {
            cases: {
              ...s.cases,
              [id]: { best: Math.max(prev?.best ?? 0, score), attempts: (prev?.attempts ?? 0) + 1, last: score },
            },
            days: touchDay(s.days),
          };
        }),
      visit: (conditionId) => set((s) => ({ visited: { ...s.visited, [conditionId]: Date.now() } })),
      setSelfTest: (on) => set({ selfTest: on }),
      reset: () => set({ ...empty }),
    }),
    { name: 'clinstart-v2', version: 2 },
  ),
);

/** Consecutive active days ending today (or yesterday, so a streak survives until midnight). */
export function streak(days: string[], today = dayKey()): number {
  if (!days.length) return 0;
  const set = new Set(days);
  const d = new Date(`${today}T00:00:00`);
  if (!set.has(today)) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(dayKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
