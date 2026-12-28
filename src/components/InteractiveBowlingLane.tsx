import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';
import { Button } from './ui/Button';
import { EASE_OUT, RollingNumber, SPRING_PLAYFUL } from './ui/Motion';

interface InteractiveBowlingLaneProps {
  lang: 'en' | 'he';
  paused?: boolean;
  onExploreBowling?: () => void;
}

interface PinState {
  id: number;
  cx: number;
  cy: number;
  fallen: boolean;
  dx: number;
  dy: number;
  rot: number;
}

const PIN_LAYOUT: { id: number; cx: number; cy: number }[] = [
  // Back row (4 pins)
  { id: 7, cx: 520, cy: 112 },
  { id: 8, cx: 520, cy: 146 },
  { id: 9, cx: 520, cy: 180 },
  { id: 10, cx: 520, cy: 214 },
  // Third row (3 pins)
  { id: 4, cx: 492, cy: 129 },
  { id: 5, cx: 492, cy: 163 },
  { id: 6, cx: 492, cy: 197 },
  // Second row (2 pins)
  { id: 2, cx: 464, cy: 146 },
  { id: 3, cx: 464, cy: 180 },
  // Head pin
  { id: 1, cx: 436, cy: 163 },
];

function freshPins(): PinState[] {
  return PIN_LAYOUT.map((p) => ({
    ...p,
    fallen: false,
    dx: 0,
    dy: 0,
    rot: 0,
  }));
}

/**
 * Interactive warm-timber bowling lane miniature.
 * Aim spin/aim offset, roll the ball, watch real spring-scattered pins,
 * and watch the lodge scoreboard tally rolls & strikes.
 */
