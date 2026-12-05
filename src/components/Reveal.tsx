import { useState, type ReactNode } from 'react';
import { Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

/** In self-test mode, hides children behind a blur until tapped (active recall). */
export function Reveal({ hidden, children, label = 'Reveal' }: { hidden: boolean; children: ReactNode; label?: string }) {
  const [shown, setShown] = useState(false);
  if (!hidden || shown) return <>{children}</>;
  return (
    <button
      type="button"
      onClick={() => setShown(true)}
      className="group relative block w-full rounded-lg text-left"
      aria-label={`${label}: recall first, then tap to reveal`}
    >
      <span className={cn('blurred block')} aria-hidden>
        {children}
      </span>
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="chip border-primary/40 bg-card text-primary shadow-sm group-hover:bg-accent">
          <Eye className="h-3.5 w-3.5" /> Recall, then tap
        </span>
      </span>
    </button>
  );
}
