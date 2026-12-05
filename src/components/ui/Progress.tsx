import { cn } from '@/lib/utils';

export function ProgressRing({
  value,
  size = 44,
  stroke = 4,
  label,
  className,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
  className?: string;
}) {
  const v = Math.max(0, Math.min(1, value));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const color = v >= 0.85 ? 'text-success' : v >= 0.5 ? 'text-info' : v > 0 ? 'text-warning' : 'text-muted-foreground/40';
  return (
    <div
      className={cn('relative inline-grid place-items-center', className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={label ?? `${Math.round(v * 100)}% mastered`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} className="text-muted" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          className={cn('transition-[stroke-dashoffset] duration-700', color)}
        />
      </svg>
      <span className="absolute text-[10px] font-semibold tabular" aria-hidden>
        {Math.round(v * 100)}
      </span>
    </div>
  );
}

export function ProgressBar({
  value,
  className,
  tone = 'bg-primary',
  label = 'Progress',
}: {
  value: number;
  className?: string;
  tone?: string;
  label?: string;
}) {
  const v = Math.max(0, Math.min(1, value));
  return (
    <div
      className={cn('h-2 w-full overflow-hidden rounded-full bg-muted', className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(v * 100)}
    >
      <div className={cn('h-full rounded-full transition-[width] duration-500', tone)} style={{ width: `${v * 100}%` }} />
    </div>
  );
}
