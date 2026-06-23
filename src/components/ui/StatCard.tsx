import type { LucideIcon } from 'lucide-react';

export interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon: LucideIcon;
  trend?: { value: number; positive?: boolean };
  emphasis?: 'default' | 'iris' | 'sage' | 'dusk' | 'risk';
  /** Render as the wide/focal card in a bento grid */
  featured?: boolean;
}

const EMPHASIS: Record<
  NonNullable<StatCardProps['emphasis']>,
  { iconBg: string; iconColor: string; accent: string }
> = {
  default: { iconBg: 'bg-paper-deep', iconColor: 'text-ink', accent: 'bg-ink' },
  iris: {
    iconBg: 'bg-iris-50',
    iconColor: 'text-iris-700',
    accent: 'bg-iris-500',
  },
  sage: { iconBg: 'bg-sage-50', iconColor: 'text-sage-700', accent: 'bg-sage-500' },
  dusk: { iconBg: 'bg-dusk-50', iconColor: 'text-dusk-700', accent: 'bg-dusk-500' },
  risk: { iconBg: 'bg-red-50', iconColor: 'text-risk-high', accent: 'bg-risk-high' },
};

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  trend,
  emphasis = 'default',
  featured = false,
}: StatCardProps) {
  const palette = EMPHASIS[emphasis];
  return (
    <div
      className={[
        'paper-card relative flex h-full flex-col overflow-hidden p-5 sm:p-6',
        'transition-shadow duration-300 hover:shadow-lifted',
        featured ? 'sm:p-7' : '',
      ].join(' ')}
    >
      <div className={`absolute left-0 top-0 h-full w-[3px] ${palette.accent}`} aria-hidden />
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow">{label}</p>
          <p
            className={[
              'mt-3 font-display font-medium tracking-tight text-ink',
              featured ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl',
            ].join(' ')}
          >
            {value}
          </p>
        </div>
        <div
          className={[
            'grid h-11 w-11 shrink-0 place-items-center rounded-lg',
            palette.iconBg,
            palette.iconColor,
          ].join(' ')}
          aria-hidden
        >
          <Icon size={20} strokeWidth={1.75} />
        </div>
      </div>
      {(hint || trend) && (
        <div className="mt-auto flex items-center gap-2 pt-5 text-xs text-ink-muted">
          {trend && (
            <span
              className={[
                'inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold',
                trend.positive
                  ? 'bg-sage-50 text-sage-700'
                  : 'bg-iris-50 text-iris-700',
              ].join(' ')}
            >
              {trend.positive ? '↑' : '↓'} {Math.abs(trend.value)}%
            </span>
          )}
          {hint && <span>{hint}</span>}
        </div>
      )}
    </div>
  );
}
