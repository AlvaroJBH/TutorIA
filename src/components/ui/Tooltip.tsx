import { useId, useState, type ReactNode } from 'react';

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: 'top' | 'bottom';
  delay?: number;
}

export function Tooltip({ content, children, side = 'top', delay = 200 }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  let timer: ReturnType<typeof setTimeout> | null = null;

  const onEnter = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => setOpen(true), delay);
  };
  const onLeave = () => {
    if (timer) clearTimeout(timer);
    setOpen(false);
  };

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
    >
      <span aria-describedby={open ? id : undefined}>{children}</span>
      {open && (
        <span
          role="tooltip"
          id={id}
          className={[
            'pointer-events-none absolute left-1/2 z-50 -translate-x-1/2',
            side === 'top' ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
            'whitespace-nowrap rounded-md bg-ink px-2 py-1 text-2xs font-medium text-paper',
            'shadow-lifted',
            'animate-fade-in',
          ].join(' ')}
        >
          {content}
        </span>
      )}
    </span>
  );
}
