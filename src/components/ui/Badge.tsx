import type { ReactNode } from 'react';

type Variant = 'default' | 'brand' | 'high' | 'medium' | 'low' | 'gray';

const STYLES: Record<Variant, string> = {
  default: 'bg-ink-100 text-ink-700',
  brand: 'bg-brand-100 text-brand-800',
  high: 'bg-red-100 text-alert-high',
  medium: 'bg-amber-100 text-alert-medium',
  low: 'bg-green-100 text-alert-low',
  gray: 'bg-ink-100 text-ink-600',
};

export function Badge({
  children,
  variant = 'default',
  className = '',
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span className={`badge ${STYLES[variant]} ${className}`}>{children}</span>
  );
}
