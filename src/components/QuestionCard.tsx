import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, RotateCcw, Undo2, X } from 'lucide-react';
import type { McqQuestion, Question, SequenceQuestion } from '@/types';
import { conditionById } from '@/data/conditions';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { cn, shuffle } from '@/lib/utils';

const skillLabel = {
  stabilize: 'Stabilize',
  'first-test': 'First test',
  'most-accurate': 'Most accurate',
  pitfall: 'Pitfall',
  interpret: 'Interpret',
} as const;

interface Props {
  q: Question;
  onAnswered?: (correct: boolean) => void;
  onNext?: () => void;
  nextLabel?: string;
  showCondition?: boolean;
}

export function QuestionCard({ q, onAnswered, onNext, nextLabel = 'Next', showCondition = true }: Props) {
  const c = conditionById[q.conditionId];
  return (
    <article className="card-surface animate-fade-in p-4 sm:p-6" aria-labelledby={`stem-${q.id}`}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge tone="primary">{skillLabel[q.skill]}</Badge>
        {q.type === 'sequence' && <Badge tone="info">Put in order</Badge>}
        {showCondition && c && <span className="text-xs text-muted-foreground">{c.name}</span>}
      </div>
      <h2 id={`stem-${q.id}`} className="text-base font-semibold leading-relaxed sm:text-lg">
        {q.stem}
      </h2>
      {q.type === 'mcq' ? (
        <Mcq key={q.id} q={q} onAnswered={onAnswered} onNext={onNext} nextLabel={nextLabel} />
      ) : (
        <Sequence key={q.id} q={q} onAnswered={onAnswered} onNext={onNext} nextLabel={nextLabel} />
      )}
    </article>
  );
}

function Explanation({ correct, q, onNext, nextLabel }: { correct: boolean; q: Question; onNext?: () => void; nextLabel: string }) {
  return (
    <div className="mt-4 animate-fade-in space-y-3" aria-live="polite">
      <div
        className={cn(
          'rounded-lg border p-3 text-sm',
          correct ? 'border-success/30 bg-success-soft text-success-fg' : 'border-danger/30 bg-danger-soft text-danger-fg',
        )}
      >
        <p className="font-semibold">{correct ? 'Correct.' : 'Not quite.'}</p>
        <p className="mt-1">{q.explanation}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {onNext && (
          <Button onClick={onNext} autoFocus>
            {nextLabel} <ChevronRight className="h-4 w-4" />
          </Button>
        )}
        <Link to={`/condition/${q.conditionId}`} className="text-sm font-medium text-primary hover:underline">
          Review {conditionById[q.conditionId]?.name}
        </Link>
      </div>
    </div>
  );
}

function Mcq({ q, onAnswered, onNext, nextLabel }: { q: McqQuestion; onAnswered?: (c: boolean) => void; onNext?: () => void; nextLabel: string }) {
  const order = useMemo(() => shuffle(q.options.map((_, i) => i)), [q]);
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;

  const pick = (i: number) => {
    if (done) return;
    setPicked(i);
    onAnswered?.(i === q.answer);
  };

  return (
    <>
      <ul className="mt-4 space-y-2" role="list">
        {order.map((i, pos) => {
          const isAnswer = i === q.answer;
          const isPicked = i === picked;
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => pick(i)}
                disabled={done}
                className={cn(
                  'flex w-full items-start gap-3 rounded-lg border p-3 text-left text-sm transition-colors disabled:cursor-default',
                  !done && 'hover:border-primary/50 hover:bg-accent',
                  done && isAnswer && 'border-success/50 bg-success-soft text-success-fg',
                  done && isPicked && !isAnswer && 'animate-shake border-danger/50 bg-danger-soft text-danger-fg',
                  done && !isPicked && !isAnswer && 'opacity-60',
                )}
              >
                <span
                  className={cn(
                    'grid h-6 w-6 shrink-0 place-items-center rounded-md border text-xs font-semibold',
                    done && isAnswer && 'border-success bg-success text-white',
                    done && isPicked && !isAnswer && 'border-danger bg-danger text-white',
                  )}
                  aria-hidden
                >
                  {done && isAnswer ? <Check className="h-3.5 w-3.5" /> : done && isPicked ? <X className="h-3.5 w-3.5" /> : String.fromCharCode(65 + pos)}
                </span>
                <span className="flex-1">{q.options[i]}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {done && <Explanation correct={picked === q.answer} q={q} onNext={onNext} nextLabel={nextLabel} />}
    </>
  );
}

function Sequence({ q, onAnswered, onNext, nextLabel }: { q: SequenceQuestion; onAnswered?: (c: boolean) => void; onNext?: () => void; nextLabel: string }) {
  const pool = useMemo(() => {
    let s = shuffle(q.items.map((_, i) => i));
    if (s.every((v, i) => v === i)) s = s.slice().reverse();
    return s;
  }, [q]);
  const [chosen, setChosen] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const allPlaced = chosen.length === q.items.length;
  const correct = checked && chosen.every((v, i) => v === i);

  const check = () => {
    setChecked(true);
    onAnswered?.(chosen.every((v, i) => v === i));
  };

  return (
    <>
      <p className="mt-2 text-sm text-muted-foreground">Tap the steps in the order you would do them.</p>
      <ol className="mt-4 space-y-2" aria-label="Your order">
        {q.items.map((_, pos) => {
          const v = chosen[pos];
          const ok = checked && v === pos;
          return (
            <li
              key={pos}
              className={cn(
                'flex min-h-11 items-center gap-3 rounded-lg border border-dashed p-2.5 text-sm',
                v !== undefined && 'border-solid bg-card',
                checked && (ok ? 'border-success/50 bg-success-soft text-success-fg' : 'border-danger/50 bg-danger-soft text-danger-fg'),
              )}
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold text-foreground">{pos + 1}</span>
              <span className="flex-1">{v !== undefined ? q.items[v] : <span className="text-muted-foreground">—</span>}</span>
              {checked && !ok && <span className="text-xs">→ {q.items[pos]}</span>}
            </li>
          );
        })}
      </ol>
      {!checked && (
        <>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Steps to place">
            {pool
              .filter((i) => !chosen.includes(i))
              .map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setChosen((c) => [...c, i])}
                  className="rounded-lg border bg-secondary px-3 py-2 text-left text-sm transition-colors hover:border-primary/50 hover:bg-accent"
                >
                  {q.items[i]}
                </button>
              ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={check} disabled={!allPlaced}>
              Check order
            </Button>
            <Button variant="outline" onClick={() => setChosen((c) => c.slice(0, -1))} disabled={!chosen.length}>
              <Undo2 className="h-4 w-4" /> Undo
            </Button>
            <Button variant="ghost" onClick={() => setChosen([])} disabled={!chosen.length}>
              <RotateCcw className="h-4 w-4" /> Clear
            </Button>
          </div>
        </>
      )}
      {checked && <Explanation correct={correct} q={q} onNext={onNext} nextLabel={nextLabel} />}
    </>
  );
}
