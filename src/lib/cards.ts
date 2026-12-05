import { conditions } from '@/data/conditions';
import type { Condition } from '@/types';

export type CardKind = 'first-test' | 'most-accurate' | 'stabilize' | 'pitfall' | 'numbers';

export interface Flashcard {
  id: string;
  conditionId: string;
  kind: CardKind;
  prompt: string;
  answer: string[];
  note?: string;
}

export const cardKindLabel: Record<CardKind, string> = {
  'first-test': 'First test',
  'most-accurate': 'Most accurate test',
  stabilize: 'Stabilize',
  pitfall: 'Pitfall',
  numbers: 'Key numbers',
};

export const CARD_KINDS: CardKind[] = ['stabilize', 'first-test', 'most-accurate', 'pitfall', 'numbers'];

export function cardsFor(c: Condition): Flashcard[] {
  const p = c.pitfalls[0];
  return [
    {
      id: `${c.id}:stabilize`,
      conditionId: c.id,
      kind: 'stabilize',
      prompt: `${c.name}: what are your first stabilizing steps?`,
      answer: c.stabilize.map((s) => (s.detail ? `${s.action} — ${s.detail}` : s.action)),
    },
    {
      id: `${c.id}:first-test`,
      conditionId: c.id,
      kind: 'first-test',
      prompt: `${c.name}: what is the first test?`,
      answer: [c.firstTest.name],
      note: c.firstTest.why,
    },
    {
      id: `${c.id}:most-accurate`,
      conditionId: c.id,
      kind: 'most-accurate',
      prompt: `${c.name}: what is the most accurate test?`,
      answer: [c.mostAccurate.name],
      note: c.mostAccurate.why,
    },
    {
      id: `${c.id}:pitfall`,
      conditionId: c.id,
      kind: 'pitfall',
      prompt: `${c.name}: what should you NOT do — "${p.dont}" — and what instead?`,
      answer: [p.do],
    },
    {
      id: `${c.id}:numbers`,
      conditionId: c.id,
      kind: 'numbers',
      prompt: `${c.name}: name the key numbers (${c.numbers.map((n) => n.label).join(', ')}).`,
      answer: c.numbers.map((n) => `${n.label}: ${n.value}`),
    },
  ];
}

export const allCards: Flashcard[] = conditions.flatMap(cardsFor);
export const cardById: Record<string, Flashcard> = Object.fromEntries(allCards.map((c) => [c.id, c]));
