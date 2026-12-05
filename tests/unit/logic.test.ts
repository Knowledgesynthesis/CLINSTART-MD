import { describe, expect, it } from 'vitest';
import { INTERVALS, MAX_BOX, isDue, nextReview } from '@/lib/srs';
import { caseScore, stageScore, vitalsAfterStage } from '@/lib/caseScore';
import { allCards } from '@/lib/cards';
import { conditionMastery } from '@/lib/mastery';
import { search } from '@/lib/search';
import { buildSession } from '@/lib/session';
import { normalize, shuffle } from '@/lib/utils';
import { streak } from '@/stores/progress';
import { cases } from '@/data/cases';
import { conditions } from '@/data/conditions';
import { questions } from '@/data/questions';

describe('spaced repetition', () => {
  it('moves through boxes and schedules by interval', () => {
    const t = 1_000;
    const a = nextReview(undefined, 'good', t);
    expect(a).toMatchObject({ box: 1, due: t + INTERVALS[1], seen: 1, lapses: 0 });
    const b = nextReview(a, 'easy', t);
    expect(b.box).toBe(3);
    const c = nextReview(b, 'again', t);
    expect(c).toMatchObject({ box: 0, lapses: 1, seen: 3 });
    let r = a;
    for (let i = 0; i < 10; i++) r = nextReview(r, 'easy', t);
    expect(r.box).toBe(MAX_BOX);
    expect(isDue(undefined, t)).toBe(true);
    expect(isDue(a, t)).toBe(false);
    expect(isDue(a, a.due)).toBe(true);
  });
});

describe('streak', () => {
  it('counts consecutive days ending today or yesterday', () => {
    expect(streak([], '2026-12-05')).toBe(0);
    expect(streak(['2026-12-03', '2026-12-04', '2026-12-05'], '2026-12-05')).toBe(3);
    expect(streak(['2026-12-03', '2026-12-04'], '2026-12-05')).toBe(2);
    expect(streak(['2026-12-01', '2026-12-03'], '2026-12-05')).toBe(0);
    expect(streak(['2026-11-30', '2026-12-01'], '2026-12-01')).toBe(2);
  });
});

describe('case scoring', () => {
  const k = cases.find((c) => c.id === 'case-sepsis')!;
  const multi = k.stages[0];
  const single = k.stages[1];

  it('single-select uses verdict weights', () => {
    const best = single.options.find((o) => o.verdict === 'best')!;
    const harmful = single.options.find((o) => o.verdict === 'harmful')!;
    expect(stageScore(single, [best.id])).toBe(1);
    expect(stageScore(single, [harmful.id])).toBe(0);
    expect(stageScore(single, [])).toBe(0);
  });

  it('multi-select rewards best/good and penalizes harm', () => {
    const ids = (v: string) => multi.options.filter((o) => o.verdict === v).map((o) => o.id);
    expect(stageScore(multi, [...ids('best'), ...ids('good')])).toBe(1);
    expect(stageScore(multi, [...ids('best'), ...ids('good'), ...ids('harmful')])).toBeLessThan(1);
    expect(stageScore(multi, ids('harmful'))).toBe(0);
  });

  it('aggregates and applies harm to vitals', () => {
    expect(caseScore([1, 0.5, 0])).toBe(50);
    expect(caseScore([])).toBe(0);
    const harm = single.options.find((o) => o.harm)!;
    const res = vitalsAfterStage(k.vitals, single, [harm]);
    expect(res.alarm).toBe(harm.harm!.message);
    expect(res.vitals.spo2).toBe(harm.harm!.vitals!.spo2);
    const best = single.options.find((o) => o.verdict === 'best')!;
    expect(vitalsAfterStage(k.vitals, single, [best])).toMatchObject({ alarm: null, vitals: { ...k.vitals, ...single.vitalsAfter } });
  });
});

describe('cards and mastery', () => {
  it('generates five cards per condition with unique ids', () => {
    expect(allCards.length).toBe(conditions.length * 5);
    expect(new Set(allCards.map((c) => c.id)).size).toBe(allCards.length);
  });

  it('mastery is 0 with no data and 1 when everything is mastered', () => {
    const empty = { cards: {}, questions: {}, cases: {} };
    expect(conditionMastery('dka', empty)).toBe(0);
    const t = Date.now();
    const full = {
      cards: Object.fromEntries(allCards.filter((c) => c.conditionId === 'dka').map((c) => [c.id, { box: 5, due: t, seen: 5, lapses: 0 }])),
      questions: Object.fromEntries(
        questions.filter((q) => q.conditionId === 'dka').map((q) => [q.id, { attempts: 1, correct: 1, last: true, review: { box: 1, due: t, seen: 1, lapses: 0 } }]),
      ),
      cases: { 'case-dka': { best: 100, attempts: 1, last: 100 } },
    };
    expect(conditionMastery('dka', full)).toBeCloseTo(1);
  });
});

describe('search', () => {
  it('finds conditions by name, keyword and normalized symbols', () => {
    expect(search('potassium')[0].id).toBe('hyperkalemia');
    expect(search('ddimer').length + search('d-dimer').length).toBeGreaterThan(0);
    expect(search('stroke')[0].type).toBe('condition');
    expect(search('CHA2DS2')[0].id).toBe('cha2ds2');
    expect(search('')).toEqual([]);
    expect(search('zzzzqqq')).toEqual([]);
  });
  it('normalizes subscripts and accents', () => {
    expect(normalize('CHA₂DS₂ Allgöwer K⁺')).toBe('cha2ds2 allgower k');
  });
});

describe('quiz session', () => {
  it('orders missed → unseen → rest, and respects length', () => {
    const pool = questions.slice(0, 6);
    const review = { box: 1, due: Number.MAX_SAFE_INTEGER, seen: 1, lapses: 0 };
    const stats = {
      [pool[0].id]: { attempts: 1, correct: 1, last: true, review },
      [pool[1].id]: { attempts: 1, correct: 0, last: false, review },
    };
    const s = buildSession(pool, stats, 'smart', 6);
    expect(s[0].id).toBe(pool[1].id);
    expect(s[s.length - 1].id).toBe(pool[0].id);
    expect(buildSession(pool, stats, 'missed', 10).map((q) => q.id)).toEqual([pool[1].id]);
    expect(buildSession(pool, stats, 'random', 3)).toHaveLength(3);
  });
  it('shuffle is a permutation', () => {
    const xs = [1, 2, 3, 4, 5];
    expect(shuffle(xs).sort()).toEqual(xs);
  });
});
