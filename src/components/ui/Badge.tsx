import type { ReactNode } from 'react';

export type BadgeVariant =
  | 'default'
  | 'brand'
  | 'high'
  | 'risk'
  | 'medium'
  | 'low'
  | 'gray'
  | 'dusk'
  | 'sage'
  | 'outline';

const STYLES: Record<BadgeVariant, string> = {
  default: 'bg-ink text-paper',
  brand: 'bg-iris-500 text-white',
  high: 'bg-risk-high/10 text-risk-high',
  risk: 'bg-risk-high text-paper',
  medium: 'bg-iris-50 text-iris-700',
  low: 'bg-sage-50 text-sage-700',
  gray: 'bg-paper-deep text-ink-soft',
  dusk: 'bg-dusk-50 text-dusk-700',
  sage: 'bg-sage-500 text-paper',
  outline: 'border border-ink-line bg-transparent text-ink-soft',
};

export function Badge({
  children,
  variant = 'default',
  className = '',
  dot = false,
}: {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-2xs font-semibold uppercase tracking-eyebrow',
        STYLES[variant],
        className,
      ].join(' ')}
    >
      {dot && (
        <span
          aria-hidden
          className={[
            'inline-block h-1.5 w-1.5 rounded-full',
            variant === 'high'
              ? 'bg-risk-high'
              : variant === 'medium'
                ? 'bg-iris-500'
                : variant === 'low'
                  ? 'bg-sage-500'
                  : variant === 'dusk'
                    ? 'bg-dusk-500'
                    : 'bg-current',
          ].join(' ')}
        />
      )}
      {children}
    </span>
  );
}
