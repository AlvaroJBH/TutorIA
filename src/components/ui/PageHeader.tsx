import type { ReactNode } from 'react';

export interface PageHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  icon?: ReactNode;
  align?: 'left' | 'split';
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  icon,
  align = 'split',
}: PageHeaderProps) {
  return (
    <header
      className={[
        'flex flex-col gap-4',
        align === 'split' ? 'md:flex-row md:items-end md:justify-between' : '',
      ].join(' ')}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <div className="mb-2 flex items-center gap-2">
            {icon}
            <p className="eyebrow">{eyebrow}</p>
          </div>
        )}
        <h1 className="display-2 text-balance">{title}</h1>
        {description && (
          <p className="mt-2 text-sm text-ink-muted text-balance">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}
