import { describe, expect, it } from 'vitest';
import { conditions, conditionById, complaints, specialties } from '@/data/conditions';
import { cases } from '@/data/cases';
import { questions } from '@/data/questions';
import { algorithms, algorithmById } from '@/data/algorithms';
import { calculators, calculatorById } from '@/data/calculators';
import { glossary } from '@/data/glossary';
import { updates } from '@/data/updates';

const unique = (xs: string[]) => new Set(xs).size === xs.length;
const complaintIds = new Set(complaints.map((c) => c.id));
const specialtyIds = new Set(specialties.map((s) => s.id));

function routeExists(to: string): boolean {
  const [path] = to.split('#');
  const m = path.match(/^\/(condition|algorithms|cases|calculators)\/([^/]+)$/);
  if (!m) return ['/', '/learn', '/complaints', '/cases', '/quiz', '/flashcards', '/algorithms', '/calculators', '/glossary', '/progress'].includes(path);
  const [, kind, id] = m;
  if (kind === 'condition') return !!conditionById[id];
  if (kind === 'algorithms') return !!algorithmById[id];
  if (kind === 'calculators') return !!calculatorById[id];
  return cases.some((c) => c.id === id);
}

describe('conditions', () => {
  it('has unique ids and 48 entries', () => {
    expect(unique(conditions.map((c) => c.id))).toBe(true);
    expect(conditions.length).toBe(48);
  });

  it.each(conditions.map((c) => [c.id, c] as const))('%s is complete and consistent', (_, c) => {
    expect(specialtyIds.has(c.specialty)).toBe(true);
    expect(c.complaints.length).toBeGreaterThan(0);
    c.complaints.forEach((x) => expect(complaintIds.has(x)).toBe(true));
    expect(c.bottomLine.length).toBeGreaterThan(40);
    expect(c.recognize.length).toBeGreaterThanOrEqual(2);
    expect(c.stabilize.length).toBeGreaterThanOrEqual(3);
    expect(c.firstTest.name && c.firstTest.why).toBeTruthy();
    expect(c.mostAccurate.name && c.mostAccurate.why).toBeTruthy();
    expect(c.alsoOrder.length).toBeGreaterThanOrEqual(1);
    expect(c.traps.length).toBeGreaterThanOrEqual(1);
    expect(c.numbers.length).toBeGreaterThanOrEqual(3);
    expect(c.redFlags.length).toBeGreaterThanOrEqual(2);
    expect(c.pitfalls.length).toBeGreaterThanOrEqual(2);
    expect(c.pearls.length).toBeGreaterThanOrEqual(1);
    expect(c.sources.length).toBeGreaterThanOrEqual(1);
    expect(c.keywords.length).toBeGreaterThanOrEqual(3);
    expect(unique(c.stabilize.map((s) => s.action))).toBe(true);
    expect(unique(c.numbers.map((n) => n.label))).toBe(true);
    expect(unique(c.pitfalls.map((p) => p.dont))).toBe(true);
    for (const calc of c.calculators ?? []) {
      expect(calculatorById[calc], `calculator ${calc}`).toBeDefined();
      expect(calculatorById[calc].conditions, `${calc} back-reference`).toContain(c.id);
    }
    if (c.algorithm) expect(algorithmById[c.algorithm], `algorithm ${c.algorithm}`).toBeDefined();
  });

  it('every complaint and specialty has at least one condition', () => {
    for (const cp of complaints) expect(conditions.some((c) => c.complaints.includes(cp.id)), cp.id).toBe(true);
    for (const s of specialties) expect(conditions.some((c) => c.specialty === s.id), s.id).toBe(true);
  });

  it('contains no placeholder or broken text', () => {
    const text = JSON.stringify(conditions);
    expect(text).not.toMatch(/TODO|TBD|lorem|undefined|\s{2,}\S|\?\?/i);
  });
});

