import type { CaseOption, CaseStage, Verdict, Vitals } from '@/types';

const single: Record<Verdict, number> = { best: 1, good: 0.7, neutral: 0.3, harmful: 0 };
const multi: Record<Verdict, number> = { best: 2, good: 1, neutral: 0, harmful: -2 };

/** 0–1 score for one stage given the selected option ids. */
export function stageScore(stage: CaseStage, selected: string[]): number {
  const chosen = stage.options.filter((o) => selected.includes(o.id));
  if (!stage.multi) return chosen[0] ? single[chosen[0].verdict] : 0;
  const max = stage.options.reduce((a, o) => a + Math.max(0, multi[o.verdict]), 0);
  if (!max) return 0;
  const pts = chosen.reduce((a, o) => a + multi[o.verdict], 0);
  return Math.max(0, Math.min(1, pts / max));
}

export function caseScore(stageScores: number[]): number {
  if (!stageScores.length) return 0;
  return Math.round((100 * stageScores.reduce((a, b) => a + b, 0)) / stageScores.length);
}

/** Applies harm from chosen options, then the stage's expected trajectory if no harm occurred. */
export function vitalsAfterStage(v: Vitals, stage: CaseStage, chosen: CaseOption[]): { vitals: Vitals; alarm: string | null } {
  const harmful = chosen.filter((o) => o.harm);
  if (harmful.length) {
    const merged = harmful.reduce<Vitals>((acc, o) => ({ ...acc, ...o.harm?.vitals }), v);
    return { vitals: merged, alarm: harmful.map((o) => o.harm?.message).join(' ') };
  }
  return { vitals: { ...v, ...stage.vitalsAfter }, alarm: null };
}

export function grade(score: number): { label: string; stars: number } {
  if (score >= 90) return { label: 'Excellent', stars: 3 };
  if (score >= 70) return { label: 'Safe', stars: 2 };
  if (score >= 50) return { label: 'Needs work', stars: 1 };
  return { label: 'Unsafe — review and retry', stars: 0 };
}
