import type { ReactNode } from 'react';

export type BandTone = 'canvas' | 'limestone' | 'container' | 'dark' | 'pine';

const toneClasses: Record<BandTone, string> = {
  canvas: 'bg-canvas text-ink',
  limestone: 'surface-limestone text-ink',
  container: 'bg-container text-ink',
  dark: 'surface-dark',
  pine: 'surface-pine-band',
};

interface SectionBandProps {
  tone?: BandTone;
  id?: string;
  className?: string;
  children: ReactNode;
  maxWidth?: 'max-w-3xl' | 'max-w-5xl' | 'max-w-6xl' | 'max-w-7xl';
}

/**
 * Full-bleed M3 tonal section container with centered responsive inner measure.
 */
export function SectionBand({
  tone = 'canvas',
  id,
  className = '',
  children,
  maxWidth = 'max-w-7xl',
}: SectionBandProps) {
  return (
    <section id={id} className={`${toneClasses[tone]} py-16 sm:py-20 px-4 sm:px-8 ${className}`}>
      <div className={`mx-auto w-full ${maxWidth}`}>{children}</div>
    </section>
  );
}

interface SubpageShellProps {
  children: ReactNode;
  maxWidth?: 'max-w-3xl' | 'max-w-5xl' | 'max-w-6xl';
}

export function SubpageShell({ children, maxWidth = 'max-w-6xl' }: SubpageShellProps) {
  return (
    <div className="bg-canvas py-10 sm:py-16 px-4 sm:px-8">
      <div className={`mx-auto w-full ${maxWidth} space-y-10`}>{children}</div>
    </div>
  );
}

export function Hairline({ inverse = false, className = '' }: { inverse?: boolean; className?: string }) {
  return (
    <hr
      className={`border-0 border-t ${
        inverse ? 'border-hairline-inverse' : 'border-hairline'
      } ${className}`}
    />
  );
}
