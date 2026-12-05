import { Link } from 'react-router-dom';
import { ChevronRight, Workflow } from 'lucide-react';
import { complaints, conditionsForComplaint } from '@/data/conditions';
import { algorithms } from '@/data/algorithms';
import { AcuityBadge } from '@/components/AcuityBadge';
import { PageHeader } from '@/components/PageHeader';
import { useHashScroll } from '@/hooks/useHashScroll';

export default function Complaints() {
  useHashScroll();
  return (
    <div className="container">
      <PageHeader eyebrow="Learn" title="Chief complaints">
        Patients arrive with symptoms, not diagnoses. Start here, rule out the killers first, and follow the pathway.
      </PageHeader>
      <nav aria-label="Jump to complaint" className="scrollbar-none -mx-4 mb-6 flex gap-2 overflow-x-auto px-4">
        {complaints.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="chip whitespace-nowrap bg-card hover:bg-muted">
            {c.label}
          </a>
        ))}
      </nav>
      <div className="space-y-4">
        {complaints.map((c) => {
          const list = conditionsForComplaint(c.id);
          const algos = algorithms.filter((a) => a.complaint === c.id);
          return (
            <section key={c.id} id={c.id} className="card-surface scroll-mt-20 p-4 transition-shadow sm:p-5" aria-labelledby={`h-${c.id}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 id={`h-${c.id}`} className="text-lg font-semibold">
                    {c.label}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{c.ask}</p>
                </div>
                {algos.map((a) => (
                  <Link key={a.id} to={`/algorithms/${a.id}`} className="chip border-primary/30 bg-accent text-accent-foreground hover:bg-accent/70">
                    <Workflow className="h-3.5 w-3.5" /> {a.title}
                  </Link>
                ))}
              </div>
              <ul className="mt-4 divide-y rounded-lg border">
                {list.map((cond) => (
                  <li key={cond.id}>
                    <Link to={`/condition/${cond.id}`} className="group flex items-center gap-3 px-3 py-2.5 hover:bg-muted/60">
                      <span className="flex-1 text-sm font-medium group-hover:text-primary">{cond.name}</span>
                      <AcuityBadge acuity={cond.acuity} />
                      <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
