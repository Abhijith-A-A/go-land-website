import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { RotateCcw, Sparkles, Target } from 'lucide-react';
import { SPRING_PLAYFUL } from './MotionPrimitives';

interface HeroLaneProps {
  lang: 'en' | 'he';
}

interface PinState {
  id: number;
  x: number;
  y: number;
  down: boolean;
  dx: number;
  dy: number;
  rot: number;
}

const INITIAL_PINS: PinState[] = [
  { id: 1, x: 515, y: 196, down: false, dx: 22, dy: -20, rot: 54 },
  { id: 2, x: 531, y: 189, down: false, dx: -16, dy: -28, rot: -48 },
  { id: 3, x: 535, y: 204, down: false, dx: 28, dy: 14, rot: 68 },
  { id: 4, x: 549, y: 183, down: false, dx: -12, dy: -32, rot: -65 },
  { id: 5, x: 553, y: 198, down: false, dx: 18, dy: -24, rot: 36 },
  { id: 6, x: 557, y: 213, down: false, dx: 34, dy: 18, rot: 74 },
];

export function HeroLane({ lang }: HeroLaneProps) {
  const reduce = useReducedMotion();
  const [aim, setAim] = useState<'left' | 'pocket' | 'right'>('pocket');
  const [rolling, setRolling] = useState(false);
  const [pins, setPins] = useState<PinState[]>(INITIAL_PINS);
  const [rollCount, setRollCount] = useState(0);
  const [totalDown, setTotalDown] = useState(0);
  const [lastResult, setLastResult] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState(0);

  const aimOffset = aim === 'left' ? -18 : aim === 'right' ? 20 : 0;

  const rollBall = () => {
    if (rolling) return;
    setRolling(true);
    setLastResult(null);
    setPins(INITIAL_PINS);

    const hitIds =
      aim === 'pocket'
        ? [1, 2, 3, 4, 5, 6]
        : aim === 'left'
          ? [1, 2, 4, 5]
          : [1, 3, 5, 6];

    const delayMs = reduce ? 60 : 620;
    window.setTimeout(() => {
      setPins(INITIAL_PINS.map((p) => ({ ...p, down: hitIds.includes(p.id) })));
      setRollCount((c) => c + 1);
      setTotalDown((t) => t + hitIds.length);
      setBurstKey((k) => k + 1);
      setLastResult(
        hitIds.length === 6
          ? lang === 'en'
            ? 'STRIKE!'
            : 'סטרייק!'
          : lang === 'en'
            ? `${hitIds.length} pins down!`
            : `${hitIds.length} פינים נפלו!`
      );
      setRolling(false);
    }, delayMs);
  };

  const resetLane = () => {
    setPins(INITIAL_PINS);
    setLastResult(null);
    setRollCount(0);
    setTotalDown(0);
  };

  return (
    <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-b from-[#2F2117] via-[#5F3D22] to-[#1F1711] border border-[#D9A441]/30 elev-2">
      {/* Top interactive scoreboard strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#1A140F]/75 border-b border-[#D9A441]/20 text-[#F7F1E5]">
        <div className="flex items-center gap-2 text-xs font-bold">
          <Target className="h-4 w-4 text-[#D9A441]" />
          <span>{lang === 'en' ? 'Interactive Lane • Pick your angle & roll' : 'מסלול אינטראקטיבי • בחרו זווית וגלגלו'}</span>
        </div>
        <div className="flex items-center gap-3 text-xs font-bold" dir="ltr">
          <span className="rounded-full bg-[#2E4D36] px-2.5 py-0.5 text-[#F7F1E5]">
            {lang === 'en' ? 'ROLLS' : 'זריקות'}: {rollCount}
          </span>
          <span className="rounded-full bg-[#C86D2D] px-2.5 py-0.5 text-[#F7F1E5]">
            {lang === 'en' ? 'PINS' : 'פינים'}: {totalDown}
          </span>
        </div>
      </div>

      {/* Lane SVG stage */}
      <div className="relative">
        <svg
          viewBox="0 0 640 270"
          className="w-full h-auto block select-none cursor-pointer"
          onClick={rollBall}
          role="img"
          aria-label={
            lang === 'en'
              ? 'Interactive bowling lane illustration set against golden-hour Golan hills'
              : 'מסלול באולינג אינטראקטיבי מול הרי הגולן בשעת שקיעה'
          }
        >
          <defs>
            <linearGradient id="laneSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2A1E15" />
              <stop offset="55%" stopColor="#8C5326" />
              <stop offset="100%" stopColor="#D9A441" />
            </linearGradient>
            <linearGradient id="laneWood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C5230" />
              <stop offset="100%" stopColor="#C8935B" />
            </linearGradient>
          </defs>

          <rect width="640" height="165" fill="url(#laneSky)" />
          <circle cx="486" cy="84" r="42" fill="#F5CB6E" opacity="0.9" />
          <circle cx="486" cy="84" r="66" fill="#F5CB6E" opacity="0.2" />

          {/* Golan rolling hills */}
          <path
            d="M0 132C95 92 195 100 290 128C390 156 480 88 640 116V170H0V132Z"
            fill="#2E4D36"
            opacity="0.86"
          />
          <path
            d="M0 152C125 118 250 158 370 132C475 110 560 132 640 122V170H0V152Z"
            fill="#1F3325"
          />

          {/* Lodge floor & perspective bowling lane */}
          <polygon points="0,165 640,165 640,270 0,270" fill="#1F1B17" />
          <polygon points="10,236 565,172 602,218 40,270" fill="url(#laneWood)" opacity="0.96" />

          {/* Aim guide line */}
          {!rolling && (
            <line
              x1="108"
              y1={242}
              x2="518"
              y2={198 + aimOffset * 0.7}
              stroke="#F5CB6E"
              strokeWidth="2"
              strokeDasharray="6 6"
              opacity="0.65"
            />
          )}

          {/* Lane arrows */}
          <polygon points="225,222 241,220 231,214" fill="#5A3D28" opacity="0.55" />
          <polygon points="262,217 278,215 268,209" fill="#5A3D28" opacity="0.55" />
          <polygon points="299,212 315,210 305,204" fill="#5A3D28" opacity="0.55" />

          {/* Strike sparks burst */}
          <AnimatePresence>
            {lastResult && !reduce && (
              <motion.g
                key={burstKey}
                initial={{ opacity: 1, scale: 0.4 }}
                animate={{ opacity: 0, scale: 1.9 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                transform="translate(534, 194)"
              >
                {Array.from({ length: 8 }).map((_, i) => {
                  const angle = (i * Math.PI) / 4;
                  return (
                    <line
                      key={i}
                      x1={Math.cos(angle) * 6}
                      y1={Math.sin(angle) * 6}
                      x2={Math.cos(angle) * 26}
                      y2={Math.sin(angle) * 26}
                      stroke="#F5CB6E"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  );
                })}
              </motion.g>
            )}
          </AnimatePresence>

          {/* Pins */}
          {pins.map((pin) => (
            <motion.g
              key={`${pin.id}-${rollCount}`}
              initial={false}
              animate={
                pin.down
                  ? { x: pin.dx, y: pin.dy, rotate: pin.rot, opacity: 0.42 }
                  : { x: 0, y: 0, rotate: 0, opacity: 1 }
              }
              transition={SPRING_PLAYFUL}
              style={{ transformOrigin: `${pin.x}px ${pin.y}px` }}
            >
              <rect x={pin.x - 5} y={pin.y - 24} width="10" height="26" rx="5" fill="#F7F1E5" />
              <rect x={pin.x - 5} y={pin.y - 18} width="10" height="3.5" fill="#C86D2D" />
            </motion.g>
          ))}

          {/* Bowling ball */}
          <motion.g
            key={`ball-${rollCount}-${rolling}`}
            initial={{ x: 108, y: 242, scale: 1.05, rotate: 0 }}
            animate={
              rolling
                ? {
                    x: 525,
                    y: 198 + aimOffset * 0.68,
                    scale: 0.62,
                    rotate: 720,
                  }
                : { x: 108, y: 242, scale: 1.05, rotate: 0 }
            }
            transition={{ duration: reduce ? 0.05 : 0.66, ease: [0.18, 0.72, 0.35, 1] }}
          >
            <circle cx="0" cy="0" r="22" fill="#1F1B17" stroke="#D9A441" strokeWidth="2.2" />
            <circle cx="-5" cy="-6" r="2.4" fill="#F7F1E5" opacity="0.72" />
            <circle cx="4" cy="-7" r="2.4" fill="#F7F1E5" opacity="0.72" />
            <circle cx="0" cy="-1" r="2.4" fill="#F7F1E5" opacity="0.72" />
          </motion.g>
        </svg>

        {/* Result badge pop */}
        <AnimatePresence>
          {lastResult && (
            <motion.div
              key={burstKey}
              initial={{ opacity: 0, scale: 0.72, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={SPRING_PLAYFUL}
              className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-[#C86D2D] px-4 py-1.5 font-display text-sm sm:text-base font-extrabold text-[#F7F1E5] elev-2"
            >
              <Sparkles className="h-4 w-4 text-[#F5CB6E]" />
              <span>{lastResult}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#1A140F]/85 border-t border-[#D9A441]/20">
        <div className="inline-flex items-center gap-1 rounded-full bg-[#2B221B] p-1 border border-[#F7F1E5]/10">
          {(
            [
              { id: 'left', label: lang === 'en' ? 'Hook Left' : 'שמאלה' },
              { id: 'pocket', label: lang === 'en' ? 'Sweet Spot' : 'בול במרכז' },
              { id: 'right', label: lang === 'en' ? 'Hook Right' : 'ימינה' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setAim(opt.id)}
              className={`pressable rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                aim === opt.id
                  ? 'bg-[#D9A441] text-[#1F1B17]'
                  : 'text-[#F7F1E5]/80 hover:text-[#F7F1E5]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={rollBall}
            disabled={rolling}
            className="pressable inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#C86D2D] px-5 text-xs font-bold text-[#F7F1E5] hover:bg-[#A6551E] disabled:opacity-60"
          >
            <span>{rolling ? (lang === 'en' ? 'Rolling...' : 'מתגלגל...') : lang === 'en' ? 'Roll the ball' : 'גלגלו כדור'}</span>
          </button>
          <button
            type="button"
            onClick={resetLane}
            aria-label={lang === 'en' ? 'Reset pins and score' : 'אפס פינים וניקוד'}
            className="pressable inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#F7F1E5]/20 text-[#F7F1E5]/85 hover:bg-[#F7F1E5]/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
