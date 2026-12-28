import { useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion, useSpring } from 'framer-motion';

interface PointerHintProps {
  label: string;
  paused?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Subtle floating pill hint following fine-pointer mouse inside interactive media stages.
 * Never hides the native cursor; disabled under touch, reduced motion, or Pause Motion.
 */
export function PointerHint({
  label,
  paused = false,
  className = '',
  children,
}: PointerHintProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  const springCfg = { stiffness: 360, damping: 28, mass: 0.4 };
  const x = useSpring(0, springCfg);
  const y = useSpring(0, springCfg);

  const canTrack =
    !reduce &&
    !paused &&
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTrack || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left + 16);
    y.set(e.clientY - rect.top - 40);
    if (!visible) setVisible(true);
  };

  const onLeave = () => {
    setVisible(false);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative ${className}`}
    >
      {children}
      <AnimatePresence>
        {canTrack && visible && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.14 }}
            style={{ left: x, top: y }}
            className="pointer-events-none absolute z-30 rounded-full bg-gold px-3 py-1 font-display text-xs font-extrabold text-inverse shadow-elev-2 whitespace-nowrap"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
