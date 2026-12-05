import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight, CircleMinus, FileText, RotateCcw, Star, X } from 'lucide-react';
import type { CaseOption, StageKind, Verdict, Vitals } from '@/types';
import { caseById, cases } from '@/data/cases';
import { conditionById } from '@/data/conditions';
import { caseScore, grade, stageScore, vitalsAfterStage } from '@/lib/caseScore';
import { buttonClass } from '@/lib/styles';
import { cn, shuffle } from '@/lib/utils';
import { useProgress } from '@/stores/progress';
import { VitalsMonitor } from '@/components/VitalsMonitor';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/Progress';
import NotFound from './NotFound';

const kindLabel: Record<StageKind, string> = {
  stabilize: 'Stabilize',
  'first-test': 'First test',
  interpret: 'Interpret',
  'most-accurate': 'Most accurate / definitive',
  'next-step': 'Next step',
};

const verdictStyle: Record<Verdict, { cls: string; label: string; Icon: typeof Check }> = {
  best: { cls: 'border-success/50 bg-success-soft text-success-fg', label: 'Best', Icon: Check },
  good: { cls: 'border-info/50 bg-info-soft text-info-fg', label: 'Reasonable', Icon: Check },
  neutral: { cls: 'border-border bg-muted text-muted-foreground', label: 'Low value', Icon: CircleMinus },
  harmful: { cls: 'border-danger/50 bg-danger-soft text-danger-fg', label: 'Harmful', Icon: X },
};

type Phase = 'intro' | 'stage' | 'debrief';

