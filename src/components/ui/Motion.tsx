import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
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
  damping: 22,
};

export const SPRING_TILT = {
  stiffness: 260,
  damping: 24,
  mass: 0.6,
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  paused?: boolean;
  distance?: number;
}

/**
 * Crisp scroll-entry reveal that ALWAYS finishes at visible opacity: 1.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  paused = false,
  distance = 22,
}: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce || paused) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0.01, y: distance, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.46, delay: delay / 1000, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface KineticHeadlineProps {
  text: string;
  className?: string;
  delay?: number;
  paused?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'span';
}

/**
 * Masked word-by-word kinetic reveal (emil-design-eng compositor clip/translate).
 * Stays instant and fully legible under reduced motion or Pause Motion.
 */
export function KineticHeadline({
  text,
  className = '',
  delay = 0,
  paused = false,
  as = 'span',
}: KineticHeadlineProps) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (reduce || paused) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom pb-1 -mb-1">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '62%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.46,
              delay: delay + idx * 0.05,
              ease: EASE_OUT,
            }}
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface ScrollCurtainProps {
  children: ReactNode;
  className?: string;
  paused?: boolean;
}

/**
 * Scroll-entry clip-path curtain reveal for editorial venue photography.
 */
export function ScrollCurtain({ children, className = '', paused = false }: ScrollCurtainProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'start 42%'],
  });
  const clipInset = useTransform(scrollYProgress, [0, 1], [6, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [24, 16]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1]);
  const clipPath = useTransform(
    [clipInset, radius],
    ([inset, r]) => `inset(${inset}% ${inset}% ${inset}% ${inset}% round ${r}px)`
  );

  if (reduce || paused) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ clipPath, scale }} className="will-change-transform overflow-hidden rounded-2xl">
        {children}
      </motion.div>
    </div>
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
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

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
        style={reduce || paused ? undefined : { y, scale: 1.11 }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      {children}
    </div>
  );
}

interface TiltStageProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  paused?: boolean;
}

/**
 * Physics-spring 3D perspective tilt card with warm lantern specular sheen.
 * Strictly gated to fine pointer hover devices & respects Pause Motion.
 */
