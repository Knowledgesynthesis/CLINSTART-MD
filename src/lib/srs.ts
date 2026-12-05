/** Leitner-style spaced repetition. Box 0 = learning; box ≥3 counts as mastered. */
export interface Review {
  box: number;
  due: number;
  seen: number;
  lapses: number;
}

export type Grade = 'again' | 'good' | 'easy';

const DAY = 86_400_000;
/** Interval per box: box 0 → 10 min, then 1, 3, 7, 16, 35 days. */
export const INTERVALS = [10 * 60_000, DAY, 3 * DAY, 7 * DAY, 16 * DAY, 35 * DAY];
export const MAX_BOX = INTERVALS.length - 1;
export const MASTERED_BOX = 3;

export function nextReview(prev: Review | undefined, grade: Grade, now: number): Review {
  const box = prev?.box ?? 0;
  let next: number;
  if (grade === 'again') next = 0;
  else if (grade === 'good') next = Math.min(box + 1, MAX_BOX);
  else next = Math.min(box + 2, MAX_BOX);
  return {
    box: next,
    due: now + INTERVALS[next],
    seen: (prev?.seen ?? 0) + 1,
    lapses: (prev?.lapses ?? 0) + (grade === 'again' && prev ? 1 : 0),
  };
}

export function isDue(r: Review | undefined, now: number): boolean {
  return !r || r.due <= now;
}
