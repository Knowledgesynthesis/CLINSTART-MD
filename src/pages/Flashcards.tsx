import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Layers, PartyPopper, RotateCcw } from 'lucide-react';
import type { Specialty } from '@/types';
import { conditionById, conditions, specialties } from '@/data/conditions';
import { allCards, cardKindLabel, type Flashcard } from '@/lib/cards';
import { isDue, MASTERED_BOX, type Grade } from '@/lib/srs';
import { cn, shuffle } from '@/lib/utils';
import { useProgress } from '@/stores/progress';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/Progress';

const NEW_PER_SESSION = 15;

export default function Flashcards() {
  const [params, setParams] = useSearchParams();
  const conditionId = params.get('condition');
  const cards = useProgress((s) => s.cards);
  const gradeCard = useProgress((s) => s.gradeCard);
  const [specialty, setSpecialty] = useState<Specialty | 'all'>('all');
  const [queue, setQueue] = useState<Flashcard[] | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [reviewed, setReviewed] = useState(0);

  const pool = useMemo(
    () =>
      allCards.filter((c) =>
        conditionId ? c.conditionId === conditionId : specialty === 'all' || conditionById[c.conditionId].specialty === specialty,
      ),
    [conditionId, specialty],
  );

  const now = Date.now();
  const due = pool.filter((c) => cards[c.id] && isDue(cards[c.id], now));
  const fresh = pool.filter((c) => !cards[c.id]);
  const mastered = pool.filter((c) => (cards[c.id]?.box ?? 0) >= MASTERED_BOX).length;

  const start = () => {
    setQueue([...shuffle(due), ...fresh.slice(0, conditionId ? fresh.length : NEW_PER_SESSION)]);
    setFlipped(false);
    setReviewed(0);
  };

  const current = queue?.[0];

  const grade = useCallback(
    (g: Grade) => {
      if (!current) return;
      gradeCard(current.id, g);
      setReviewed((n) => n + 1);
      setFlipped(false);
      setQueue((q) => {
        if (!q) return q;
        const [head, ...rest] = q;
        // "Again" cards come back later in the same session.
        return g === 'again' ? [...rest.slice(0, 3), head, ...rest.slice(3)] : rest;
      });
    },
    [current, gradeCard],
  );

  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (e.key === ' ' || e.key === 'Enter') {
        if (!flipped) {
          e.preventDefault();
          setFlipped(true);
        }
      } else if (flipped && e.key === '1') grade('again');
      else if (flipped && e.key === '2') grade('good');
      else if (flipped && e.key === '3') grade('easy');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, flipped, grade]);

  if (queue && current) {
    const c = conditionById[current.conditionId];
    const total = reviewed + queue.length;
    return (
      <div className="container max-w-2xl py-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="text-sm text-muted-foreground tabular">
            {reviewed}/{total}
          </span>
          <ProgressBar value={reviewed / total} className="flex-1" label="Session progress" />
          <Button variant="ghost" size="sm" onClick={() => setQueue(null)}>
            End
          </Button>
        </div>
        <div className="card-surface min-h-[320px] animate-fade-in p-5 sm:p-7" key={current.id + String(flipped)}>
          <div className="flex items-center justify-between gap-2">
            <Badge tone="primary">{cardKindLabel[current.kind]}</Badge>
            <Link to={`/condition/${c.id}`} className="truncate text-xs text-muted-foreground hover:text-foreground">
              {c.name}
            </Link>
          </div>
          <p className="mt-4 text-lg font-semibold leading-snug sm:text-xl">{current.prompt}</p>
          {flipped ? (
            <div className="mt-5 animate-fade-in border-t pt-4" aria-live="polite">
              {current.answer.length > 1 ? (
                <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
                  {current.answer.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-lg font-medium text-primary">{current.answer[0]}</p>
              )}
              {current.note && <p className="mt-3 text-sm text-muted-foreground">{current.note}</p>}
            </div>
          ) : (
            <p className="mt-6 text-sm text-muted-foreground">Say or write your answer first. Retrieval is what builds memory.</p>
          )}
        </div>
        <div className="mt-4">
          {!flipped ? (
            <Button size="lg" className="w-full" onClick={() => setFlipped(true)}>
              Show answer <kbd className="ml-2 hidden rounded border border-white/30 px-1.5 text-xs sm:inline">Space</kbd>
            </Button>
          ) : (
            <div className="grid grid-cols-3 gap-2" role="group" aria-label="How well did you recall it?">
              <Button variant="danger" size="lg" onClick={() => grade('again')}>
                Again <kbd className="hidden text-xs opacity-70 sm:inline">1</kbd>
              </Button>
              <Button variant="secondary" size="lg" onClick={() => grade('good')}>
                Good <kbd className="hidden text-xs opacity-70 sm:inline">2</kbd>
              </Button>
              <Button size="lg" onClick={() => grade('easy')}>
                Easy <kbd className="hidden text-xs opacity-70 sm:inline">3</kbd>
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (queue && !current) {
    return (
      <div className="container max-w-xl py-12 text-center">
        <PartyPopper className="mx-auto h-12 w-12 text-primary" aria-hidden />
        <h1 className="mt-4 text-2xl font-bold">Session done</h1>
        <p className="mt-2 text-muted-foreground">
          {reviewed} reviews. Cards return just before you would forget them — come back tomorrow.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Button variant="outline" onClick={() => setQueue(null)}>
            Back to decks
          </Button>
          <Link to="/quiz" className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground">
            Take a quiz
          </Link>
        </div>
      </div>
    );
  }

  const opt = (active: boolean) =>
    cn('rounded-lg border px-3 py-2 text-sm transition-colors', active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted');

  return (
    <div className="container max-w-3xl">
      <PageHeader eyebrow="Drill" title="Flashcards">
        {allCards.length} cards — five per condition: stabilize, first test, most accurate test, pitfall and numbers. Grading schedules each card (10 min → 1 → 3 → 7 → 16 → 35 days).
      </PageHeader>

      {conditionId && conditionById[conditionId] ? (
        <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
          <span>
            Deck: <span className="font-semibold">{conditionById[conditionId].name}</span>
          </span>
          <button
            type="button"
            className="text-primary hover:underline"
            onClick={() => {
              const n = new URLSearchParams(params);
              n.delete('condition');
              setParams(n);
            }}
          >
            Use all cards
          </button>
        </div>
      ) : (
        <fieldset className="mb-4">
          <legend className="mb-2 text-sm font-semibold">Deck</legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={opt(specialty === 'all')} onClick={() => setSpecialty('all')} aria-pressed={specialty === 'all'}>
              All ({allCards.length})
            </button>
            {specialties.map((s) => (
              <button key={s.id} type="button" className={opt(specialty === s.id)} onClick={() => setSpecialty(s.id)} aria-pressed={specialty === s.id}>
                {s.label}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="grid grid-cols-3 gap-3">
        {[
          ['Due', due.length, 'text-warning'],
          ['New', fresh.length, 'text-info'],
          ['Mastered', mastered, 'text-success'],
        ].map(([label, n, cls]) => (
          <div key={label as string} className="card-surface p-4 text-center">
            <p className={cn('text-3xl font-bold tabular', cls as string)}>{n as number}</p>
            <p className="text-xs text-muted-foreground">{label as string}</p>
          </div>
        ))}
      </div>
      <ProgressBar value={pool.length ? mastered / pool.length : 0} className="mt-4" tone="bg-success" label="Cards mastered in this deck" />

      <div className="mt-6 flex flex-wrap gap-2">
        <Button size="lg" onClick={start} disabled={!due.length && !fresh.length}>
          <Layers className="h-5 w-5" /> {due.length ? `Review ${due.length} due` : 'Start'}
          {fresh.length > 0 && ` + ${Math.min(fresh.length, conditionId ? fresh.length : NEW_PER_SESSION)} new`}
        </Button>
        {!due.length && !fresh.length && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <RotateCcw className="h-4 w-4" /> Nothing due. Next reviews unlock over the coming days.
          </p>
        )}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">
        Keyboard: Space to flip · 1 Again · 2 Good · 3 Easy. {conditions.length} conditions covered.
      </p>
    </div>
  );
}
