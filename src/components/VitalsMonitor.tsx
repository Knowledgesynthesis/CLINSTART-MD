import { useEffect, useRef, useState } from 'react';
import type { Vitals } from '@/types';
import { cn } from '@/lib/utils';

type Level = 'ok' | 'warn' | 'bad';

function level(key: keyof Vitals, v: Vitals): Level {
  const x = v[key];
  switch (key) {
    case 'hr':
      return x < 50 || x > 120 ? 'bad' : x < 60 || x > 100 ? 'warn' : 'ok';
    case 'sbp':
      return x < 90 || x > 180 ? 'bad' : x < 100 || x > 160 ? 'warn' : 'ok';
    case 'spo2':
      return x < 90 ? 'bad' : x < 94 ? 'warn' : 'ok';
    case 'rr':
      return x < 8 || x > 28 ? 'bad' : x < 12 || x > 20 ? 'warn' : 'ok';
    case 'temp':
      return x >= 39 || x < 35 ? 'bad' : x >= 38 || x < 36 ? 'warn' : 'ok';
    default:
      return 'ok';
  }
}

const color: Record<Level, string> = {
  ok: 'text-emerald-400',
  warn: 'text-amber-300',
  bad: 'text-rose-400',
};

function Tile({ label, value, unit, lvl, sub, flash }: { label: string; value: string; unit: string; lvl: Level; sub?: string; flash: boolean }) {
  return (
    <div className={cn('rounded-lg bg-white/5 px-2 py-1.5 sm:px-3 sm:py-2', flash && 'animate-pop ring-1 ring-white/30')}>
      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        <span>{label}</span>
        {lvl === 'bad' && <span className="h-1.5 w-1.5 animate-flash rounded-full bg-rose-400" aria-hidden />}
      </div>
      <div className={cn('whitespace-nowrap font-mono text-xl font-semibold tabular leading-tight sm:text-3xl', color[lvl])}>
        {value}
        {unit && <span className="ml-1 text-xs font-normal text-slate-400">{unit}</span>}
      </div>
      {sub && <div className="font-mono text-[11px] text-slate-400">{sub}</div>}
    </div>
  );
}

export function VitalsMonitor({ vitals, alarm }: { vitals: Vitals; alarm?: string | null }) {
  const prev = useRef(vitals);
  const [changed, setChanged] = useState<Set<keyof Vitals>>(new Set());

  useEffect(() => {
    const diff = new Set<keyof Vitals>();
    (Object.keys(vitals) as (keyof Vitals)[]).forEach((k) => {
      if (vitals[k] !== prev.current[k]) diff.add(k);
    });
    prev.current = vitals;
    if (diff.size) {
      setChanged(diff);
      const t = setTimeout(() => setChanged(new Set()), 900);
      return () => clearTimeout(t);
    }
  }, [vitals]);

  const map = Math.round(vitals.dbp + (vitals.sbp - vitals.dbp) / 3);
  const hrLvl = level('hr', vitals);
  const duration = Math.max(0.6, Math.min(3, 120 / Math.max(vitals.hr, 20)));

  return (
    <section aria-label="Patient monitor" className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2 text-slate-100 shadow-inner sm:p-3">
      <div className="mb-1.5 flex items-center gap-3 sm:mb-2">
        <svg viewBox="0 0 200 40" className="h-6 flex-1 sm:h-10" preserveAspectRatio="none" aria-hidden>
          <path
            d="M0 22 H40 l4 -2 4 2 H60 l3 6 4 -26 4 32 3 -12 H100 l6 -4 6 4 H140 l3 6 4 -26 4 32 3 -12 H200"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeDasharray="200"
            className={cn('animate-ecg', color[hrLvl])}
            style={{ animationDuration: `${duration}s` }}
          />
        </svg>
        <span className={cn('font-mono text-xs', color[hrLvl])} aria-hidden>
          ♥
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5 sm:gap-2" aria-live="polite">
        <Tile label="HR" value={String(vitals.hr)} unit="/min" lvl={hrLvl} flash={changed.has('hr')} />
        <Tile
          label="BP"
          value={`${vitals.sbp}/${vitals.dbp}`}
          unit=""
          sub={`MAP ${map}`}
          lvl={level('sbp', vitals)}
          flash={changed.has('sbp') || changed.has('dbp')}
        />
        <Tile label="SpO₂" value={String(vitals.spo2)} unit="%" lvl={level('spo2', vitals)} flash={changed.has('spo2')} />
        <Tile label="RR" value={String(vitals.rr)} unit="/min" lvl={level('rr', vitals)} flash={changed.has('rr')} />
        <Tile label="Temp" value={vitals.temp.toFixed(1)} unit="°C" lvl={level('temp', vitals)} flash={changed.has('temp')} />
      </div>
      {alarm && (
        <p role="alert" className="mt-2 animate-shake rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-2 text-sm font-medium text-rose-200">
          {alarm}
        </p>
      )}
    </section>
  );
}