export function TiltStage({
  children,
  className = '',
  maxTilt = 5.5,
  paused = false,
}: TiltStageProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rx = useSpring(rawRx, SPRING_TILT);
  const ry = useSpring(rawRy, SPRING_TILT);
  const [sheen, setSheen] = useState({ x: 50, y: 50, active: false });

  const canTilt =
    !reduce &&
    !paused &&
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRy.set((px - 0.5) * maxTilt * 2);
    rawRx.set((0.5 - py) * maxTilt * 2);
    setSheen({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    setSheen((s) => ({ ...s, active: false }));
  };

  if (reduce || paused) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`perspective-host ${className}`}>
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{
          rotateX: rx,
          rotateY: ry,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full w-full will-change-transform rounded-2xl overflow-hidden"
      >
        {children}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200 rounded-2xl"
          style={{
            opacity: sheen.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${sheen.x}% ${sheen.y}%, rgba(227, 176, 75, 0.16), transparent 62%)`,
          }}
        />
      </motion.div>
    </div>
  );
}

interface SpotlightFrameProps {
  children: ReactNode;
  className?: string;
  paused?: boolean;
}

/**
 * Interactive warm Edison-lantern pointer spotlight (modern-web-guidance pattern).
 * Zero React re-renders on pointer move: updates CSS custom properties directly.
 */
export function SpotlightFrame({ children, className = '', paused = false }: SpotlightFrameProps) {
  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (paused || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--spot-x', `${x}%`);
    e.currentTarget.style.setProperty('--spot-y', `${y}%`);
  };

  return (
    <div
      onPointerMove={handleMove}
      className={`spotlight-host relative overflow-hidden ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="spotlight-overlay pointer-events-none absolute inset-0 z-10"
      />
    </div>
  );
}

interface MagneticWrapProps {
  children: ReactNode;
  strength?: number;
  paused?: boolean;
  className?: string;
}

/**
 * Subtle spring cursor magnet for primary hero actions (fine pointer only).
 */
export function MagneticWrap({
  children,
  strength = 0.18,
  paused = false,
  className = '',
}: MagneticWrapProps) {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 20 });
  const y = useSpring(rawY, { stiffness: 320, damping: 20 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || paused || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(Math.max(-6, Math.min(6, dx)));
    rawY.set(Math.max(-4, Math.min(4, dy)));
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (reduce || paused) return <div className={className}>{children}</div>;

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ x, y }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface VelocityMarqueeProps {
  items: string[];
  baseVelocity?: number;
  paused?: boolean;
  ariaLabel: string;
}

/**
 * Scroll-velocity-reactive horizontal ticker.
 * Gently speeds up and reverses momentum as visitors scroll, while
 * pausing immediately on hover, focus, reduced motion, or Pause Motion.
 */
export function VelocityMarquee({
  items,
  baseVelocity = -2.2,
  paused = false,
  ariaLabel,
}: VelocityMarqueeProps) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1400], [0, 3.8], {
    clamp: false,
  });
  const directionFactor = useRef(1);

  const x = useTransform(baseX, (v) => {
    const wrapped = ((v % 50) + 50) % 50;
    return `${-wrapped}%`;
  });

  useAnimationFrame((_, delta) => {
    if (reduce || paused || hovered) return;
    const isRtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl';
    const dirSign = isRtl ? -1 : 1;
    let moveBy = directionFactor.current * baseVelocity * dirSign * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < -0.1) directionFactor.current = -1;
    else if (vf > 0.1) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * Math.min(2.6, Math.abs(vf));
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div
      dir="ltr"
      aria-label={ariaLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="surface-pine-band overflow-hidden py-4 border-y border-hairline-inverse select-none"
    >
      <div className="edge-fade-mask overflow-hidden">
        <motion.div
          style={reduce || paused ? undefined : { x }}
          className="flex w-max items-center gap-10 will-change-transform"
        >
          {[...items, ...items, ...items, ...items].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              aria-hidden={idx >= items.length}
              className="inline-flex items-center gap-10 font-display text-sm sm:text-base font-bold text-ink-inverse whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

interface RollingNumberProps {
  value: string | number;
  className?: string;
}

/**
 * Mechanical lodge scoreboard rolling number transition (tabular numerals).
 */
export function RollingNumber({ value, className = '' }: RollingNumberProps) {
  const reduce = useReducedMotion();
  const str = String(value);

  if (reduce) {
    return <span className={`tabular inline-block ${className}`}>{str}</span>;
  }

  return (
    <span className={`inline-flex overflow-hidden tabular ${className}`} dir="ltr">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={str}
          initial={{ y: '68%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-68%', opacity: 0 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
          className="inline-block will-change-transform"
        >
          {str}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface CountUpNumberProps {
  target: number;
  suffix?: string;
  paused?: boolean;
  className?: string;
}

/**
 * Scroll-triggered spring count-up number for lodge scoreboard highlights.
 * Renders the final target immediately under reduced motion or Pause Motion.
 */
export function CountUpNumber({
  target,
  suffix = '',
  paused = false,
  className = '',
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce || paused ? target : 0);

  useEffect(() => {
    if (reduce || paused) {
      setDisplay(target);
      return;
    }
    if (!inView) return;
    const ctrl = animate(0, target, {
      duration: 0.9,
      ease: EASE_OUT,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => ctrl.stop();
  }, [inView, target, reduce, paused]);

  return (
    <span ref={ref} className={`tabular inline-block ${className}`} dir="ltr">
      {display}
      {suffix}
    </span>
  );
}

/**
 * Subtle warm Edison-lantern dust motes rising gently in basalt hero bands.
 * Zero purple/neon glow. Compositor transform + opacity only.
 */
const MOTES = [
  { left: '8%', bottom: '-4%', size: 4, dur: 11, delay: 0 },
  { left: '18%', bottom: '-8%', size: 3, dur: 13, delay: 2.2 },
  { left: '31%', bottom: '-5%', size: 5, dur: 15, delay: 4.1 },
  { left: '46%', bottom: '-6%', size: 3, dur: 12, delay: 1.4 },
  { left: '58%', bottom: '-4%', size: 4, dur: 14, delay: 5.5 },
  { left: '72%', bottom: '-7%', size: 3, dur: 10.5, delay: 0.8 },
  { left: '84%', bottom: '-5%', size: 5, dur: 16, delay: 3.3 },
  { left: '92%', bottom: '-6%', size: 3, dur: 12.5, delay: 6.1 },
];

export function GoldenMotes({ paused = false }: { paused?: boolean }) {
  const reduce = useReducedMotion();
  if (reduce || paused) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-base">
      {MOTES.map((m, idx) => (
        <span
          key={idx}
          className="gl-mote absolute rounded-full bg-gold/65 will-change-transform"
          style={{
            left: m.left,
            bottom: m.bottom,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animationDuration: `${m.dur}s`,
            animationDelay: `${m.delay}s`,
          }}
        />
      ))}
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
