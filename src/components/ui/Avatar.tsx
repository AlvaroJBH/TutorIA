import type { ReactNode } from 'react';

export interface AvatarProps {
  name: string;
  src?: string | null;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  /** Optional decorative ring (used in featured spots) */
  ring?: boolean;
}

const SIZE: Record<NonNullable<AvatarProps['size']>, string> = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-xl',
};

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const PALETTE = [
  ['bg-iris-100', 'text-iris-700'],
  ['bg-sage-100', 'text-sage-700'],
  ['bg-dusk-100', 'text-dusk-700'],
  ['bg-paper-deep', 'text-ink-soft'],
] as const;

function pickPalette(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) | 0;
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

export function Avatar({
  name,
  src,
  size = 'md',
  className = '',
  ring = false,
}: AvatarProps): ReactNode {
  const [bg, text] = pickPalette(name);
  return (
    <span
      className={[
        'inline-grid shrink-0 place-items-center rounded-full font-semibold font-display',
        'overflow-hidden',
        SIZE[size],
        ring ? 'ring-2 ring-paper ring-offset-2 ring-offset-ink' : '',
        bg,
        text,
        className,
      ].join(' ')}
      aria-hidden
    >
      {src ? (
        <img
          src={src}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <span aria-label={name}>{initials(name)}</span>
      )}
    </span>
  );
}
