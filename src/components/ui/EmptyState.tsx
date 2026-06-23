import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

export function EmptyState({
  title = 'Sin datos',
  description,
  action,
  icon = <Inbox size={36} className="text-ink-300" />,
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <div className="card-padded flex flex-col items-center text-center py-10">
      <div className="mb-3">{icon}</div>
      <h4 className="text-sm font-semibold text-ink-700">{title}</h4>
      {description && (
        <p className="text-sm text-ink-500 mt-1 max-w-md">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
