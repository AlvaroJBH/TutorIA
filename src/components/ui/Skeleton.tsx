import type { ReactNode } from 'react';

export interface SkeletonProps {
  className?: string;
  rounded?: 'sm' | 'md' | 'lg' | 'full';
}

export function Skeleton({ className = '', rounded = 'md' }: SkeletonProps): ReactNode {
  const r =
    rounded === 'full'
      ? 'rounded-full'
      : rounded === 'lg'
        ? 'rounded-card'
        : rounded === 'sm'
          ? 'rounded'
          : 'rounded-lg';
  return (
    <div
      className={['relative overflow-hidden bg-paper-deep', r, className].join(' ')}
      aria-hidden
    >
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-paper-warm/70 to-transparent" />
    </div>
  );
}

export function SkeletonText({
  lines = 3,
  className = '',
}: {
  lines?: number;
  className?: string;
}): ReactNode {
  const widths = ['w-11/12', 'w-10/12', 'w-8/12', 'w-9/12'];
  return (
    <div className={`space-y-2 ${className}`} aria-hidden>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={`h-3 ${widths[i % widths.length]}`}
        />
      ))}
    </div>
  );
}
