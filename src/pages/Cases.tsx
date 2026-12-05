import { Link } from 'react-router-dom';
import { CheckCircle2, HeartPulse, Star } from 'lucide-react';
import { cases } from '@/data/cases';
import { conditionById, specialtyLabel } from '@/data/conditions';
import { useProgress } from '@/stores/progress';
import { grade } from '@/lib/caseScore';
import { PageHeader } from '@/components/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

const diff = { 1: 'Foundation', 2: 'Intermediate', 3: 'Advanced' } as const;

export default function Cases() {
  const results = useProgress((s) => s.cases);
  const done = cases.filter((c) => results[c.id]).length;
  return (
    <div className="container">
      <PageHeader eyebrow="Simulate" title="Case simulations">
        Make the calls in order — stabilize, test, interpret, treat. The monitor reacts to every decision. {done}/{cases.length} completed.
      </PageHeader>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cases.map((k) => {
          const c = conditionById[k.conditionId];
          const r = results[k.id];
          const g = r ? grade(r.best) : null;
          return (
            <li key={k.id}>
              <Link to={`/cases/${k.id}`} className="card-surface group flex h-full flex-col gap-3 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone={k.difficulty === 3 ? 'danger' : k.difficulty === 2 ? 'warning' : 'success'}>{diff[k.difficulty]}</Badge>
                  {r ? (
                    <span className="flex items-center gap-1 text-xs text-muted-foreground" aria-label={`Best ${r.best}%`}>
                      {[0, 1, 2].map((i) => (
                        <Star key={i} className={cn('h-3.5 w-3.5', g && i < g.stars ? 'fill-warning text-warning' : 'text-muted-foreground/40')} aria-hidden />
                      ))}
                      <span className="ml-1 tabular">{r.best}%</span>
                    </span>
                  ) : (
                    <HeartPulse className="h-4 w-4 text-muted-foreground" aria-hidden />
                  )}
                </div>
                <h2 className="font-semibold leading-snug group-hover:text-primary">{k.title}</h2>
                <p className="line-clamp-3 text-sm text-muted-foreground">{k.presentation}</p>
                <p className="mt-auto flex items-center gap-1.5 text-xs text-muted-foreground">
                  {r && <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden />}
                  {specialtyLabel[c.specialty]} · {k.stages.length} decisions
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
