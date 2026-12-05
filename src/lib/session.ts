import type { Question } from '@/types';
import type { QuestionStat } from '@/stores/progress';
import { isDue } from '@/lib/srs';
import { shuffle } from '@/lib/utils';

export type Mode = 'smart' | 'missed' | 'random';

/** Smart order: previously missed → never seen → due for review → the rest. */
export function buildSession(pool: Question[], stats: Record<string, QuestionStat>, mode: Mode, n: number, now = Date.now()): Question[] {
  if (mode === 'missed') return shuffle(pool.filter((q) => stats[q.id] && !stats[q.id].last)).slice(0, n);
  if (mode === 'random') return shuffle(pool).slice(0, n);
  const rank = (q: Question) => {
    const s = stats[q.id];
    if (s && !s.last) return 0;
    if (!s) return 1;
    if (isDue(s.review, now)) return 2;
    return 3;
  };
  const groups = [0, 1, 2, 3].map((r) => shuffle(pool.filter((q) => rank(q) === r)));
  return groups.flat().slice(0, n);
}

