import { Link } from 'react-router-dom';
import type { Condition } from '@/types';
import { AcuityBadge } from './AcuityBadge';
import { ProgressRing } from './ui/Progress';
import { specialtyLabel } from '@/data/conditions';

export function ConditionCard({ c, mastery }: { c: Condition; mastery: number }) {
  return (
    <Link
      to={`/condition/${c.id}`}
      className="card-surface group flex h-full flex-col gap-3 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold leading-snug group-hover:text-primary">{c.name}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{specialtyLabel[c.specialty]}</p>
        </div>
        <ProgressRing value={mastery} size={38} stroke={3.5} />
      </div>
      <p className="line-clamp-3 text-sm text-muted-foreground">{c.bottomLine}</p>
      <div className="mt-auto">
        <AcuityBadge acuity={c.acuity} />
      </div>
    </Link>
  );
}
