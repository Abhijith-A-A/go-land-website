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
 * Shared motion tokens matching index.css & Emil Kowalski's animation rules.
 * Zero ease-in on UI, zero scale(0), compositor-only properties.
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
 * Subtle scroll-entry reveal that ALWAYS finishes at visible opacity: 1.
 */
export function Reveal({ children, className = '', delay = 0, paused = false }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce || paused) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0.92, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.38, delay: delay / 1000, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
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
 * Fixed-aspect photo frame with compositor scroll-linked vertical parallax.
 */
export function ParallaxFrame({
  src,
  alt,
  width = 2000,
  height = 1116,
  className = '',
  imgClassName = '',
  paused = false,
  priority = false,
  children,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-inverse ${className}`}>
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
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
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

export function Tooltip({ label, align = 'center', children }: TooltipProps) {
  const pos = align === 'end' ? 'end-0' : 'left-1/2 -translate-x-1/2';
  return (
    <span className="relative inline-flex group/tip">
      {children}
      <span
        aria-hidden="true"
        className={`pointer-events-none hidden sm:block absolute ${pos} top-full mt-2 z-(--z-overlay) whitespace-nowrap rounded-sm bg-inverse px-3 py-1 text-xs font-semibold text-ink-inverse shadow-elev-1 opacity-0 transition-opacity duration-150 group-hover/tip:opacity-100 group-focus-within/tip:opacity-100`}
      >
        {label}
      </span>
    </span>
  );
}
