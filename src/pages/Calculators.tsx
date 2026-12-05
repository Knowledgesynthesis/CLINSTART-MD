import { Link, useParams } from 'react-router-dom';
import { Calculator as CalcIcon } from 'lucide-react';
import { calculatorById, calculators } from '@/data/calculators';
import { conditionById } from '@/data/conditions';
import { PageHeader } from '@/components/PageHeader';
import { CalculatorForm } from '@/components/CalculatorForm';
import NotFound from './NotFound';

export function CalculatorList() {
  return (
    <div className="container">
      <PageHeader eyebrow="Tools" title="Calculators">
        Validated scores with the interpretation and the limits that matter at the bedside.
      </PageHeader>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {calculators.map((c) => (
          <li key={c.id}>
            <Link to={`/calculators/${c.id}`} className="card-surface group flex h-full flex-col gap-2 p-4 transition-colors hover:border-primary/40">
              <span className="flex items-center gap-2 text-xs font-semibold text-primary">
                <CalcIcon className="h-4 w-4" aria-hidden /> {c.short}
              </span>
              <span className="font-semibold group-hover:text-primary">{c.name}</span>
              <span className="text-sm text-muted-foreground">{c.purpose}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CalculatorDetail() {
  const { id = '' } = useParams();
  const c = calculatorById[id];
  if (!c) return <NotFound />;
  return (
    <div className="container max-w-5xl">
      <PageHeader eyebrow="Calculator" title={c.name}>
        {c.purpose}
      </PageHeader>
      <CalculatorForm key={c.id} calc={c} />
      <div className="mt-8 border-t pt-4 text-sm">
        <span className="text-muted-foreground">Used in: </span>
        {c.conditions.map((cid, i) => (
          <span key={cid}>
            {i > 0 && ', '}
            <Link to={`/condition/${cid}`} className="font-medium text-primary hover:underline">
              {conditionById[cid]?.name}
            </Link>
          </span>
        ))}
      </div>
    </div>
  );
}
