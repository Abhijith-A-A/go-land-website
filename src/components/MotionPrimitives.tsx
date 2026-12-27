import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export const SPRING_UI = { type: 'spring' as const, stiffness: 380, damping: 32, mass: 0.9 };
export const SPRING_PLAYFUL = { type: 'spring' as const, stiffness: 280, damping: 22, mass: 0.8 };
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/** Staggered scroll reveal using Framer Motion whileInView */
export function Reveal({
  children,
  delay = 0,
  className = '',
  y = 22,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y, scale: 0.98 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, delay: delay / 1000, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Interactive 3D tilt card with warm ambient pointer spotlight */
export function TiltCard({
  children,
  className = '',
  onClick,
  glowColor = 'rgba(217, 164, 65, 0.20)',
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  glowColor?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotOpacity = useMotionValue(0);

  const springRX = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const springRY = useSpring(rotateY, { stiffness: 260, damping: 24 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 7.5);
    rotateY.set((px - 0.5) * 7.5);
    spotX.set(px * 100);
    spotY.set(py * 100);
    spotOpacity.set(1);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    spotOpacity.set(0);
  };

  const spotlightBg = useTransform(
    [spotX, spotY],
    ([x, y]) => `radial-gradient(360px circle at ${x}% ${y}%, ${glowColor}, transparent 68%)`
  );

  return (
    <motion.div
      ref={ref}
      style={reduce ? undefined : { rotateX: springRX, rotateY: springRY, transformPerspective: 900 }}
      whileTap={reduce ? undefined : { scale: 0.985 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`relative overflow-hidden ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
          style={{ background: spotlightBg, opacity: spotOpacity }}
        />
      )}
    </motion.div>
  );
}

/** Scroll-linked parallax photo container */
export function ParallaxFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  offset = 34,
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  offset?: number;
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.08, 1.14]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={reduce ? undefined : { y, scale }}
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
      {children}
    </div>
  );
}

/** Spring-animated segmented control with shared layoutId pill */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  className = '',
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  layoutId: string;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      className={`inline-flex flex-wrap items-center gap-1 rounded-full bg-[#EDE2CE] p-1 border border-[#5A3D28]/15 ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`relative z-10 min-h-[40px] rounded-full px-4 sm:px-5 text-sm font-bold transition-colors ${
              active ? 'text-[#F7F1E5]' : 'text-[#2B231D] hover:text-[#1F1B17]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={SPRING_UI}
                className="absolute inset-0 -z-10 rounded-full bg-[#2E4D36]"
              />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/** Split button with primary action + dropdown popover for related actions */
export function SplitButton({
  primaryLabel,
  primaryIcon,
  onPrimary,
  menuItems,
  ariaMoreLabel = 'More actions',
  className = '',
}: {
  primaryLabel: string;
  primaryIcon?: ReactNode;
  onPrimary: () => void;
  menuItems: { label: string; onClick: () => void; icon?: ReactNode }[];
  ariaMoreLabel?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className={`relative inline-flex ${className}`}>
      <button
        type="button"
        onClick={onPrimary}
        className="pressable inline-flex min-h-[48px] items-center gap-2 rounded-s-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
      >
        {primaryIcon}
        <span>{primaryLabel}</span>
      </button>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={ariaMoreLabel}
        onClick={() => setOpen((o) => !o)}
        className="pressable inline-flex min-h-[48px] w-11 items-center justify-center rounded-e-full bg-[#B15E24] border-s border-[#F7F1E5]/20 text-[#F7F1E5] hover:bg-[#994F1C]"
      >
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="absolute top-full start-0 mt-2 z-50 min-w-[220px] rounded-2xl bg-[#F7F1E5] border border-[#5A3D28]/15 p-1.5 elev-2"
          >
            {menuItems.map((item, idx) => (
              <button
                key={idx}
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  item.onClick();
                }}
                className="flex w-full min-h-[42px] items-center gap-2.5 rounded-xl px-3.5 text-start text-sm font-semibold text-[#1F1B17] hover:bg-[#EDE2CE] transition-colors"
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Accessible hover/focus tooltip wrapper */
export function Tooltip({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <span className="group/tip relative inline-flex">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 whitespace-nowrap rounded-lg bg-[#1F1B17] px-2.5 py-1 text-[11px] font-semibold text-[#F7F1E5] opacity-0 translate-y-1 transition-all duration-150 group-hover/tip:opacity-100 group-hover/tip:translate-y-0 group-focus-within/tip:opacity-100 group-focus-within/tip:translate-y-0 elev-2"
      >
        {label}
      </span>
    </span>
  );
}

/** Magnetic subtle button reaction on desktop pointers */
export function MagneticButton({
  children,
  className = '',
  onClick,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 20 });
  const sy = useSpring(y, { stiffness: 320, damping: 20 });

  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === 'touch') return;
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (rect.left + rect.width / 2)) * 0.18);
        y.set((e.clientY - (rect.top + rect.height / 2)) * 0.18);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={reduce ? undefined : { scale: 0.96 }}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.button>
  );
}
