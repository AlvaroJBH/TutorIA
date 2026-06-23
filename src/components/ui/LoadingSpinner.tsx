import { Loader2 } from 'lucide-react';

export interface LoadingSpinnerProps {
  size?: number;
  className?: string;
  label?: string;
  tone?: 'default' | 'inverse';
}

export function LoadingSpinner({
  size = 18,
  className = '',
  label,
  tone = 'default',
}: LoadingSpinnerProps) {
  return (
    <span
      role="status"
      className={[
        'inline-flex items-center gap-2',
        tone === 'inverse' ? 'text-paper' : 'text-ink-muted',
        className,
      ].join(' ')}
    >
      <Loader2
        size={size}
        className="animate-spin"
        strokeWidth={1.75}
        aria-hidden
      />
      {label && <span className="text-sm font-medium">{label}</span>}
      {label && <span className="sr-only">Cargando</span>}
    </span>
  );
}