describe('cases', () => {
  it('have unique ids and valid conditions', () => {
    expect(unique(cases.map((c) => c.id))).toBe(true);
    cases.forEach((c) => expect(conditionById[c.conditionId], c.id).toBeDefined());
  });

  it.each(cases.map((c) => [c.id, c] as const))('%s stages are well formed', (_, k) => {
    expect(k.stages.length).toBeGreaterThanOrEqual(3);
    expect(k.debrief.length).toBeGreaterThanOrEqual(2);
    expect(unique(k.stages.map((s) => s.id))).toBe(true);
    for (const s of k.stages) {
      expect(s.options.length).toBeGreaterThanOrEqual(2);
      expect(unique(s.options.map((o) => o.id))).toBe(true);
      const best = s.options.filter((o) => o.verdict === 'best').length;
      if (s.multi) expect(best).toBeGreaterThanOrEqual(1);
      else expect(best, `${k.id}/${s.id} single-select needs exactly one best`).toBe(1);
      s.options.forEach((o) => expect(o.why.length, o.id).toBeGreaterThan(10));
      s.options.filter((o) => o.harm).forEach((o) => expect(o.verdict).toBe('harmful'));
    }
  });
});

describe('questions', () => {
  it('have unique ids and valid references', () => {
    expect(unique(questions.map((q) => q.id))).toBe(true);
    questions.forEach((q) => expect(conditionById[q.conditionId], q.id).toBeDefined());
  });

  it('cover every condition', () => {
    for (const c of conditions) expect(questions.some((q) => q.conditionId === c.id), c.id).toBe(true);
  });

  it.each(questions.map((q) => [q.id, q] as const))('%s is answerable', (_, q) => {
    expect(q.explanation.length).toBeGreaterThan(15);
    if (q.type === 'mcq') {
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      expect(unique(q.options)).toBe(true);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
    } else {
      expect(q.items.length).toBeGreaterThanOrEqual(3);
      expect(unique(q.items)).toBe(true);
    }
  });
});

describe('algorithms', () => {
  it.each(algorithms.map((a) => [a.id, a] as const))('%s is a connected, acyclic tree with valid links', (_, a) => {
    expect(a.nodes[a.start]).toBeDefined();
    for (const [key, n] of Object.entries(a.nodes)) {
      expect(n.id).toBe(key);
      n.options?.forEach((o) => expect(a.nodes[o.next], `${a.id}: ${key} → ${o.next}`).toBeDefined());
      n.links?.forEach((l) => expect(routeExists(l.to), `${a.id}: link ${l.to}`).toBe(true));
      if (!n.options?.length) expect(n.body || n.links?.length || n.tone, `${a.id}: terminal ${key}`).toBeTruthy();
    }
    // reachability + cycle detection
    const seen = new Set<string>();
    const visit = (id: string, stack: Set<string>) => {
      expect(stack.has(id), `${a.id}: cycle at ${id}`).toBe(false);
      seen.add(id);
      const next = new Set(stack).add(id);
      a.nodes[id].options?.forEach((o) => visit(o.next, next));
    };
    visit(a.start, new Set());
    expect([...Object.keys(a.nodes)].filter((k) => !seen.has(k)), `${a.id}: unreachable nodes`).toEqual([]);
  });
});

describe('cross references', () => {
  it('calculators point at existing conditions', () => {
    expect(unique(calculators.map((c) => c.id))).toBe(true);
    calculators.forEach((c) => c.conditions.forEach((id) => expect(conditionById[id], `${c.id} → ${id}`).toBeDefined()));
  });
  it('glossary is unique and linked', () => {
    expect(unique(glossary.map((g) => g.id))).toBe(true);
    glossary.forEach((g) => g.related?.forEach((r) => expect(conditionById[r], `${g.id} → ${r}`).toBeDefined()));
  });
  it('evidence updates point at existing conditions', () => {
    updates.forEach((u) => expect(conditionById[u.conditionId], u.source).toBeDefined());
  });
});