export function InteractiveBowlingLane({
  lang,
  paused = false,
  onExploreBowling,
}: InteractiveBowlingLaneProps) {
  const reduce = useReducedMotion();
  const [aimOffset, setAimOffset] = useState(0); // -45 to +45 px
  const [power, setPower] = useState(78); // 40 to 100
  const [rolling, setRolling] = useState(false);
  const [rollId, setRollId] = useState(0);
  const [pins, setPins] = useState<PinState[]>(freshPins);
  const [lastCallout, setLastCallout] = useState<string>('');
  const [totalScore, setTotalScore] = useState(0);
  const [frames, setFrames] = useState<{ label: string; isStrike: boolean; isSpare: boolean }[]>([]);
  const [strikes, setStrikes] = useState(0);
  const [impactFx, setImpactFx] = useState<{ id: number; y: number; big: boolean } | null>(null);
  const [shakeSeq, setShakeSeq] = useState(0);
  const draggingAimRef = useRef(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const timerRef = useRef<number[]>([]);

  const clearTimers = () => {
    timerRef.current.forEach((id) => window.clearTimeout(id));
    timerRef.current = [];
  };

  const ballEndY = 163 + aimOffset * 0.72;
  const ballCurveMidY = 163 + aimOffset * 1.15;

  const predictedDrop = useMemo(() => {
    const absAim = Math.abs(aimOffset);
    if (absAim <= 8 && power >= 72) return 10;
    if (absAim <= 16) return Math.min(9, Math.max(7, Math.round(power / 11)));
    if (absAim <= 28) return Math.min(7, Math.max(4, Math.round(power / 15)));
    return Math.min(4, Math.max(2, Math.round(power / 24)));
  }, [aimOffset, power]);

  const computeHitPins = (standing: PinState[]) => {
    const impactY = ballEndY;
    const radius = 26 + (power / 100) * 32;
    const directHits = standing
      .filter((p) => !p.fallen)
      .sort((a, b) => Math.abs(a.cy - impactY) - Math.abs(b.cy - impactY));

    const maxKnock = Math.min(directHits.length, predictedDrop);
    const chosenIds = new Set<number>();

    if (Math.abs(aimOffset) <= 8 && power >= 72 && standing.every((p) => !p.fallen)) {
      standing.forEach((p) => chosenIds.add(p.id));
    } else {
      for (const p of directHits) {
        if (chosenIds.size >= maxKnock) break;
        if (Math.abs(p.cy - impactY) <= radius * 1.65 || chosenIds.size < Math.max(1, maxKnock - 1)) {
          chosenIds.add(p.id);
        }
      }
    }
    return chosenIds;
  };

  const updateAimFromPointer = (clientY: number) => {
    if (rolling || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const svgY = ((clientY - rect.top) / rect.height) * 326;
    const clamped = Math.max(-42, Math.min(42, Math.round((svgY - 163) * 0.9)));
    setAimOffset(clamped);
  };

  const resetRack = () => {
    clearTimers();
    setRolling(false);
    setPins(freshPins());
    setLastCallout('');
    setImpactFx(null);
  };

  const rollBall = () => {
    if (rolling) return;
    clearTimers();

    const standingCount = pins.filter((p) => !p.fallen).length;
    const workingPins = standingCount === 0 ? freshPins() : pins;
    if (standingCount === 0) {
      setPins(workingPins);
    }

    const hitIds = computeHitPins(workingPins);
    const knocked = hitIds.size;
    const isStrike = workingPins.every((p) => !p.fallen) && knocked === 10;
    const isSpare = !isStrike && standingCount > 0 && standingCount < 10 && knocked === standingCount;

    setRollId((n) => n + 1);
    setRolling(true);
    setLastCallout('');

    const impactDelay = reduce || paused ? 80 : Math.round(920 - (power - 40) * 4);

    const t1 = window.setTimeout(() => {
      setPins((prev) =>
        prev.map((p) => {
          if (!hitIds.has(p.id)) return p;
          const sign = p.cy < ballEndY ? -1 : 1;
          const mag = 16 + ((p.id * 7) % 18);
          return {
            ...p,
            fallen: true,
            dx: 24 + ((p.id * 11) % 30),
            dy: sign * mag,
            rot: sign * (55 + ((p.id * 23) % 75)),
          };
        })
      );

      setTotalScore((s) => s + knocked);
      setImpactFx(knocked > 0 ? { id: rollId + 1, y: ballEndY, big: isStrike } : null);
      if (isStrike) {
        setStrikes((st) => st + 1);
        setShakeSeq((n) => n + 1);
        setLastCallout(lang === 'en' ? 'STRIKE!' : 'סטרייק!');
        setFrames((prev) => [...prev.slice(-9), { label: 'X', isStrike: true, isSpare: false }]);
      } else if (isSpare) {
        setLastCallout(lang === 'en' ? 'SPARE!' : 'ספייר!');
        setFrames((prev) => [...prev.slice(-9), { label: '/', isStrike: false, isSpare: true }]);
      } else if (knocked === 0) {
        setLastCallout(lang === 'en' ? 'Gutter!' : 'החטאה!');
        setFrames((prev) => [...prev.slice(-9), { label: '-', isStrike: false, isSpare: false }]);
      } else {
        setLastCallout(lang === 'en' ? `${knocked} pins` : `${knocked} פינים`);
        setFrames((prev) => [...prev.slice(-9), { label: String(knocked), isStrike: false, isSpare: false }]);
      }
    }, impactDelay);

    const t2 = window.setTimeout(() => {
      setRolling(false);
    }, impactDelay + 560);

    const t3 = window.setTimeout(() => {
      setImpactFx(null);
    }, impactDelay + 820);

    timerRef.current.push(t1, t2, t3);
  };

  const standingNow = pins.filter((p) => !p.fallen).length;

  return (
    <div className="rounded-2xl bg-inverse-elev border border-hairline-inverse p-5 sm:p-8 shadow-elev-2 space-y-6">
      {/* Header & Mechanical Lodge Scoreboard */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ink-inverse">
            {lang === 'en' ? 'Try a throw on lane 1' : 'נסו זריקה במסלול 1'}
          </h3>
          <p className="text-sm sm:text-base text-ink-inverse-muted">
            {lang === 'en'
              ? 'Drag directly on the lane or use the sliders to curve your throw into the pocket.'
              : 'גררו ישירות על המסלול או השתמשו בסליידרים כדי לכוון את הזריקה.'}
          </p>
        </div>

        <div
          dir="ltr"
          className="flex items-stretch gap-3 shrink-0"
          aria-label={lang === 'en' ? 'Bowling scoreboard' : 'לוח תוצאות באולינג'}
        >
          <div className="rounded-lg bg-inverse border border-hairline-inverse px-4 py-2 text-center min-w-20">
            <div className="text-xs font-semibold text-ink-inverse-muted">
              {lang === 'en' ? 'Score' : 'ניקוד'}
            </div>
            <div className="font-display text-2xl font-extrabold text-gold leading-tight">
              <RollingNumber value={totalScore} />
            </div>
          </div>
          <div className="rounded-lg bg-inverse border border-hairline-inverse px-4 py-2 text-center min-w-20">
            <div className="text-xs font-semibold text-ink-inverse-muted">
              {lang === 'en' ? 'Strikes' : 'סטרייקים'}
            </div>
            <div className="font-display text-2xl font-extrabold text-vr-light leading-tight">
              <RollingNumber value={strikes} />
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Perspective Wood Lane Canvas (SVG, Zero Video) */}
      <motion.div
        key={`lane-shake-${shakeSeq}`}
        dir="ltr"
        initial={false}
        animate={
          shakeSeq > 0 && !reduce && !paused
            ? { x: [0, -5, 5, -3, 2, 0] }
            : { x: 0 }
        }
        transition={{ duration: 0.34, ease: EASE_OUT }}
        className="relative overflow-hidden rounded-xl bg-inverse border border-hairline-inverse"
      >
        <svg
          ref={svgRef}
          viewBox="0 0 640 326"
          onPointerDown={(e) => {
            draggingAimRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateAimFromPointer(e.clientY);
          }}
          onPointerMove={(e) => {
            if (draggingAimRef.current) updateAimFromPointer(e.clientY);
          }}
          onPointerUp={(e) => {
            draggingAimRef.current = false;
            e.currentTarget.releasePointerCapture?.(e.pointerId);
          }}
          onPointerCancel={() => {
            draggingAimRef.current = false;
          }}
          className="w-full h-auto block select-none cursor-crosshair touch-none"
          role="img"
          aria-label={
            lang === 'en'
              ? 'Interactive honey-oak bowling lane with 10 pins and drag-to-aim guide'
              : 'מסלול באולינג אינטראקטיבי מעץ עם 10 פינים וקו כיוון בגרירה'
          }
        >
          <defs>
            <linearGradient id="glLaneWood" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6D482B" />
              <stop offset="45%" stopColor="#B8834B" />
              <stop offset="85%" stopColor="#D3A26A" />
              <stop offset="100%" stopColor="#9C6B3A" />
            </linearGradient>
            <linearGradient id="glGutter" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14100D" />
              <stop offset="100%" stopColor="#261E18" />
            </linearGradient>
            <radialGradient id="glBallGrad" cx="35%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#5C3E28" />
              <stop offset="55%" stopColor="#261E18" />
              <stop offset="100%" stopColor="#14100D" />
            </radialGradient>
          </defs>

          {/* Back pin-deck recess */}
          <rect x="0" y="0" width="640" height="326" fill="#18130F" />

          {/* Gutters */}
          <rect x="28" y="42" width="568" height="242" rx="14" fill="url(#glGutter)" />

          {/* Warm honey-oak lane surface */}
          <rect x="36" y="72" width="548" height="182" rx="4" fill="url(#glLaneWood)" />

          {/* Wood plank seams */}
          {[96, 118, 140, 163, 186, 208, 230].map((y) => (
            <line
              key={y}
              x1="36"
              y1={y}
              x2="584"
              y2={y}
              stroke="#5C3E28"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
          ))}

          {/* Foul line */}
          <line x1="94" y1="72" x2="94" y2="254" stroke="#8F3224" strokeWidth="4" />

          {/* Lane target arrows */}
          {[118, 140, 163, 186, 208].map((y, idx) => (
            <polygon
              key={y}
              points={`${220 + Math.abs(idx - 2) * -10},${y - 5} ${240 + Math.abs(idx - 2) * -10},${y} ${220 + Math.abs(idx - 2) * -10},${y + 5}`}
              fill="#5C3E28"
              fillOpacity="0.45"
            />
          ))}

          {/* Dashed golden aim trajectory curve */}
          {!rolling && (
            <path
              d={`M 74 ${163 + aimOffset * 0.25} Q 260 ${ballCurveMidY} 436 ${ballEndY}`}
              fill="none"
              stroke="#E3B04B"
              strokeWidth="3"
              strokeDasharray="8 8"
              strokeLinecap="round"
              opacity="0.88"
            />
          )}

          {/* 10 Pins with staggered spring scatter */}
          {pins.map((p) => (
            <motion.g
              key={`${rollId > 0 && !p.fallen ? 'stand' : 'pin'}-${p.id}`}
              initial={false}
              animate={{
                x: p.fallen ? p.dx : 0,
                y: p.fallen ? p.dy : 0,
                rotate: p.fallen ? p.rot : 0,
                opacity: p.fallen ? 0.28 : 1,
              }}
              transition={
                reduce || paused
                  ? { duration: 0.01 }
                  : { ...SPRING_PLAYFUL, mass: 0.6 }
              }
              style={{ transformOrigin: `${p.cx}px ${p.cy}px` }}
            >
              {/* Ground shadow */}
              <ellipse cx={p.cx + 2} cy={p.cy + 4} rx="9" ry="6" fill="#261E18" fillOpacity="0.3" />
              {/* Pin body */}
              <circle cx={p.cx} cy={p.cy} r="9.5" fill="#F7F1E5" stroke="#5C3E28" strokeWidth="1.2" />
              {/* Classic ember neck stripe */}
              <circle cx={p.cx} cy={p.cy} r="5.5" fill="none" stroke="#A8501A" strokeWidth="2.5" />
              {/* Top cap */}
              <circle cx={p.cx} cy={p.cy} r="2.2" fill="#261E18" />
            </motion.g>
          ))}

          {/* Ball */}
          {rolling ? (
            <motion.g
              key={`roll-${rollId}`}
              initial={{ x: 64, y: 163 + aimOffset * 0.25, scale: 1.08, rotate: 0 }}
              animate={{
                x: [64, 240, 448, 560],
                y: [163 + aimOffset * 0.25, ballCurveMidY, ballEndY, ballEndY + aimOffset * 0.2],
                scale: [1.08, 1.0, 0.9, 0.78],
                rotate: [0, 260, 560, 740],
              }}
              transition={{
                duration: reduce || paused ? 0.08 : 1.08 - (power - 40) * 0.004,
                ease: EASE_OUT,
              }}
            >
              <circle cx="0" cy="0" r="19" fill="url(#glBallGrad)" stroke="#E3B04B" strokeWidth="2" />
              <circle cx="-5" cy="-6" r="2.4" fill="#F7F1E5" opacity="0.75" />
              <circle cx="3" cy="-7" r="2.2" fill="#F7F1E5" opacity="0.75" />
              <circle cx="-1" cy="0" r="2.3" fill="#F7F1E5" opacity="0.75" />
            </motion.g>
          ) : (
            <motion.g
              animate={{ x: 66, y: 163 + aimOffset * 0.25 }}
              transition={SPRING_PLAYFUL}
            >
              <circle cx="0" cy="0" r="19" fill="url(#glBallGrad)" stroke="#E3B04B" strokeWidth="2" />
              <circle cx="-5" cy="-6" r="2.4" fill="#F7F1E5" opacity="0.75" />
              <circle cx="3" cy="-7" r="2.2" fill="#F7F1E5" opacity="0.75" />
              <circle cx="-1" cy="0" r="2.3" fill="#F7F1E5" opacity="0.75" />
            </motion.g>
          )}
          {/* Impact shockwave ring & golden spark burst */}
          {impactFx && !reduce && !paused && (
            <g key={`fx-${impactFx.id}`} pointerEvents="none">
              <motion.circle
                cx={454}
                cy={impactFx.y}
                r={16}
                fill="none"
                stroke="#E3B04B"
                strokeWidth="3"
                initial={{ scale: 0.6, opacity: 0.9 }}
                animate={{ scale: impactFx.big ? 5.2 : 3.2, opacity: 0 }}
                transition={{ duration: 0.56, ease: EASE_OUT }}
                style={{ transformOrigin: `454px ${impactFx.y}px` }}
              />
              {Array.from({ length: impactFx.big ? 12 : 7 }).map((_, i) => {
                const angle = (i / (impactFx.big ? 12 : 7)) * Math.PI * 2;
                const dist = impactFx.big ? 68 + (i % 3) * 18 : 44 + (i % 2) * 14;
                return (
                  <motion.circle
                    key={i}
                    cx={454}
                    cy={impactFx.y}
                    r={impactFx.big ? 4 : 3}
                    fill={i % 2 === 0 ? '#E3B04B' : '#F7F1E5'}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{
                      x: Math.cos(angle) * dist,
                      y: Math.sin(angle) * dist,
                      opacity: 0,
                      scale: 0.4,
                    }}
                    transition={{ duration: 0.58, ease: EASE_OUT }}
                  />
                );
              })}
            </g>
          )}
        </svg>

        {/* Crisp callout banner on strike / spare / pins */}
        <AnimatePresence>
          {lastCallout && (
            <motion.div
              key={`${rollId}-${lastCallout}`}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={SPRING_PLAYFUL}
              className="pointer-events-none absolute inset-x-0 top-4 flex justify-center"
            >
              <span className="rounded-full bg-gold px-5 py-2 font-display text-lg font-extrabold text-inverse shadow-elev-2">
                {lastCallout}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Controls row: Aim + Power + Action Buttons */}
      <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-4 space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-ink-inverse-muted">
            <label htmlFor="gl-lane-aim">
              {lang === 'en' ? 'Hook & aim' : 'כיוון וסיבוב'}
            </label>
            <span className="tabular text-gold">
              {aimOffset === 0
                ? lang === 'en' ? 'Center' : 'מרכז'
                : aimOffset > 0
                  ? `${lang === 'en' ? 'Right' : 'ימין'} ${Math.abs(aimOffset)}`
                  : `${lang === 'en' ? 'Left' : 'שמאל'} ${Math.abs(aimOffset)}`}
            </span>
          </div>
          <input
            id="gl-lane-aim"
            type="range"
            min={-42}
            max={42}
            value={aimOffset}
            onChange={(e) => setAimOffset(Number(e.target.value))}
            style={{ '--range-track': 'var(--surface-inverse)' } as React.CSSProperties}
            className="gl-range"
          />
        </div>

        <div className="lg:col-span-4 space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-ink-inverse-muted">
            <label htmlFor="gl-lane-power">
              {lang === 'en' ? 'Roll power' : 'עוצמת זריקה'}
            </label>
            <span className="tabular text-gold">{power}%</span>
          </div>
          <input
            id="gl-lane-power"
            type="range"
            min={40}
            max={100}
            value={power}
            onChange={(e) => setPower(Number(e.target.value))}
            style={{ '--range-track': 'var(--surface-inverse)' } as React.CSSProperties}
            className="gl-range"
          />
        </div>

        <div className="lg:col-span-4 flex flex-wrap items-center gap-2 lg:justify-end">
          <Button
            variant="ember"
            onClick={rollBall}
            disabled={rolling}
            className="flex-1 sm:flex-none"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            <span>
              {standingNow === 0
                ? lang === 'en' ? 'Re-rack & roll' : 'סדר וגלגל'
                : lang === 'en' ? 'Roll ball' : 'גלגל כדור'}
            </span>
          </Button>
          <Button
            variant="outlineInverse"
            size="icon"
            onClick={resetRack}
            aria-label={lang === 'en' ? 'Reset pins' : 'סדר פינים מחדש'}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Recent throws mini frame strip + CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline-inverse pt-4">
        <div className="flex flex-wrap items-center gap-2" dir="ltr">
          <span className="text-xs font-bold text-ink-inverse-muted">
            {lang === 'en' ? 'Recent throws:' : 'זריקות אחרונות:'}
          </span>
          {frames.length === 0 ? (
            <span className="text-xs text-ink-inverse-muted">
              {lang === 'en' ? 'Roll to start your sheet' : 'גלגלו כדי להתחיל'}
            </span>
          ) : (
            frames.map((f, idx) => (
              <motion.span
                key={`${idx}-${f.label}`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={SPRING_PLAYFUL}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-sm font-display text-xs font-extrabold tabular ${
                  f.isStrike
                    ? 'bg-gold text-inverse'
                    : f.isSpare
                      ? 'bg-ember text-white'
                      : 'bg-inverse border border-hairline-inverse text-ink-inverse'
                }`}
              >
                {f.label}
              </motion.span>
            ))
          )}
        </div>

        {onExploreBowling && (
          <Button variant="outlineInverse" size="sm" onClick={onExploreBowling}>
            {lang === 'en' ? '10 real lanes in Katzrin' : '10 מסלולים אמיתיים בקצרין'}
          </Button>
        )}
      </div>
    </div>
  );
}
