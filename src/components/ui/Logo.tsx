import type { SVGProps } from 'react';

/**
 * TutorIA mark — a custom logotype that pairs a serif monogram with a
 * diagonal "compass" stroke. Keeps brand identity in-house so the logo
 * scales with the editorial type system.
 */
export function LogoMark({ className = '', ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      {...rest}
    >
      <rect width="32" height="32" rx="8" fill="currentColor" />
      <path
        d="M9 22V10h2.6l3.4 7.2L18.4 10H21v12h-2v-7.6L15.8 22h-1.6L11 14.4V22H9z"
        fill="#FAF7F2"
      />
      <path
        d="M22.5 14.5l1.6-3.4 1.6 3.4 3.4 1.6-3.4 1.6-1.6 3.4-1.6-3.4-3.4-1.6 3.4-1.6z"
        fill="#C2410C"
      />
    </svg>
  );
}
