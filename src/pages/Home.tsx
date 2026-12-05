import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Flame, HeartPulse, Layers, ListChecks, Search, Sparkles, Target } from 'lucide-react';
import { complaints, conditions, conditionById, conditionsForComplaint } from '@/data/conditions';
import { cases } from '@/data/cases';
import { updates } from '@/data/updates';
import { allCards } from '@/lib/cards';
import { conditionMastery } from '@/lib/mastery';
import { isDue } from '@/lib/srs';
import { buttonClass } from '@/lib/styles';
import { streak, useProgress } from '@/stores/progress';
import { useUi } from '@/stores/ui';
import { ProgressBar } from '@/components/ui/Progress';

const steps = [
  { icon: BookOpen, title: 'Learn', to: '/learn', text: 'Each condition answers five questions: recognize, stabilize, first test, most accurate test, and traps. Turn on self-test to hide answers.' },
  { icon: HeartPulse, title: 'Simulate', to: '/cases', text: 'Branching cases with a live monitor. Wrong choices have consequences you can see.' },
  { icon: Layers, title: 'Drill', to: '/flashcards', text: 'Spaced repetition schedules every card just before you would forget it.' },
  { icon: ListChecks, title: 'Test', to: '/quiz', text: 'Board-style questions and sequencing drills, with explanations tied to the evidence.' },
];

export default function Home() {
  const setPalette = useUi((s) => s.setPalette);
  const progress = useProgress();
  const now = Date.now();

  const stats = useMemo(() => {
    const m = conditions.map((c) => conditionMastery(c.id, progress));
    const overall = m.reduce((a, b) => a + b, 0) / m.length;
    const mastered = m.filter((x) => x >= 0.85).length;
    const due = allCards.filter((c) => progress.cards[c.id] && isDue(progress.cards[c.id], now)).length;
    const started = Object.keys(progress.cards).length + Object.keys(progress.questions).length + Object.keys(progress.cases).length > 0;
    return { overall, mastered, due, started };
  }, [progress, now]);

  const days = streak(progress.days);
  const nextCase = cases.find((c) => !progress.cases[c.id]) ?? cases[0];

  return (
    <div>
      <section className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.15),transparent_60%)]" />
        <div className="container relative py-12 sm:py-16">
          <p className="chip mb-4 border-primary/30 bg-accent text-accent-foreground">
            <Sparkles className="h-3.5 w-3.5" /> Updated to guidelines through 2026
          </p>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Know what to do <span className="text-primary">first</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            48 acute conditions reduced to the decisions that matter: how to stabilize, which test to order first, which test is most
            accurate, and which traps to avoid. Then practice until it is automatic.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={`/cases/${nextCase.id}`} className={buttonClass('primary', 'lg')}>
              <HeartPulse className="h-5 w-5" /> Run a case
            </Link>
            <Link to="/learn" className={buttonClass('outline', 'lg')}>
              Browse conditions
            </Link>
            <button type="button" onClick={() => setPalette(true)} className={buttonClass('ghost', 'lg', 'text-muted-foreground')}>
              <Search className="h-5 w-5" /> Search
            </button>
          </div>
        </div>
      </section>

      {stats.started && (
        <section className="container pt-8" aria-label="Your progress">
          <div className="card-surface grid gap-4 p-4 sm:grid-cols-4 sm:p-5">
            <div className="sm:col-span-2">
              <p className="text-sm text-muted-foreground">Overall mastery</p>
              <p className="text-2xl font-bold tabular">{Math.round(stats.overall * 100)}%</p>
              <ProgressBar value={stats.overall} className="mt-2" label="Overall mastery" />
            </div>
            <div className="flex items-center gap-3">
              <Flame className="h-8 w-8 text-warning" aria-hidden />
              <div>
                <p className="text-2xl font-bold tabular">{days}</p>
                <p className="text-xs text-muted-foreground">day streak</p>
              </div>
            </div>
            <Link to="/flashcards" className="flex items-center gap-3 rounded-lg hover:bg-muted sm:-m-2 sm:p-2">
              <Target className="h-8 w-8 text-primary" aria-hidden />
              <div>
                <p className="text-2xl font-bold tabular">{stats.due}</p>
                <p className="text-xs text-muted-foreground">cards due · {stats.mastered} conditions mastered</p>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section className="container py-10" aria-labelledby="how">
        <h2 id="how" className="text-xl font-bold">
          How you master it
        </h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Link to={s.to} className="card-surface group flex h-full flex-col gap-2 p-4 transition-colors hover:border-primary/40">
                <span className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-accent-foreground">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">Step {i + 1}</span>
                </span>
                <span className="font-semibold group-hover:text-primary">{s.title}</span>
                <span className="text-sm text-muted-foreground">{s.text}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="container pb-10" aria-labelledby="complaints">
        <div className="flex items-end justify-between">
          <h2 id="complaints" className="text-xl font-bold">
            Start from the complaint
          </h2>
          <Link to="/complaints" className="text-sm font-medium text-primary hover:underline">
            All complaints
          </Link>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {complaints.map((c) => (
            <li key={c.id}>
              <Link
                to={`/complaints#${c.id}`}
                className="flex h-full items-center justify-between gap-2 rounded-lg border bg-card px-3 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-accent"
              >
                {c.label}
                <span className="text-xs text-muted-foreground tabular">{conditionsForComplaint(c.id).length}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container pb-12" aria-labelledby="updates">
        <h2 id="updates" className="text-xl font-bold">
          What changed recently
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">Practice-changing updates already built into the content.</p>
        <ul className="mt-4 divide-y rounded-xl border bg-card">
          {updates.map((u) => (
            <li key={u.source}>
              <Link to={`/condition/${u.conditionId}`} className="group flex items-start gap-4 p-4 hover:bg-muted/60">
                <span className="w-16 shrink-0 font-mono text-xs text-muted-foreground tabular">{u.date}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{u.source}</span>
                  <span className="block text-sm text-muted-foreground">{u.change}</span>
                </span>
                <span className="hidden shrink-0 items-center gap-1 text-xs font-medium text-primary sm:flex">
                  {conditionById[u.conditionId]?.name}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
