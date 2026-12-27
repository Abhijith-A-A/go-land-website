import { useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * Motion tokens aligned verbatim with DESIGN.md Section 9.
 */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export const SPRING_UI = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
};

export const SPRING_PLAYFUL = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 24,
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  paused?: boolean;
}

/**
 * Scroll-entry reveal — compositor-only (transform + opacity), ends at visible opacity: 1.
 */
export function Reveal({ children, className = '', delay = 0, paused = false }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce || paused) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 1, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.36, delay: delay / 1000, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxPhotoProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  imgClassName?: string;
  paused?: boolean;
  priority?: boolean;
  children?: ReactNode;
}

/**
 * Real venue photo frame with smooth scroll-linked vertical parallax.
 */
export function ParallaxPhoto({
  src,
  alt,
  width = 2000,
  height = 1116,
  className = '',
  imgClassName = '',
  paused = false,
  priority = false,
  children,
}: ParallaxPhotoProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden bg-inverse ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        style={reduce || paused ? undefined : { y, scale: 1.08 }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      {children}
    </div>
  );
}

interface SegmentOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  label: string;
  layoutId: string;
  value: T;
  options: SegmentOption<T>[];
  onChange: (value: T) => void;
  dark?: boolean;
}

/**
 * Accessible Segmented Control / Tab Switcher with arrow-key navigation & spring indicator.
 */
export function SegmentedControl<T extends string>({
  label,
  layoutId,
  value,
  options,
  onChange,
  dark = false,
}: SegmentedControlProps<T>) {
  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const isRtl = document.documentElement.dir === 'rtl';
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + (isRtl ? -1 : 1) + options.length) % options.length;
    if (e.key === 'ArrowLeft') nextIdx = (idx + (isRtl ? 1 : -1) + options.length) % options.length;
    if (e.key === 'Home') nextIdx = 0;
    if (e.key === 'End') nextIdx = options.length - 1;
    if (nextIdx >= 0) {
      e.preventDefault();
      onChange(options[nextIdx].value);
    }
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className={`inline-flex max-w-full overflow-x-auto no-scrollbar items-center gap-1 rounded-full p-1 ${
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
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            onClick={() => onChange(opt.value)}
            className={`relative z-10 min-h-11 rounded-full px-4 text-sm font-bold whitespace-nowrap transition-colors ${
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

interface SplitAction {
  label: string;
  onClick: () => void;
}

interface SplitButtonProps {
  primaryLabel: string;
  onPrimary: () => void;
  actions: SplitAction[];
  menuAriaLabel: string;
}

/**
 * Primary Ember CTA paired with a popover quick-action menu (anchored cleanly).
 */
export function SplitButton({
  primaryLabel,
  onPrimary,
  actions,
  menuAriaLabel,
}: SplitButtonProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  return (
    <div
      ref={wrapRef}
      className="relative inline-flex"
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <div className="inline-flex rounded-full bg-ember shadow-elev-1 overflow-hidden">
        <button
          type="button"
          onClick={onPrimary}
          className="pressable min-h-12 px-6 text-sm font-bold text-white hover:bg-ember-hover whitespace-nowrap"
        >
          {primaryLabel}
        </button>
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label={menuAriaLabel}
          onClick={() => setOpen((v) => !v)}
          className="pressable min-h-12 w-12 inline-flex items-center justify-center border-s border-white/25 text-white hover:bg-ember-hover"
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="absolute start-0 top-full mt-2 z-(--z-overlay) min-w-56 rounded-xl bg-elevated p-2 shadow-elev-2 border border-hairline"
          >
            {actions.map((action) => (
              <button
                key={action.label}
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  action.onClick();
                }}
                className="flex w-full min-h-11 items-center rounded-lg px-4 text-start text-sm font-semibold text-ink hover:bg-container transition-colors"
              >
                {action.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface TooltipProps {
  label: string;
  align?: 'center' | 'end';
  children: ReactNode;
}

/**
 * Pure hover/focus hint tooltip that never traps focus or blocks touch taps.
 */
export function Tooltip({ label, align = 'center', children }: TooltipProps) {
  const pos = align === 'end' ? 'end-0' : 'left-1/2 -translate-x-1/2';
  return (
    <span className="relative inline-flex group/tip">
      {children}
      <span
        role="tooltip"
        className={`pointer-events-none hidden sm:block absolute ${pos} top-full mt-2 z-(--z-overlay) whitespace-nowrap rounded-sm bg-inverse px-3 py-1 text-xs font-semibold text-ink-inverse shadow-elev-1 opacity-0 transition-opacity duration-150 group-hover/tip:opacity-100 group-focus-within/tip:opacity-100`}
      >
        {label}
      </span>
    </span>
  );
}
