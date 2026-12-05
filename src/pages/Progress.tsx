import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Layers, ListChecks, HeartPulse, Trash2 } from 'lucide-react';
import { conditions, specialties } from '@/data/conditions';
import { questions } from '@/data/questions';
import { cases } from '@/data/cases';
import { allCards } from '@/lib/cards';
import { conditionMastery } from '@/lib/mastery';
import { MASTERED_BOX } from '@/lib/srs';
import { streak, useProgress } from '@/stores/progress';
import { PageHeader } from '@/components/PageHeader';
import { ProgressBar, ProgressRing } from '@/components/ui/Progress';
import { Button } from '@/components/ui/Button';

export default function Progress() {
  const progress = useProgress();
  const [confirm, setConfirm] = useState(false);

  const per = useMemo(() => conditions.map((c) => ({ c, m: conditionMastery(c.id, progress) })), [progress]);
  const overall = per.reduce((a, x) => a + x.m, 0) / per.length;
  const bySpecialty = specialties.map((s) => {
    const list = per.filter((x) => x.c.specialty === s.id);
    return { s, m: list.reduce((a, x) => a + x.m, 0) / list.length };
  });
  const weakest = per
    .filter((x) => progress.visited[x.c.id] || x.m > 0)
    .sort((a, b) => a.m - b.m)
    .slice(0, 6);
  const notStarted = per.filter((x) => x.m === 0 && !progress.visited[x.c.id]).length;

  const masteredCards = allCards.filter((c) => (progress.cards[c.id]?.box ?? 0) >= MASTERED_BOX).length;
  const answered = questions.filter((q) => progress.questions[q.id]);
  const correct = answered.filter((q) => progress.questions[q.id].last).length;
  const casesDone = cases.filter((k) => progress.cases[k.id]).length;

  const tiles = [
    { icon: Flame, label: 'Day streak', value: String(streak(progress.days)), cls: 'text-warning' },
    { icon: Layers, label: 'Cards mastered', value: `${masteredCards}/${allCards.length}`, cls: 'text-success' },
    { icon: ListChecks, label: 'Question accuracy', value: answered.length ? `${Math.round((correct / answered.length) * 100)}%` : '—', cls: 'text-info' },
    { icon: HeartPulse, label: 'Cases completed', value: `${casesDone}/${cases.length}`, cls: 'text-primary' },
  ];

  return (
    <div className="container max-w-4xl">
      <PageHeader eyebrow="You" title="Progress">
        Mastery blends flashcard retention (50%), latest question answers (30%) and best case score (20%). Stored on this device only.
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className="card-surface p-4">
            <t.icon className={`h-5 w-5 ${t.cls}`} aria-hidden />
            <p className="mt-2 text-2xl font-bold tabular">{t.value}</p>
            <p className="text-xs text-muted-foreground">{t.label}</p>
          </div>
        ))}
      </div>

      <section className="card-surface mt-6 flex items-center gap-5 p-5" aria-label="Overall mastery">
        <ProgressRing value={overall} size={84} stroke={7} />
        <div>
          <p className="text-sm text-muted-foreground">Overall mastery</p>
          <p className="text-3xl font-bold tabular">{Math.round(overall * 100)}%</p>
          <p className="text-sm text-muted-foreground">{notStarted} conditions not started</p>
        </div>
      </section>

      <section className="mt-6" aria-labelledby="by-specialty">
        <h2 id="by-specialty" className="section-title">
          By specialty
        </h2>
        <ul className="card-surface space-y-3 p-4">
          {bySpecialty.map(({ s, m }) => (
            <li key={s.id}>
              <Link to={`/learn?specialty=${s.id}`} className="flex items-center gap-3 text-sm hover:text-primary">
                <span className="w-44 shrink-0 truncate">{s.label}</span>
                <ProgressBar value={m} className="flex-1" tone={m >= 0.85 ? 'bg-success' : m >= 0.5 ? 'bg-info' : 'bg-warning'} label={`${s.label} mastery`} />
                <span className="w-10 text-right tabular">{Math.round(m * 100)}%</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {weakest.length > 0 && (
        <section className="mt-6" aria-labelledby="weak">
          <h2 id="weak" className="section-title">
            Focus next
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {weakest.map(({ c, m }) => (
              <li key={c.id}>
                <Link to={`/condition/${c.id}`} className="card-surface flex items-center gap-3 p-3 hover:border-primary/40">
                  <ProgressRing value={m} size={36} stroke={3.5} />
                  <span className="text-sm font-medium">{c.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10 border-t pt-6">
        {confirm ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm">Erase all progress on this device?</span>
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                progress.reset();
                setConfirm(false);
              }}
            >
              Erase
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirm(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <Button variant="ghost" size="sm" onClick={() => setConfirm(true)}>
            <Trash2 className="h-4 w-4" /> Reset progress
          </Button>
        )}
      </section>
    </div>
  );
}
