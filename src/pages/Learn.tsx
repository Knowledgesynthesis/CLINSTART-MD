import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import type { Acuity, Specialty } from '@/types';
import { acuityMeta, conditions, specialties } from '@/data/conditions';
import { conditionMastery } from '@/lib/mastery';
import { cn, normalize } from '@/lib/utils';
import { useProgress } from '@/stores/progress';
import { ConditionCard } from '@/components/ConditionCard';
import { PageHeader } from '@/components/PageHeader';

const acuities: Acuity[] = ['critical', 'emergent', 'urgent'];

export default function Learn() {
  const [params, setParams] = useSearchParams();
  const specialty = params.get('specialty') as Specialty | null;
  const acuity = params.get('acuity') as Acuity | null;
  const [q, setQ] = useState('');
  const progress = useProgress();

  const setParam = (k: string, v: string | null) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v);
    else next.delete(k);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    const nq = normalize(q.trim());
    return conditions
      .filter((c) => !specialty || c.specialty === specialty)
      .filter((c) => !acuity || c.acuity === acuity)
      .filter((c) => !nq || normalize(`${c.name} ${c.keywords.join(' ')}`).includes(nq))
      .sort((a, b) => acuityMeta[a.acuity].rank - acuityMeta[b.acuity].rank || a.name.localeCompare(b.name));
  }, [q, specialty, acuity]);

  const chip = (active: boolean) =>
    cn(
      'whitespace-nowrap rounded-full border px-3 py-1 text-sm transition-colors',
      active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted',
    );

  return (
    <div className="container">
      <PageHeader eyebrow="Learn" title="Conditions">
        Sorted by acuity. Each page runs from recognition to disposition with the evidence behind every step.
      </PageHeader>

      <div className="space-y-3">
        <label className="relative block">
          <span className="sr-only">Filter conditions</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter by name or keyword (e.g. potassium, D-dimer)"
            className="h-11 w-full rounded-lg border bg-card pl-9 pr-9 text-sm"
          />
          {q && (
            <button type="button" onClick={() => setQ('')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 hover:bg-muted" aria-label="Clear filter">
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
        <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label="Specialty">
          <button type="button" className={chip(!specialty)} onClick={() => setParam('specialty', null)} aria-pressed={!specialty}>
            All specialties
          </button>
          {specialties.map((s) => (
            <button key={s.id} type="button" className={chip(specialty === s.id)} onClick={() => setParam('specialty', specialty === s.id ? null : s.id)} aria-pressed={specialty === s.id}>
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Acuity">
          {acuities.map((a) => (
            <button key={a} type="button" className={chip(acuity === a)} onClick={() => setParam('acuity', acuity === a ? null : a)} aria-pressed={acuity === a}>
              {acuityMeta[a].label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-sm text-muted-foreground" aria-live="polite">
        {list.length} condition{list.length === 1 ? '' : 's'}
      </p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => (
          <li key={c.id}>
            <ConditionCard c={c} mastery={conditionMastery(c.id, progress)} />
          </li>
        ))}
      </ul>
      {!list.length && <p className="py-12 text-center text-muted-foreground">Nothing matches. Clear a filter.</p>}
    </div>
  );
}
