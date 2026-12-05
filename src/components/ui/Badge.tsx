import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { toneClass, type Tone } from '@/lib/styles';

export function Badge({ tone = 'muted', className, ...props }: HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return <span className={cn('chip', toneClass[tone], className)} {...props} />;
}
