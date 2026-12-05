import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertOctagon,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Calculator as CalcIcon,
  CheckCircle2,
  ChevronDown,
  Circle,
  ClipboardList,
  FlaskConical,
  Hash,
  HeartPulse,
  Layers,
  LogOut,
  Microscope,
  ShieldAlert,
  Workflow,
} from 'lucide-react';
import { conditionById, conditions, specialtyLabel } from '@/data/conditions';
import { calculatorById } from '@/data/calculators';
import { algorithmById } from '@/data/algorithms';
import { caseById } from '@/data/cases';
import { questions } from '@/data/questions';
import { casesFor, conditionMastery, masteryLevel } from '@/lib/mastery';
import { buttonClass } from '@/lib/styles';
import { cn } from '@/lib/utils';
import { useProgress } from '@/stores/progress';
import { AcuityBadge } from '@/components/AcuityBadge';
import { Badge } from '@/components/ui/Badge';
import { ProgressRing } from '@/components/ui/Progress';
import { Switch } from '@/components/ui/Switch';
import { Reveal } from '@/components/Reveal';
import { CalculatorForm } from '@/components/CalculatorForm';
import { QuestionCard } from '@/components/QuestionCard';
import NotFound from './NotFound';

const sections = [
  ['recognize', 'Recognize'],
  ['stabilize', 'Stabilize'],
  ['tests', 'Tests'],
  ['numbers', 'Numbers'],
  ['pitfalls', 'Pitfalls'],
  ['evidence', 'Evidence'],
  ['practice', 'Practice'],
] as const;

function Section({ id, icon: Icon, title, children }: { id: string; icon: typeof Circle; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28" aria-labelledby={`h-${id}`}>
      <h2 id={`h-${id}`} className="section-title">
        <Icon className="h-4 w-4 text-primary" aria-hidden /> {title}
      </h2>
      {children}
    </section>
  );
}

