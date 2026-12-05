import { algorithms } from '@/data/algorithms';
import { calculators } from '@/data/calculators';
import { cases } from '@/data/cases';
import { conditions, specialtyLabel } from '@/data/conditions';
import { glossary } from '@/data/glossary';
import { normalize } from '@/lib/utils';

export type ResultType = 'condition' | 'case' | 'algorithm' | 'calculator' | 'term';

export interface SearchItem {
  type: ResultType;
  id: string;
  title: string;
  subtitle: string;
  to: string;
  title_n: string;
  text_n: string;
}

const item = (type: ResultType, id: string, title: string, subtitle: string, to: string, text: string): SearchItem => ({
  type,
  id,
  title,
  subtitle,
  to,
  title_n: normalize(title),
  text_n: normalize(`${title} ${subtitle} ${text}`),
});

export const searchIndex: SearchItem[] = [
  ...conditions.map((c) =>
    item('condition', c.id, c.name, specialtyLabel[c.specialty], `/condition/${c.id}`, `${c.keywords.join(' ')} ${c.bottomLine}`),
  ),
  ...cases.map((c) => item('case', c.id, c.title, 'Case simulation', `/cases/${c.id}`, c.presentation)),
  ...algorithms.map((a) => item('algorithm', a.id, a.title, 'Algorithm', `/algorithms/${a.id}`, a.summary)),
  ...calculators.map((c) => item('calculator', c.id, c.name, 'Calculator', `/calculators/${c.id}`, `${c.short} ${c.purpose}`)),
  ...glossary.map((g) => item('term', g.id, g.term, 'Glossary', `/glossary#${g.id}`, g.definition)),
];

const typeBoost: Record<ResultType, number> = { condition: 3, algorithm: 2, calculator: 2, case: 1, term: 0 };

export function search(query: string, limit = 12): SearchItem[] {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  const scored: [SearchItem, number][] = [];
  for (const it of searchIndex) {
    let score = 0;
    let ok = true;
    for (const t of tokens) {
      if (it.title_n.startsWith(t)) score += 10;
      else if (it.title_n.includes(` ${t}`) || it.title_n.includes(`(${t}`)) score += 7;
      else if (it.title_n.includes(t)) score += 5;
      else if (it.text_n.includes(t)) score += 2;
      else {
        ok = false;
        break;
      }
    }
    if (ok) scored.push([it, score + typeBoost[it.type]]);
  }
  return scored
    .sort((a, b) => b[1] - a[1] || a[0].title.localeCompare(b[0].title))
    .slice(0, limit)
    .map(([it]) => it);
}
