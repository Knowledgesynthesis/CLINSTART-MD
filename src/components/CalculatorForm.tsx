import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { CalcValues, Calculator } from '@/types';
import { cn } from '@/lib/utils';
import { toneClass } from '@/lib/styles';

export function CalculatorForm({ calc, compact = false }: { calc: Calculator; compact?: boolean }) {
  const [values, setValues] = useState<CalcValues>({});
  const result = useMemo(() => calc.compute(values), [calc, values]);
  const set = (id: string, v: number | boolean | undefined) => setValues((s) => ({ ...s, [id]: v }));

  return (
    <div className={cn('grid gap-4', !compact && 'lg:grid-cols-[1fr_320px]')}>
      <form className="space-y-3" onSubmit={(e) => e.preventDefault()} aria-label={`${calc.name} inputs`}>
        {calc.fields.map((f) => {
          if (f.type === 'check') {
            const on = values[f.id] === true;
            return (
              <label
                key={f.id}
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors',
                  on ? 'border-primary/50 bg-accent' : 'bg-card hover:bg-muted',
                )}
              >
                <input type="checkbox" checked={on} onChange={(e) => set(f.id, e.target.checked)} className="mt-0.5 h-4 w-4 accent-[hsl(var(--primary))]" />
                <span className="flex-1 text-sm">
                  {f.label}
                  {f.hint && <span className="block text-xs text-muted-foreground">{f.hint}</span>}
                </span>
                <span className="font-mono text-xs text-muted-foreground tabular">{f.points > 0 ? `+${f.points}` : f.points}</span>
              </label>
            );
          }
          if (f.type === 'select') {
            return (
              <fieldset key={f.id} className="rounded-lg border bg-card p-3">
                <legend className="px-1 text-sm font-medium">{f.label}</legend>
                {f.hint && <p className="mb-2 text-xs text-muted-foreground">{f.hint}</p>}
                <div className="flex flex-wrap gap-2">
                  {f.options.map((o, i) => {
                    const on = values[f.id] === i;
                    return (
                      <label
                        key={o.label}
                        className={cn(
                          'cursor-pointer rounded-lg border px-3 py-1.5 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                          on ? 'border-primary bg-primary text-primary-foreground' : 'hover:bg-muted',
                        )}
                      >
                        <input type="radio" name={`${calc.id}-${f.id}`} className="sr-only" checked={on} onChange={() => set(f.id, i)} />
                        {o.label}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            );
          }
          return (
            <label key={f.id} className="flex items-center gap-3 rounded-lg border bg-card p-3">
              <span className="flex-1 text-sm font-medium">{f.label}</span>
              <input
                type="number"
                inputMode="decimal"
                min={f.min}
                max={f.max}
                step={f.step ?? 1}
                placeholder={f.placeholder}
                value={typeof values[f.id] === 'number' ? String(values[f.id]) : ''}
                onChange={(e) => set(f.id, e.target.value === '' ? undefined : Number(e.target.value))}
                className="h-9 w-28 rounded-md border bg-background px-2 text-right font-mono tabular"
              />
              {f.unit && <span className="w-24 text-xs text-muted-foreground">{f.unit}</span>}
            </label>
          );
        })}
      </form>
      <div className="lg:sticky lg:top-20 lg:self-start">
        <div
          className={cn('rounded-xl border p-4 transition-colors', result ? toneClass[result.tone] : 'bg-muted/50')}
          aria-live="polite"
        >
          <p className="text-xs font-semibold uppercase tracking-wider opacity-80">{calc.short}</p>
          {result ? (
            <>
              <p className="mt-1 font-mono text-3xl font-bold tabular">{result.value}</p>
              <p className="mt-1 font-semibold">{result.band}</p>
              {result.detail && <p className="mt-2 text-sm opacity-90">{result.detail}</p>}
            </>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">Complete the inputs to see the result.</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setValues({})}
          className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
        {calc.caveat && <p className="mt-3 text-xs text-muted-foreground">{calc.caveat}</p>}
        <p className="mt-2 text-xs text-muted-foreground">Source: {calc.source}</p>
      </div>
    </div>
  );
}
