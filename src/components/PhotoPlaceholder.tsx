import { Camera } from 'lucide-react';

interface PhotoPlaceholderProps {
  label: string;
  sublabel?: string;
  aspect?: 'video' | 'square' | 'wide';
  accent?: 'warm' | 'vr' | 'laser' | 'olive';
  rounded?: 'arch' | 'circle' | 'card';
  className?: string;
}

export function PhotoPlaceholder({
  label,
  sublabel = 'Photo placeholder — swap with real venue image',
  aspect = 'video',
  accent = 'warm',
  rounded = 'card',
  className = '',
}: PhotoPlaceholderProps) {
  const aspectClass =
    aspect === 'square' ? 'aspect-square' : aspect === 'wide' ? 'aspect-[16/9]' : 'aspect-[4/3]';

  const shapeClass =
    rounded === 'circle'
      ? 'rounded-full'
      : rounded === 'arch'
        ? 'rounded-t-[999px] rounded-b-[28px]'
        : 'rounded-[24px]';

  const bgClass =
    accent === 'vr'
      ? 'bg-gradient-to-br from-[#1F1B17] via-[#222B35] to-[#1A3347] ring-2 ring-[#38BDF8]/70'
      : accent === 'laser'
        ? 'bg-gradient-to-br from-[#1F1B17] via-[#2B1E35] to-[#3B1F4F] ring-2 ring-[#A855F7]/70'
        : accent === 'olive'
          ? 'bg-gradient-to-br from-[#2E4D36] via-[#3A5A3E] to-[#1F2F23]'
          : 'bg-gradient-to-br from-[#5A3D28] via-[#7A5132] to-[#3B2618]';

  return (
    <div
      className={`relative overflow-hidden ${aspectClass} ${shapeClass} ${bgClass} flex flex-col items-center justify-center p-5 text-center text-[#F7F1E5] shadow-md ${className}`}
      role="img"
      aria-label={label}
    >
      {/* Subtle warm vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, transparent 35%, rgba(18, 13, 9, 0.55) 100%)',
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-2 max-w-[260px]">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F1E5]/15 backdrop-blur-xs">
          <Camera className="h-5 w-5 text-[#D9A441]" />
        </span>
        <span className="font-display text-sm sm:text-base font-bold tracking-tight leading-snug">
          {label}
        </span>
        <span className="text-[11px] uppercase tracking-wider text-[#F7F1E5]/75">
          {sublabel}
        </span>
      </div>
    </div>
  );
}
