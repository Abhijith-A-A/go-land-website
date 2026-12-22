// Dummy SVG logo emblem for GO.Land — replace with official logo asset when ready.
interface LogoProps {
  compact?: boolean;
  light?: boolean;
}

export function Logo({ compact = false, light = false }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none" dir="ltr">
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="24" cy="24" r="22" fill="#2E4D36" stroke="#D9A441" strokeWidth="2.5" />
        {/* Golan hill silhouette */}
        <path
          d="M6 31C12 24 18 22 25 26C31 29.5 36 25 42 23V34C42 39 34 44 24 44C14 44 6 39 6 34V31Z"
          fill="#1F1B17"
          opacity="0.72"
        />
        {/* Golden sun */}
        <circle cx="31" cy="16" r="5" fill="#D9A441" />
        {/* Bowling pin silhouette */}
        <path
          d="M19 15C19 13.3 20.1 12 21.5 12C22.9 12 24 13.3 24 15C24 16.4 23.2 17.5 23.2 18.8C23.2 20.6 25.4 22.8 25.4 26.8C25.4 29.8 23.8 32 21.5 32C19.2 32 17.6 29.8 17.6 26.8C17.6 22.8 19.8 20.6 19.8 18.8C19.8 17.5 19 16.4 19 15Z"
          fill="#F7F1E5"
        />
        <rect x="19.8" y="17.8" width="3.4" height="1.4" rx="0.7" fill="#C86D2D" />
      </svg>
      <span
        className={`brand-lock leading-none ${compact ? 'text-xl' : 'text-2xl'} ${
          light ? 'text-[#F7F1E5]' : 'text-[#1F1B17]'
        }`}
      >
        GO<span className="text-[#C86D2D]">.</span>Land
      </span>
    </span>
  );
}