export default function CaseSim() {
  const { id = '' } = useParams();
  const k = caseById[id];
  const finishCase = useProgress((s) => s.finishCase);

  const [phase, setPhase] = useState<Phase>('intro');
  const [si, setSi] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [vitals, setVitals] = useState<Vitals | null>(k?.vitals ?? null);
  const [alarm, setAlarm] = useState<string | null>(null);
  const [scores, setScores] = useState<number[]>([]);

  useEffect(() => {
    setPhase('intro');
    setSi(0);
    setSelected([]);
    setSubmitted(false);
    setVitals(k?.vitals ?? null);
    setAlarm(null);
    setScores([]);
  }, [k]);

  const orders = useMemo(() => (k ? k.stages.map((s) => shuffle(s.options)) : []), [k]);

  if (!k || !vitals) return <NotFound />;

  const condition = conditionById[k.conditionId];
  const stage = k.stages[si];
  const options: CaseOption[] = orders[si] ?? [];
  const total = caseScore(scores);

  const submit = (ids: string[]) => {
    const chosen = stage.options.filter((o) => ids.includes(o.id));
    const res = vitalsAfterStage(vitals, stage, chosen);
    setVitals(res.vitals);
    setAlarm(res.alarm);
    setScores((s) => [...s, stageScore(stage, ids)]);
    setSubmitted(true);
  };

  const next = () => {
    setAlarm(null);
    if (si + 1 < k.stages.length) {
      setSi(si + 1);
      setSelected([]);
      setSubmitted(false);
    } else {
      finishCase(k.id, caseScore(scores));
      setPhase('debrief');
    }
  };

  const restart = () => {
    setPhase('intro');
    setSi(0);
    setSelected([]);
    setSubmitted(false);
    setVitals(k.vitals);
    setAlarm(null);
    setScores([]);
  };

  const nextCase = cases[(cases.findIndex((c) => c.id === k.id) + 1) % cases.length];
  const g = grade(total);

  return (
    <div className="container max-w-3xl py-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to="/cases" className="hover:text-foreground">
          Cases
        </Link>
        <span className="mx-1.5">/</span>
        <span>{condition.name}</span>
      </nav>
      <h1 className="mt-2 text-2xl font-bold tracking-tight">{k.title}</h1>
      <p className="text-sm text-muted-foreground">{k.setting}</p>

      <div className="sticky top-14 z-20 -mx-4 mt-4 bg-background/90 px-4 py-2 backdrop-blur">
        <VitalsMonitor vitals={vitals} alarm={alarm} />
        {phase === 'stage' && (
          <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="tabular">
              Decision {si + 1}/{k.stages.length}
            </span>
            <ProgressBar value={(si + (submitted ? 1 : 0)) / k.stages.length} className="h-1.5 flex-1" label="Case progress" />
          </div>
        )}
      </div>

      {phase === 'intro' && (
        <section className="mt-4 animate-fade-in space-y-4">
          <div className="card-surface p-4 sm:p-5">
            <p className="section-title">
              <FileText className="h-4 w-4 text-primary" aria-hidden /> Presentation
            </p>
            <p className="leading-relaxed">{k.presentation}</p>
            {k.extras && (
              <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {k.extras.map((e) => (
                  <div key={e.label} className="rounded-lg bg-muted p-2.5">
                    <dt className="text-xs text-muted-foreground">{e.label}</dt>
                    <dd className="font-mono text-sm font-semibold">{e.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <Button size="lg" onClick={() => setPhase('stage')} className="w-full sm:w-auto">
            Take over <ArrowRight className="h-5 w-5" />
          </Button>
        </section>
      )}

      {phase === 'stage' && (
        <section className="mt-4 animate-fade-in" key={stage.id} aria-labelledby="stage-prompt">
          <div className="card-surface p-4 sm:p-5">
            <Badge tone="primary">{kindLabel[stage.kind]}</Badge>
            <h2 id="stage-prompt" className="mt-2 text-lg font-semibold leading-snug">
              {stage.prompt}
            </h2>
            {stage.multi && !submitted && <p className="mt-1 text-sm text-muted-foreground">Select all that apply, then confirm.</p>}

            <ul className="mt-4 space-y-2">
              {options.map((o) => {
                const on = selected.includes(o.id);
                const v = verdictStyle[o.verdict];
                if (submitted) {
                  return (
                    <li key={o.id} className={cn('rounded-lg border p-3', v.cls, !on && 'opacity-80')}>
                      <div className="flex items-start gap-2">
                        <v.Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                        <div className="flex-1">
                          <p className="text-sm font-medium">
                            {o.text}
                            {on && <span className="ml-2 rounded bg-card/70 px-1.5 py-0.5 text-[10px] font-semibold uppercase">Your choice</span>}
                          </p>
                          <p className="mt-0.5 text-sm opacity-90">
                            <span className="font-semibold">{v.label}.</span> {o.why}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                }
                return (
                  <li key={o.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (stage.multi) setSelected((s) => (on ? s.filter((x) => x !== o.id) : [...s, o.id]));
                        else {
                          setSelected([o.id]);
                          submit([o.id]);
                        }
                      }}
                      aria-pressed={stage.multi ? on : undefined}
                      className={cn(
                        'flex w-full items-start gap-3 rounded-lg border p-3 text-left text-sm transition-colors',
                        on ? 'border-primary bg-accent' : 'bg-card hover:border-primary/40 hover:bg-muted',
                      )}
                    >
                      <span
                        className={cn(
                          'mt-0.5 grid h-5 w-5 shrink-0 place-items-center border',
                          stage.multi ? 'rounded' : 'rounded-full',
                          on && 'border-primary bg-primary text-primary-foreground',
                        )}
                        aria-hidden
                      >
                        {on && <Check className="h-3.5 w-3.5" />}
                      </span>
                      {o.text}
                    </button>
                  </li>
                );
              })}
            </ul>

            {stage.multi && !submitted && (
              <Button className="mt-4" onClick={() => submit(selected)} disabled={!selected.length}>
                Confirm orders
              </Button>
            )}

            {submitted && (
              <div className="mt-4 space-y-3 animate-fade-in">
                <p className="text-sm">
                  Decision score: <span className="font-semibold tabular">{Math.round(scores[scores.length - 1] * 100)}%</span>
                </p>
                {stage.reveal && (
                  <div className="rounded-lg border border-info/40 bg-info-soft p-3 text-sm text-info-fg">
                    <span className="font-semibold">Result: </span>
                    {stage.reveal}
                  </div>
                )}
                <Button onClick={next} autoFocus>
                  {si + 1 < k.stages.length ? 'Next decision' : 'See debrief'} <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </section>
      )}

      {phase === 'debrief' && (
        <section className="mt-4 animate-fade-in space-y-4" aria-labelledby="debrief">
          <div className="card-surface p-5 text-center">
            <h2 id="debrief" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Debrief
            </h2>
            <p className="mt-2 text-5xl font-extrabold tabular">{total}%</p>
            <div className="mt-2 flex justify-center gap-1" aria-label={`${g.stars} of 3 stars`}>
              {[0, 1, 2].map((i) => (
                <Star key={i} className={cn('h-6 w-6', i < g.stars ? 'fill-warning text-warning' : 'text-muted-foreground/30')} aria-hidden />
              ))}
            </div>
            <p className="mt-1 font-semibold">{g.label}</p>
          </div>
          <div className="card-surface p-4">
            <p className="section-title">Decisions</p>
            <ul className="space-y-2">
              {k.stages.map((s, i) => (
                <li key={s.id} className="flex items-center gap-3 text-sm">
                  <span className="w-40 shrink-0 truncate text-muted-foreground">{kindLabel[s.kind]}</span>
                  <ProgressBar
                    value={scores[i] ?? 0}
                    className="flex-1"
                    label={`${kindLabel[s.kind]} score`}
                    tone={(scores[i] ?? 0) >= 0.85 ? 'bg-success' : (scores[i] ?? 0) >= 0.5 ? 'bg-warning' : 'bg-danger'}
                  />
                  <span className="w-10 text-right tabular">{Math.round((scores[i] ?? 0) * 100)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-surface p-4">
            <p className="section-title">Take-home points</p>
            <ul className="list-disc space-y-1.5 pl-5 text-sm marker:text-primary">
              {k.debrief.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={restart}>
              <RotateCcw className="h-4 w-4" /> Retry
            </Button>
            <Link to={`/condition/${condition.id}`} className={buttonClass('outline')}>
              Review {condition.name}
            </Link>
            <Link to={`/cases/${nextCase.id}`} className={buttonClass('primary')}>
              Next case <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
