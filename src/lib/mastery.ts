import { cases } from '@/data/cases';
import { conditions } from '@/data/conditions';
import { questions } from '@/data/questions';
import { cardsFor } from '@/lib/cards';
import { MASTERED_BOX, type Review } from '@/lib/srs';
import type { CaseStat, QuestionStat } from '@/stores/progress';

interface Snapshot {
  cards: Record<string, Review>;
  questions: Record<string, QuestionStat>;
  cases: Record<string, CaseStat>;
}

const questionsByCondition = new Map<string, string[]>();
for (const q of questions) {
  const list = questionsByCondition.get(q.conditionId) ?? [];
  list.push(q.id);
  questionsByCondition.set(q.conditionId, list);
}

const casesByCondition = new Map<string, string[]>();
for (const c of cases) {
  const list = casesByCondition.get(c.conditionId) ?? [];
  list.push(c.id);
  casesByCondition.set(c.conditionId, list);
}

const cardIdsByCondition = new Map(conditions.map((c) => [c.id, cardsFor(c).map((k) => k.id)]));

export function casesFor(conditionId: string): string[] {
  return casesByCondition.get(conditionId) ?? [];
}

export function questionIdsFor(conditionId: string): string[] {
  return questionsByCondition.get(conditionId) ?? [];
}

/** 0–1 mastery blending flashcard boxes (50%), last question answers (30%) and best case score (20%). */
export function conditionMastery(conditionId: string, s: Snapshot): number {
  const parts: [number, number][] = [];
  const cardIds = cardIdsByCondition.get(conditionId) ?? [];
  if (cardIds.length) {
    const v = cardIds.reduce((sum, id) => sum + Math.min(s.cards[id]?.box ?? 0, MASTERED_BOX) / MASTERED_BOX, 0) / cardIds.length;
    parts.push([v, 0.5]);
  }
  const qIds = questionIdsFor(conditionId);
  if (qIds.length) {
    const v = qIds.filter((id) => s.questions[id]?.last).length / qIds.length;
    parts.push([v, 0.3]);
  }
  const cIds = casesFor(conditionId);
  if (cIds.length) {
    const v = Math.max(...cIds.map((id) => s.cases[id]?.best ?? 0)) / 100;
    parts.push([v, 0.2]);
  }
  const w = parts.reduce((a, [, wt]) => a + wt, 0);
  return w ? parts.reduce((a, [v, wt]) => a + v * wt, 0) / w : 0;
}

export function masteryLevel(m: number): { label: string; tone: 'muted' | 'info' | 'warning' | 'success' } {
  if (m >= 0.85) return { label: 'Mastered', tone: 'success' };
  if (m >= 0.5) return { label: 'Solid', tone: 'info' };
  if (m > 0) return { label: 'Learning', tone: 'warning' };
  return { label: 'New', tone: 'muted' };
}
