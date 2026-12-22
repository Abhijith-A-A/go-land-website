export function BrushDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 py-2 ${className}`} aria-hidden="true">
      <svg className="h-3 w-24 text-[#C86D2D]/40" viewBox="0 0 120 12" fill="none">
        <path
          d="M2 8C24 3 52 10 82 5C98 2.5 110 6 118 4.5"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      {/* Small olive-leaf sprig ornament */}
      <svg className="h-5 w-7 text-[#2E4D36]" viewBox="0 0 36 24" fill="none">
        <path d="M4 18C14 14 23 11 32 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <ellipse cx="13" cy="11" rx="4.5" ry="2.2" transform="rotate(-32 13 11)" fill="currentColor" opacity="0.85" />
        <ellipse cx="22" cy="13.5" rx="4.2" ry="2" transform="rotate(28 22 13.5)" fill="currentColor" opacity="0.72" />
        <ellipse cx="23" cy="7.5" rx="3.8" ry="1.8" transform="rotate(-38 23 7.5)" fill="currentColor" opacity="0.65" />
      </svg>
      <svg className="h-3 w-24 text-[#C86D2D]/40" viewBox="0 0 120 12" fill="none">
        <path
          d="M2 4.5C18 6 42 2.5 68 7C92 10.5 108 4.5 118 8"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
