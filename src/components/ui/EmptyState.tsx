import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

export interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
  /** Decorative tone for the icon background */
  tone?: 'paper' | 'iris' | 'sage' | 'dusk';
}

const TONE: Record<NonNullable<EmptyStateProps['tone']>, string> = {
  paper: 'bg-paper-deep text-ink-muted',
  iris: 'bg-iris-50 text-iris-700',
  sage: 'bg-sage-50 text-sage-700',
  dusk: 'bg-dusk-50 text-dusk-700',
};

export function EmptyState({
  title = 'Sin datos',
  description,
  action,
  icon,
  tone = 'paper',
}: EmptyStateProps) {
  return (
    <div className="paper-card flex flex-col items-center px-6 py-12 text-center">
      <div
        className={[
          'mb-4 grid h-14 w-14 place-items-center rounded-full',
          TONE[tone],
        ].join(' ')}
        aria-hidden
      >
        {icon ?? <Inbox size={22} strokeWidth={1.5} />}
      </div>
      <h4 className="font-display text-base font-semibold text-ink">{title}</h4>
      {description && (
        <p className="mt-1.5 max-w-md text-sm text-ink-muted">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
