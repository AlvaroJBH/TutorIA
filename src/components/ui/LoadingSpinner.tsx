import { Loader2 } from 'lucide-react';

export function LoadingSpinner({
  size = 20,
  className = '',
  label,
}: {
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-2 text-ink-500 ${className}`}>
      <Loader2 size={size} className="animate-spin" />
      {label && <span className="text-sm">{label}</span>}
    </div>
  );
}
