import { useRef } from 'react';
import { motion } from 'framer-motion';
import { SPRING_UI } from './Motion';

export interface TabOption<T extends string> {
  value: T;
  label: string;
}

interface TabsProps<T extends string> {
  label: string;
  layoutId: string;
  value: T;
  options: TabOption<T>[];
  onChange: (value: T) => void;
  variant?: 'segmented' | 'underline';
  accent?: 'pine' | 'laser' | 'gold';
  dark?: boolean;
}

/**
 * Accessible tablist with RTL/LTR arrow-key navigation, Home/End support,
 * roving tabindex, and shared-element spring indicator.
 */
export function Tabs<T extends string>({
  label,
  layoutId,
  value,
  options,
  onChange,
  variant = 'segmented',
  accent = 'pine',
  dark = false,
}: TabsProps<T>) {
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const isRtl = document.documentElement.dir === 'rtl';
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + (isRtl ? -1 : 1) + options.length) % options.length;
    if (e.key === 'ArrowLeft') nextIdx = (idx + (isRtl ? 1 : -1) + options.length) % options.length;
    if (e.key === 'Home') nextIdx = 0;
    if (e.key === 'End') nextIdx = options.length - 1;
    if (nextIdx >= 0) {
      e.preventDefault();
      const next = options[nextIdx];
      onChange(next.value);
      btnRefs.current[nextIdx]?.focus();
      btnRefs.current[nextIdx]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };

  if (variant === 'underline') {
    const activeText =
      accent === 'laser' ? 'text-laser' : dark ? 'text-gold' : 'text-pine';
    const barBg =
      accent === 'laser' ? 'bg-laser' : dark ? 'bg-gold' : 'bg-pine';

    return (
      <div
        role="tablist"
        aria-label={label}
        className={`flex gap-6 overflow-x-auto no-scrollbar border-b ${
          dark ? 'border-hairline-inverse' : 'border-hairline'
        }`}
      >
        {options.map((opt, idx) => {
          const selected = opt.value === value;
          return (
            <button
              key={opt.value}
              ref={(el) => {
                btnRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              onClick={() => {
                onChange(opt.value);
                btnRefs.current[idx]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
              }}
              className={`relative min-h-11 pb-3 text-sm font-bold whitespace-nowrap shrink-0 transition-colors ${
                selected
                  ? activeText
                  : dark
                    ? 'text-ink-inverse-muted hover:text-ink-inverse'
                    : 'text-muted hover:text-ink'
              }`}
            >
              {opt.label}
              {selected && (
                <motion.span
                  layoutId={layoutId}
                  transition={SPRING_UI}
                  className={`absolute inset-x-0 bottom-0 h-1 rounded-full ${barBg}`}
                />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      className={`inline-flex self-start w-fit max-w-full overflow-x-auto no-scrollbar items-center gap-1 rounded-full p-1 ${
        dark
          ? 'bg-inverse-elev border border-hairline-inverse'
          : 'bg-container border border-hairline'
      }`}
    >
      {options.map((opt, idx) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            onClick={() => {
              onChange(opt.value);
              btnRefs.current[idx]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
            }}
            className={`relative z-10 min-h-11 rounded-full px-4 text-sm font-bold whitespace-nowrap shrink-0 transition-colors ${
              selected
                ? dark
                  ? 'text-inverse'
                  : 'text-ink-inverse'
                : dark
                  ? 'text-ink-inverse-muted hover:text-ink-inverse'
                  : 'text-muted hover:text-ink'
            }`}
          >
            {selected && (
              <motion.span
                layoutId={layoutId}
                transition={SPRING_UI}
                className={`absolute inset-0 -z-10 rounded-full ${
                  dark ? 'bg-gold' : 'bg-pine'
                }`}
              />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
