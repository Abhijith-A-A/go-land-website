import type { ReactNode } from 'react';

interface BrandProps {
  className?: string;
}

/**
 * Enforces GO.Land exact spelling in Latin LTR even inside Hebrew RTL text.
 */
export function Brand({ className = '' }: BrandProps) {
  return (
    <span dir="ltr" className={`brand-lock ${className}`}>
      GO<span className="text-ember">.</span>Land
    </span>
  );
}

/**
 * Helper to keep inline GO.Land tokens styled identically on dark backgrounds.
 */
export function BrandOnDark({ className = '' }: BrandProps) {
  return (
    <span dir="ltr" className={`brand-lock ${className}`}>
      GO<span className="text-gold">.</span>Land
    </span>
  );
}

interface LogoProps {
  compact?: boolean;
  light?: boolean;
}

export function Logo({ compact = false, light = false }: LogoProps) {
  const iconSize = compact ? 36 : 40;
  return (
    <span className="inline-flex items-center gap-2 select-none" dir="ltr">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="var(--surface-pine)"
          stroke="var(--brand-gold)"
          strokeWidth="2"
        />
        <path
          d="M6 31C12 24 18 22 25 26C31 29 36 25 42 23V34C42 39 34 44 24 44C14 44 6 39 6 34V31Z"
          fill="var(--surface-inverse)"
          opacity="0.76"
        />
        <circle cx="31" cy="16" r="5" fill="var(--brand-gold)" />
        <path
          d="M19 15C19 13.3 20.1 12 21.5 12C22.9 12 24 13.3 24 15C24 16.4 23.2 17.5 23.2 18.8C23.2 20.6 25.4 22.8 25.4 26.8C25.4 29.8 23.8 32 21.5 32C19.2 32 17.6 29.8 17.6 26.8C17.6 22.8 19.8 20.6 19.8 18.8C19.8 17.5 19 16.4 19 15Z"
          fill="var(--surface-canvas)"
        />
        <rect x="19.8" y="18" width="3.4" height="1.5" rx="0.75" fill="var(--brand-ember)" />
      </svg>
      <span
        className={`brand-lock leading-none ${compact ? 'text-lg sm:text-xl' : 'text-2xl'} ${
          light ? 'text-ink-inverse' : 'text-ink'
        }`}
      >
        GO<span className={light ? 'text-gold' : 'text-ember'}>.</span>Land
      </span>
    </span>
  );
}

/**
 * Splits a string around `GO.Land` so every mention stays LTR-locked inside Hebrew RTL text.
 */
export function renderWithBrand(text: string, onDark = false): ReactNode {
  if (!text.includes('GO.Land')) return text;
  const parts = text.split('GO.Land');
  return parts.map((part, idx) => (
    <span key={idx}>
      {part}
      {idx < parts.length - 1 ? (
        onDark ? (
          <BrandOnDark />
        ) : (
          <Brand />
        )
      ) : null}
    </span>
  ));
}
