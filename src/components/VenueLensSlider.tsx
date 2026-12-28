import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { Tabs } from './ui/Tabs';
import { PointerHint } from './PointerHint';
import { galleryPhotos, venuePhotos } from '../data/photos';

interface VenueLensSliderProps {
  lang: 'en' | 'he';
  paused?: boolean;
}

type PairId = 'laser' | 'lodge';

/**
 * Interactive draggable & keyboard-accessible dual-perspective photo comparator.
 * Visitors drag across the frame to compare two real venue vantage points smoothly.
 */
export function VenueLensSlider({ lang, paused = false }: VenueLensSliderProps) {
  const [pairId, setPairId] = useState<PairId>('laser');
  const [pos, setPos] = useState(50);
  const draggingRef = useRef(false);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const pairs: Record<
    PairId,
    {
      leftSrc: string;
      leftAlt: string;
      leftLabel: string;
      rightSrc: string;
      rightAlt: string;
      rightLabel: string;
      caption: string;
    }
  > = {
    laser: {
      leftSrc: venuePhotos.laserTagSaloon,
      leftAlt: galleryPhotos[1].alt[lang],
      leftLabel: lang === 'en' ? 'Old West Street' : 'רחוב המערב הפרוע',
      rightSrc: venuePhotos.laserTagBalcony,
      rightAlt: galleryPhotos[4].alt[lang],
      rightLabel: lang === 'en' ? 'Upper Balcony' : 'מרפסת עליונה',
      caption:
        lang === 'en'
          ? 'Compare ground-level saloon cover with the tactical stone balcony overhead.'
          : 'השוו בין המחסות ברחוב המערב הפרוע לבין המרפסת העליונה המשקיפה מלמעלה.',
    },
    lodge: {
      leftSrc: venuePhotos.bowlingLodge,
      leftAlt: galleryPhotos[0].alt[lang],
      leftLabel: lang === 'en' ? 'Bowling Lanes' : 'מסלולי הבאולינג',
      rightSrc: venuePhotos.birthdayMezzanine,
      rightAlt: galleryPhotos[2].alt[lang],
      rightLabel: lang === 'en' ? 'Party Mezzanine' : 'מרפסת האירועים',
      caption:
        lang === 'en'
          ? 'See how the reserved birthday mezzanine connects directly with the lanes below.'
          : 'ראו כיצד מרפסת ימי ההולדת השמורה מתחברת ישירות למסלולי הבאולינג למטה.',
    },
  };

  const active = pairs[pairId];

  const updateFromClientX = (clientX: number) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 12 : 4;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPos((p) => Math.max(4, p - step));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPos((p) => Math.min(96, p + step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPos(8);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPos(92);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1 max-w-xl">
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
            {lang === 'en' ? 'Slide between two vantage points' : 'גררו בין שתי זוויות צפייה'}
          </h3>
          <p className="text-sm sm:text-base text-muted">{active.caption}</p>
        </div>

        <Tabs
          layoutId="venueLensPair"
          label={lang === 'en' ? 'Choose perspective pair' : 'בחירת זוג זוויות'}
          value={pairId}
          onChange={(next) => {
            setPairId(next);
            setPos(50);
          }}
          options={[
            { value: 'laser', label: lang === 'en' ? 'Laser Tag levels' : 'קומות לייזר טאג' },
            { value: 'lodge', label: lang === 'en' ? 'Lanes & Mezzanine' : 'מסלולים ומרפסת' },
          ]}
        />
      </div>

      <PointerHint label={lang === 'en' ? 'Drag lens' : 'גררו להשוואה'} paused={paused}>
        <div
          ref={frameRef}
          dir="ltr"
          role="slider"
          tabIndex={0}
          aria-label={
            lang === 'en'
              ? `Compare ${active.leftLabel} and ${active.rightLabel}`
              : `השוואה בין ${active.leftLabel} לבין ${active.rightLabel}`
          }
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={pos}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="lens-slider-track relative aspect-[2000/1116] overflow-hidden rounded-2xl bg-inverse border border-hairline shadow-elev-2 cursor-ew-resize"
        >
          {/* Base image (Right side) */}
          <img
            src={active.rightSrc}
            alt={active.rightAlt}
            width={2000}
            height={1116}
            draggable={false}
            className="h-full w-full object-cover pointer-events-none"
          />

          {/* Clipped Left overlay image */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <img
              src={active.leftSrc}
              alt={active.leftAlt}
              width={2000}
              height={1116}
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Brass divider rail & circular tactile handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-20 flex items-center"
            style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}
          >
            <div className="h-full w-1 bg-gold shadow-elev-2" />
            <div className="absolute left-1/2 -translate-x-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-inverse shadow-elev-2 ring-4 ring-inverse/75">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>

          {/* High-contrast corner labels */}
          <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-inverse/90 px-3 py-1 text-xs font-bold text-gold backdrop-blur-sm">
            {active.leftLabel}
          </span>
          <span className="pointer-events-none absolute top-4 right-4 z-10 rounded-full bg-inverse/90 px-3 py-1 text-xs font-bold text-ink-inverse backdrop-blur-sm">
            {active.rightLabel}
          </span>
        </div>
      </PointerHint>

      {/* One-tap quick snap controls for effortless mobile/keyboard use */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { val: 85, label: active.leftLabel },
          { val: 50, label: lang === 'en' ? '50 / 50 Split' : 'חצי / חצי' },
          { val: 15, label: active.rightLabel },
        ].map((snap) => (
          <button
            key={snap.val}
            type="button"
            onClick={() => setPos(snap.val)}
            className={`pressable min-h-11 rounded-full px-4 text-xs font-bold border ${
              Math.abs(pos - snap.val) <= 6
                ? 'bg-pine text-ink-inverse border-pine'
                : 'bg-elevated text-ink border-hairline hover:bg-container'
            }`}
          >
            {snap.label}
          </button>
        ))}
      </div>
    </div>
  );
}