export default function ConditionPage() {
  const { id = '' } = useParams();
  const c = conditionById[id];
  const progress = useProgress();
  const { selfTest, setSelfTest, visit, answerQuestion } = progress;
  const [done, setDone] = useState<Set<number>>(new Set());
  const [qi, setQi] = useState(0);
  const [openCalc, setOpenCalc] = useState<string | null>(null);

  useEffect(() => {
    if (c) visit(c.id);
    setDone(new Set());
    setQi(0);
    setOpenCalc(null);
  }, [c, visit]);

  const qs = useMemo(() => questions.filter((q) => q.conditionId === id), [id]);

  if (!c) return <NotFound />;

  const mastery = conditionMastery(c.id, progress);
  const level = masteryLevel(mastery);
  const siblings = conditions.filter((x) => x.specialty === c.specialty);
  const idx = siblings.findIndex((x) => x.id === c.id);
  const prev = siblings[idx - 1];
  const next = siblings[idx + 1];
  const caseIds = casesFor(c.id);
  const algo = c.algorithm ? algorithmById[c.algorithm] : undefined;
  const calcs = (c.calculators ?? []).map((k) => calculatorById[k]).filter(Boolean);

  const toggle = (i: number) =>
    setDone((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <article className="container max-w-4xl">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-muted-foreground">
        <Link to="/learn" className="hover:text-foreground">
          Learn
        </Link>
        <span className="mx-1.5">/</span>
        <Link to={`/learn?specialty=${c.specialty}`} className="hover:text-foreground">
          {specialtyLabel[c.specialty]}
        </Link>
      </nav>

      <header className="pb-4 pt-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{c.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <AcuityBadge acuity={c.acuity} />
              <Badge tone={level.tone}>{level.label}</Badge>
            </div>
          </div>
          <ProgressRing value={mastery} size={56} stroke={5} />
        </div>
        <div className="mt-4 rounded-xl border-l-4 border-primary bg-accent/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-foreground">Bottom line</p>
          <p className="mt-1 font-medium leading-relaxed">{c.bottomLine}</p>
        </div>
        <div className="mt-4">
          <Switch
            checked={selfTest}
            onChange={setSelfTest}
            label="Self-test mode"
            description="Hide answers so you recall them before revealing — the fastest way to retain them."
          />
        </div>
      </header>

      <nav
        aria-label="On this page"
        className="scrollbar-none sticky top-14 z-30 -mx-4 mb-6 flex gap-1 overflow-x-auto border-b bg-background/90 px-4 py-2 backdrop-blur"
      >
        {sections.map(([sid, label]) => (
          <a key={sid} href={`#${sid}`} className="whitespace-nowrap rounded-md px-2.5 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
            {label}
          </a>
        ))}
      </nav>

      <div className="space-y-10">
        <Section id="recognize" icon={Microscope} title="Recognize">
          <ul className="prose-clinical list-disc space-y-1 pl-5 text-[15px] leading-relaxed marker:text-primary">
            {c.recognize.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <div className="mt-4 rounded-xl border border-danger/30 bg-danger-soft p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-danger-fg">
              <AlertOctagon className="h-4 w-4" aria-hidden /> Red flags
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {c.redFlags.map((f) => (
                <li key={f} className="rounded-md bg-card/70 px-2 py-1 text-sm text-danger-fg">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="stabilize" icon={ClipboardList} title="Stabilize">
          <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>Tick steps as you rehearse them</span>
            <span className="tabular">
              {done.size}/{c.stabilize.length}
            </span>
          </div>
          <ol className="space-y-2">
            {c.stabilize.map((s, i) => {
              const on = done.has(i);
              return (
                <li key={s.action}>
                  <div className={cn('flex gap-3 rounded-lg border bg-card p-3 transition-colors', on && 'border-success/40 bg-success-soft')}>
                    <button
                      type="button"
                      onClick={() => toggle(i)}
                      className="mt-0.5 shrink-0 rounded-full"
                      aria-pressed={on}
                      aria-label={`Mark step ${i + 1} ${on ? 'not done' : 'done'}`}
                    >
                      {on ? <CheckCircle2 className="h-5 w-5 text-success" /> : <Circle className="h-5 w-5 text-muted-foreground" />}
                    </button>
                    <div className="min-w-0 flex-1">
                      <Reveal hidden={selfTest} label={`Step ${i + 1}`}>
                        <p className="font-medium">
                          <span className="mr-1.5 text-muted-foreground tabular">{i + 1}.</span>
                          {s.action}
                        </p>
                        {s.detail && <p className="mt-0.5 text-sm text-muted-foreground">{s.detail}</p>}
                      </Reveal>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </Section>

        <Section id="tests" icon={FlaskConical} title="Tests">
          <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
            <div className="rounded-xl border-2 border-info/40 bg-info-soft p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-info-fg">① First test</p>
              <Reveal hidden={selfTest} label="First test">
                <p className="mt-1 text-lg font-semibold">{c.firstTest.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{c.firstTest.why}</p>
              </Reveal>
            </div>
            <div className="hidden items-center md:flex" aria-hidden>
              <ArrowRight className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="rounded-xl border-2 border-success/40 bg-success-soft p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-success-fg">② Most accurate</p>
              <Reveal hidden={selfTest} label="Most accurate test">
                <p className="mt-1 text-lg font-semibold">{c.mostAccurate.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{c.mostAccurate.why}</p>
              </Reveal>
            </div>
          </div>
          <div className="mt-3 rounded-xl border bg-card p-4">
            <p className="text-sm font-semibold">Also order</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm marker:text-muted-foreground">
              {c.alsoOrder.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="mt-3 space-y-2">
            {c.traps.map((t) => (
              <div key={t.name} className="flex gap-3 rounded-xl border border-warning/40 bg-warning-soft p-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden />
                <div>
                  <p className="text-sm font-semibold text-warning-fg">Trap: {t.name}</p>
                  <p className="text-sm text-warning-fg/90">{t.why}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="numbers" icon={Hash} title="Numbers to know">
          <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {c.numbers.map((n) => (
              <div key={n.label} className="rounded-xl border bg-card p-3">
                <dt className="text-xs text-muted-foreground">{n.label}</dt>
                <dd className="mt-1 font-mono text-sm font-semibold tabular">
                  <Reveal hidden={selfTest} label={n.label}>
                    {n.value}
                  </Reveal>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="pitfalls" icon={ShieldAlert} title="Don’t → Do">
          <ul className="space-y-2">
            {c.pitfalls.map((p) => (
              <li key={p.dont} className="grid overflow-hidden rounded-xl border sm:grid-cols-2">
                <p className="flex gap-2 bg-danger-soft p-3 text-sm text-danger-fg">
                  <span className="font-bold" aria-hidden>
                    ✕
                  </span>
                  <span>
                    <span className="sr-only">Don’t: </span>
                    {p.dont}
                  </span>
                </p>
                <p className="flex gap-2 bg-success-soft p-3 text-sm text-success-fg">
                  <span className="font-bold" aria-hidden>
                    ✓
                  </span>
                  <span>
                    <span className="sr-only">Do: </span>
                    {p.do}
                  </span>
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3 rounded-xl border bg-card p-4">
            <LogOut className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <div>
              <p className="text-sm font-semibold">Disposition</p>
              <p className="text-sm text-muted-foreground">{c.disposition}</p>
            </div>
          </div>
        </Section>

        <Section id="evidence" icon={BookMarked} title="Evidence">
          <ul className="space-y-2">
            {c.pearls.map((p) => (
              <li key={p} className="rounded-xl border bg-card p-3 text-sm leading-relaxed">
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Sources</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {c.sources.map((s) => (
              <li key={s} className="chip bg-muted text-muted-foreground">
                {s}
              </li>
            ))}
          </ul>
        </Section>

        {(calcs.length > 0 || algo) && (
          <Section id="tools" icon={CalcIcon} title="Tools">
            <div className="space-y-2">
              {algo && (
                <Link to={`/algorithms/${algo.id}`} className="flex items-center gap-3 rounded-xl border bg-card p-3 hover:border-primary/40">
                  <Workflow className="h-5 w-5 text-primary" aria-hidden />
                  <span className="flex-1">
                    <span className="block text-sm font-semibold">{algo.title}</span>
                    <span className="block text-xs text-muted-foreground">{algo.summary}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden />
                </Link>
              )}
              {calcs.map((k) => (
                <div key={k.id} className="rounded-xl border bg-card">
                  <button
                    type="button"
                    onClick={() => setOpenCalc(openCalc === k.id ? null : k.id)}
                    className="flex w-full items-center gap-3 p-3 text-left"
                    aria-expanded={openCalc === k.id}
                  >
                    <CalcIcon className="h-5 w-5 text-primary" aria-hidden />
                    <span className="flex-1">
                      <span className="block text-sm font-semibold">{k.name}</span>
                      <span className="block text-xs text-muted-foreground">{k.purpose}</span>
                    </span>
                    <ChevronDown className={cn('h-4 w-4 transition-transform', openCalc === k.id && 'rotate-180')} aria-hidden />
                  </button>
                  {openCalc === k.id && (
                    <div className="border-t p-3">
                      <CalculatorForm calc={k} compact />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Section>
        )}

        <Section id="practice" icon={HeartPulse} title="Practice">
          <div className="grid gap-2 sm:grid-cols-2">
            {caseIds.map((cid) => (
              <Link key={cid} to={`/cases/${cid}`} className={buttonClass('primary', 'lg', 'justify-start')}>
                <HeartPulse className="h-5 w-5" /> Case: {caseById[cid].title}
              </Link>
            ))}
            <Link to={`/flashcards?condition=${c.id}`} className={buttonClass('outline', 'lg', 'justify-start')}>
              <Layers className="h-5 w-5" /> Flashcards for this condition
            </Link>
          </div>
          {qs.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-sm text-muted-foreground">
                Question {Math.min(qi + 1, qs.length)} of {qs.length}
              </p>
              {qi < qs.length ? (
                <QuestionCard
                  key={qs[qi].id}
                  q={qs[qi]}
                  showCondition={false}
                  onAnswered={(ok) => answerQuestion(qs[qi].id, ok)}
                  onNext={() => setQi((i) => i + 1)}
                  nextLabel={qi + 1 < qs.length ? 'Next question' : 'Finish'}
                />
              ) : (
                <div className="card-surface p-4 text-sm">
                  Done. <button type="button" className="font-medium text-primary hover:underline" onClick={() => setQi(0)}>Repeat</button> or{' '}
                  <Link to="/quiz" className="font-medium text-primary hover:underline">
                    take a mixed quiz
                  </Link>
                  .
                </div>
              )}
            </div>
          )}
        </Section>
      </div>

      <nav aria-label="Adjacent conditions" className="mt-12 grid gap-2 border-t pt-6 sm:grid-cols-2">
        {prev ? (
          <Link to={`/condition/${prev.id}`} className="card-surface flex items-center gap-2 p-3 text-sm hover:border-primary/40">
            <ArrowLeft className="h-4 w-4" aria-hidden /> <span className="truncate">{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/condition/${next.id}`} className="card-surface flex items-center justify-end gap-2 p-3 text-sm hover:border-primary/40">
            <span className="truncate">{next.name}</span> <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
      </nav>
    </article>
  );
}
