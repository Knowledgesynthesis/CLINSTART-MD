import { AlertTriangle, Siren, Clock } from 'lucide-react';
import type { Acuity } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { acuityTone } from '@/lib/styles';
import { acuityMeta } from '@/data/conditions';

const icon = { critical: Siren, emergent: AlertTriangle, urgent: Clock };

export function AcuityBadge({ acuity }: { acuity: Acuity }) {
  const Icon = icon[acuity];
  return (
    <Badge tone={acuityTone[acuity]}>
      <Icon className="h-3 w-3" aria-hidden />
      {acuityMeta[acuity].label}
    </Badge>
  );
}
