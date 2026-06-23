import type { HTMLAttributes, ReactNode } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Add padding (default false; size variants below give you standard padding) */
  padded?: boolean;
  /** Visual tone */
  tone?: 'default' | 'sunk' | 'warm';
  /** Optional accent stripe (left side) color */
  accent?: 'iris' | 'sage' | 'dusk' | 'ink' | 'risk' | null;
  /** Animate in on mount (staggered reveal) */
  reveal?: boolean;
  /** Stagger index in ms (used with reveal) */
  delay?: number;
}

const TONE_STYLES: Record<NonNullable<CardProps['tone']>, string> = {
  default: 'paper-card',
  sunk: 'paper-card-sunk',
  warm: 'surface-warm',
};

const ACCENT_STYLES: Record<NonNullable<NonNullable<CardProps['accent']>>, string> = {
  iris: 'before:bg-iris-500',
  sage: 'before:bg-sage-500',
  dusk: 'before:bg-dusk-500',
  ink: 'before:bg-ink',
  risk: 'before:bg-risk-high',
};

export function Card({
  padded = false,
  tone = 'default',
  accent = null,
  reveal = false,
  delay = 0,
  className = '',
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={[
        TONE_STYLES[tone],
        padded ? 'p-5 sm:p-6' : '',
        accent
          ? `relative overflow-hidden before:absolute before:left-0 before:top-0 before:h-full before:w-[3px] ${ACCENT_STYLES[accent]}`
          : '',
        'transition-shadow duration-300',
        reveal ? 'animate-fade-up' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={reveal && delay ? { animationDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {accent ? <div className="relative">{children}</div> : children}
    </div>
  );
}

export function CardHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div className="min-w-0">
        {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
        <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
          {title}
        </h3>
        {subtitle && <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
