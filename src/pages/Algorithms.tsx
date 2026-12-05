import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, RotateCcw, Workflow } from 'lucide-react';
import { algorithmById, algorithms } from '@/data/algorithms';
import { complaintLabel } from '@/data/conditions';
import { toneClass } from '@/lib/styles';
import { cn } from '@/lib/utils';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/Button';
import NotFound from './NotFound';

export function AlgorithmList() {
  return (
    <div className="container">
      <PageHeader eyebrow="Tools" title="Algorithms">
        Step through the decision points one at a time. Every endpoint links to the condition page.
      </PageHeader>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {algorithms.map((a) => (
          <li key={a.id}>
            <Link to={`/algorithms/${a.id}`} className="card-surface group flex h-full flex-col gap-2 p-4 transition-colors hover:border-primary/40">
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <Workflow className="h-4 w-4 text-primary" aria-hidden />
                {a.complaint ? complaintLabel[a.complaint] : 'Pathway'} · {Object.keys(a.nodes).length} steps
              </span>
              <span className="font-semibold group-hover:text-primary">{a.title}</span>
              <span className="text-sm text-muted-foreground">{a.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AlgorithmRunner() {
  const { id = '' } = useParams();
  const a = algorithmById[id];
  const [path, setPath] = useState<{ node: string; choice?: string }[]>(a ? [{ node: a.start }] : []);

  useEffect(() => {
    setPath(a ? [{ node: a.start }] : []);
  }, [a]);

  if (!a) return <NotFound />;
  const current = a.nodes[path[path.length - 1]?.node ?? a.start];
  if (!current) return <NotFound />;

  const choose = (label: string, nextId: string) =>
    setPath((p) => [...p.slice(0, -1), { ...p[p.length - 1], choice: label }, { node: nextId }]);

  return (
    <div className="container max-w-3xl">
      <PageHeader eyebrow="Algorithm" title={a.title}>
        {a.summary}
      </PageHeader>

      {path.length > 1 && (
        <ol className="mb-4 space-y-1.5" aria-label="Your path">
          {path.slice(0, -1).map((p, i) => (
            <li key={`${p.node}-${i}`} className="flex items-center gap-2 text-sm">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-muted text-[10px] font-semibold tabular">{i + 1}</span>
              <button type="button" className="text-left text-muted-foreground hover:text-foreground hover:underline" onClick={() => setPath(path.slice(0, i + 1).map((x, j) => (j === i ? { node: x.node } : x)))}>
                {a.nodes[p.node].title}
              </button>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
              <span className="font-medium">{p.choice}</span>
            </li>
          ))}
        </ol>
      )}

      <div
        key={current.id}
        className={cn('animate-fade-in rounded-2xl border-2 p-5 sm:p-6', current.tone ? toneClass[current.tone] : 'bg-card')}
        aria-live="polite"
      >
        <h2 className="text-xl font-bold">{current.title}</h2>
        {current.body && <p className="mt-2 leading-relaxed">{current.body}</p>}
        {current.options && (
          <div className="mt-5 grid gap-2">
            {current.options.map((o) => (
              <button
                key={o.label}
                type="button"
                onClick={() => choose(o.label, o.next)}
                className="flex items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3 text-left font-medium text-foreground transition-colors hover:border-primary hover:bg-accent"
              >
                {o.label}
                <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
              </button>
            ))}
          </div>
        )}
        {current.links && (
          <div className="mt-4 flex flex-wrap gap-2">
            {current.links.map((l) => (
              <Link key={l.to} to={l.to} className="inline-flex items-center gap-1 rounded-lg bg-card px-3 py-1.5 text-sm font-medium text-primary shadow-sm hover:underline">
                {l.label} <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        {path.length > 1 && (
          <Button variant="outline" onClick={() => setPath((p) => p.slice(0, -1).map((x, j, arr) => (j === arr.length - 1 ? { node: x.node } : x)))}>
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
        )}
        {path.length > 1 && (
          <Button variant="ghost" onClick={() => setPath([{ node: a.start }])}>
            <RotateCcw className="h-4 w-4" /> Restart
          </Button>
        )}
      </div>

      <p className="mt-8 text-xs text-muted-foreground">Sources: {a.sources.join(' · ')}</p>
    </div>
  );
}
