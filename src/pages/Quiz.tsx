import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ListChecks, RotateCcw, Shuffle, Target, X } from 'lucide-react';
import type { Question, Specialty } from '@/types';
import { questions } from '@/data/questions';
import { conditionById, specialties } from '@/data/conditions';
import { useProgress } from '@/stores/progress';
import { buildSession, type Mode } from '@/lib/session';
import { cn } from '@/lib/utils';
import { PageHeader } from '@/components/PageHeader';
import { QuestionCard } from '@/components/QuestionCard';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/Progress';

export default function Quiz() {
  const stats = useProgress((s) => s.questions);
  const answerQuestion = useProgress((s) => s.answerQuestion);
  const [specialty, setSpecialty] = useState<Specialty | 'all'>('all');
  const [mode, setMode] = useState<Mode>('smart');
  const [count, setCount] = useState(10);
  const [session, setSession] = useState<Question[] | null>(null);
  const [i, setI] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);

  const pool = useMemo(
    () => questions.filter((q) => specialty === 'all' || conditionById[q.conditionId]?.specialty === specialty),
    [specialty],
  );
  const missed = pool.filter((q) => stats[q.id] && !stats[q.id].last).length;
  const answered = questions.filter((q) => stats[q.id]).length;
  const accuracy = answered ? questions.filter((q) => stats[q.id]?.last).length / answered : 0;

  const start = () => {
    const s = buildSession(pool, stats, mode, count);
    setSession(s);
    setI(0);
    setResults([]);
  };

  const opt = (active: boolean) =>
    cn('rounded-lg border px-3 py-2 text-sm transition-colors', active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted');

  if (session && session.length === 0) {
    return (
      <div className="container max-w-2xl py-12 text-center">
        <p className="text-muted-foreground">No questions match — you have no missed questions in this set.</p>
        <Button className="mt-4" onClick={() => setSession(null)}>
          Back
        </Button>
      </div>
    );
  }

  if (session && i < session.length) {
    const q = session[i];
    return (
      <div className="container max-w-2xl py-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="text-sm text-muted-foreground tabular">
            {i + 1}/{session.length}
          </span>
          <ProgressBar value={i / session.length} className="flex-1" label="Quiz progress" />
          <span className="text-sm font-medium tabular text-success">{results.filter(Boolean).length} ✓</span>
          <Button variant="ghost" size="sm" onClick={() => setSession(null)}>
            End
          </Button>
        </div>
        <QuestionCard
          key={`${q.id}-${i}`}
          q={q}
          onAnswered={(ok) => {
            answerQuestion(q.id, ok);
            setResults((r) => [...r, ok]);
          }}
          onNext={() => setI(i + 1)}
          nextLabel={i + 1 < session.length ? 'Next question' : 'See results'}
        />
      </div>
    );
  }

  if (session) {
    const right = results.filter(Boolean).length;
    return (
      <div className="container max-w-2xl py-8">
        <div className="card-surface p-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Session complete</p>
          <p className="mt-2 text-5xl font-extrabold tabular">
            {right}/{session.length}
          </p>
          <p className="mt-1 text-muted-foreground">{Math.round((right / session.length) * 100)}% correct</p>
        </div>
        <ul className="mt-4 divide-y rounded-xl border bg-card">
          {session.map((q, idx) => (
            <li key={q.id} className="flex items-start gap-3 p-3 text-sm">
              {results[idx] ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-label="Correct" /> : <X className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-label="Incorrect" />}
              <span className="flex-1">{q.stem}</span>
              <Link to={`/condition/${q.conditionId}`} className="shrink-0 text-xs font-medium text-primary hover:underline">
                Review
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={start}>
            <RotateCcw className="h-4 w-4" /> Another round
          </Button>
          <Button variant="outline" onClick={() => setSession(null)}>
            Change settings
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-3xl">
      <PageHeader eyebrow="Test" title="Question bank">
        {questions.length} questions: single-best-answer and sequencing. Smart mode serves what you missed, then what you have not seen, then what is due.
      </PageHeader>
      {answered > 0 && (
        <p className="mb-4 text-sm text-muted-foreground">
          Answered {answered}/{questions.length} · last-attempt accuracy {Math.round(accuracy * 100)}%
        </p>
      )}
      <div className="card-surface space-y-5 p-4 sm:p-5">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Mode</legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={opt(mode === 'smart')} onClick={() => setMode('smart')} aria-pressed={mode === 'smart'}>
              <Target className="mr-1.5 inline h-4 w-4" /> Smart
            </button>
            <button type="button" className={opt(mode === 'missed')} onClick={() => setMode('missed')} aria-pressed={mode === 'missed'}>
              <X className="mr-1.5 inline h-4 w-4" /> Missed ({missed})
            </button>
            <button type="button" className={opt(mode === 'random')} onClick={() => setMode('random')} aria-pressed={mode === 'random'}>
              <Shuffle className="mr-1.5 inline h-4 w-4" /> Random
            </button>
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Topic</legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={opt(specialty === 'all')} onClick={() => setSpecialty('all')} aria-pressed={specialty === 'all'}>
              All
            </button>
            {specialties.map((s) => (
              <button key={s.id} type="button" className={opt(specialty === s.id)} onClick={() => setSpecialty(s.id)} aria-pressed={specialty === s.id}>
                {s.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Length</legend>
          <div className="flex flex-wrap gap-2">
            {[5, 10, 20, 50].map((n) => (
              <button key={n} type="button" className={opt(count === n)} onClick={() => setCount(n)} aria-pressed={count === n}>
                {n}
              </button>
            ))}
          </div>
        </fieldset>
        <Button size="lg" onClick={start} disabled={!pool.length}>
          <ListChecks className="h-5 w-5" /> Start ({Math.min(count, mode === 'missed' ? missed : pool.length)} questions)
        </Button>
      </div>
    </div>
  );
}
