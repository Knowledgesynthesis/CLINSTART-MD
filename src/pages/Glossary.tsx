import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { glossary } from '@/data/glossary';
import { conditionById } from '@/data/conditions';
import { normalize } from '@/lib/utils';
import { PageHeader } from '@/components/PageHeader';
import { useHashScroll } from '@/hooks/useHashScroll';

export default function Glossary() {
  const [q, setQ] = useState('');
  useHashScroll();
  const list = useMemo(() => {
    const nq = normalize(q.trim());
    return glossary
      .filter((g) => !nq || normalize(`${g.term} ${g.definition}`).includes(nq))
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [q]);

  return (
    <div className="container max-w-3xl">
      <PageHeader eyebrow="Reference" title="Glossary">
        {glossary.length} terms, signs and scores — each linked to where it matters.
      </PageHeader>
      <label className="relative mb-4 block">
        <span className="sr-only">Search glossary</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search terms" className="h-11 w-full rounded-lg border bg-card pl-9 pr-3 text-sm" />
      </label>
      <dl className="divide-y rounded-xl border bg-card">
        {list.map((g) => (
          <div key={g.id} id={g.id} className="scroll-mt-20 p-4 transition-shadow">
            <dt className="font-semibold">{g.term}</dt>
            <dd className="mt-1 text-sm text-muted-foreground">{g.definition}</dd>
            {g.related && (
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {g.related.map((r) => (
                  <Link key={r} to={`/condition/${r}`} className="chip bg-accent text-accent-foreground hover:bg-accent/70">
                    {conditionById[r]?.name}
                  </Link>
                ))}
              </dd>
            )}
          </div>
        ))}
      </dl>
      {!list.length && <p className="py-10 text-center text-muted-foreground">No terms match “{q}”.</p>}
    </div>
  );
}
