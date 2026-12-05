import { cn } from '@/lib/utils';

export type Tone = 'danger' | 'warning' | 'success' | 'info' | 'muted' | 'primary';

export const toneClass: Record<Tone, string> = {
  danger: 'border-danger/30 bg-danger-soft text-danger-fg',
  warning: 'border-warning/30 bg-warning-soft text-warning-fg',
  success: 'border-success/30 bg-success-soft text-success-fg',
  info: 'border-info/30 bg-info-soft text-info-fg',
  muted: 'border-border bg-muted text-muted-foreground',
  primary: 'border-primary/30 bg-accent text-accent-foreground',
};

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
  outline: 'border bg-card hover:bg-muted',
  ghost: 'hover:bg-muted',
  danger: 'bg-danger text-white hover:bg-danger/90',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
  icon: 'h-10 w-10',
};

export const buttonClass = (variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) =>
  cn(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-colors active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  );

export const acuityTone = { critical: 'danger', emergent: 'warning', urgent: 'info' } as const;
