import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Moon, Sun, Trophy } from 'lucide-react';
import { Button } from './ui/Button';
import { Tabs } from './ui/Tabs';
import { EASE_OUT } from './ui/Motion';
import { galleryPhotos, venuePhotos } from '../data/photos';
import type { PageId } from '../data/nav';

interface InteractiveVenueMapProps {
  lang: 'en' | 'he';
  paused?: boolean;
  onNavigate: (page: PageId) => void;
}

type ZoneId = 'bowling' | 'laser' | 'vr' | 'mezzanine' | 'kitchen';
type AmbienceId = 'afternoon' | 'night' | 'league';

interface ZoneSpec {
  id: ZoneId;
  label: string;
  capacity: string;
  price: string;
  note: string;
  page: PageId;
  cta: string;
  src: string;
  alt: string;
  accentHex: string;
  badgeColor: string;
}

/**
 * Interactive SVG architectural GO.Land Lodge Blueprint.
 * Click or hover any zone to illuminate its warm Edison-lantern cone and preview real venue photography.
 * Switch Time-of-Day ambience to preview afternoon Power Play, Saturday night buzz, or League evening.
 */
export function InteractiveVenueMap({
  lang,
  paused = false,
  onNavigate,
}: InteractiveVenueMapProps) {
  const reduce = useReducedMotion();
  const disable = Boolean(reduce || paused);
  const [zone, setZone] = useState<ZoneId>('bowling');
  const [ambience, setAmbience] = useState<AmbienceId>('afternoon');

  const zones = useMemo<Record<ZoneId, ZoneSpec>>(
    () => ({
      bowling: {
        id: 'bowling',
        label: lang === 'en' ? '10 Bowling Lanes' : '10 מסלולי באולינג',
        capacity: lang === 'en' ? 'Up to 6 / lane' : 'עד 6 למסלול',
        price: lang === 'en' ? '₪40 peak / ₪35 off-peak' : '₪40 שיא / ₪35 שפל',
        note:
          lang === 'en'
            ? 'Honey-oak boards with electronic scoring, leather booths, and lane-side food service.'
            : 'מסלולי עץ חמים עם ניקוד אלקטרוני, מושבי עור והגשת אוכל ישירות למסלול.',
        page: 'bowling',
        cta: lang === 'en' ? 'Open Bowling' : 'לעמוד הבאולינג',
        src: venuePhotos.bowlingLodge,
        alt: galleryPhotos[0].alt[lang],
        accentHex: '#E3B04B',
        badgeColor: 'text-ember-text',
      },
      laser: {
        id: 'laser',
        label: lang === 'en' ? 'Old West Laser Tag' : 'לייזר טאג מערב פרוע',
        capacity: lang === 'en' ? 'Up to 24 players' : 'עד 24 שחקנים',
        price: lang === 'en' ? '₪45 (3 games ₪110)' : '₪45 (3 משחקים ₪110)',
        note:
          lang === 'en'
            ? 'Two-level arena featuring saloon facades below and tactical basalt balconies overhead.'
            : 'זירה דו-קומתית עם רחוב מערב פרוע למטה ומרפסות בזלת טקטיות למעלה.',
        page: 'laser-tag',
        cta: lang === 'en' ? 'Open Laser Tag' : 'לעמוד הלייזר טאג',
        src: venuePhotos.laserTagSaloon,
        alt: galleryPhotos[1].alt[lang],
        accentHex: '#E3A44E',
        badgeColor: 'text-laser',
      },
      vr: {
        id: 'vr',
        label: lang === 'en' ? 'GO.Land VR Pad' : 'זירת GO.Land VR',
        capacity: lang === 'en' ? 'Up to 6 players' : 'עד 6 שחקנים',
        price: lang === 'en' ? '₪45 / 15 min' : '₪45 ל-15 דקות',
        note:
          lang === 'en'
            ? 'Shared virtual missions and team challenges built for ages 8–99.'
            : 'משימות וירטואליות משותפות ואתגרי צוות לגילאי 8–99.',
        page: 'vr-arena',
        cta: lang === 'en' ? 'Open VR Arena' : 'לזירת ה-VR',
        src: venuePhotos.vrArena,
        alt: galleryPhotos[3].alt[lang],
        accentHex: '#6FA888',
        badgeColor: 'text-vr',
      },
      mezzanine: {
        id: 'mezzanine',
        label: lang === 'en' ? 'Party Mezzanine' : 'מרפסת אירועים',
        capacity: lang === 'en' ? '20–50 guests' : '20–50 אורחים',
        price: lang === 'en' ? 'From ₪2,000' : 'החל מ-₪2,000',
        note:
          lang === 'en'
            ? 'Elevated timber deck overlooking the lanes for birthdays, bar mitzvahs, and team outings.'
            : 'גלריית עץ מוגבהת המשקיפה על המסלולים לימי הולדת, בר מצווה וימי גיבוש.',
        page: 'parties',
        cta: lang === 'en' ? 'Plan a Party' : 'תכנון מסיבה',
        src: venuePhotos.birthdayMezzanine,
        alt: galleryPhotos[2].alt[lang],
        accentHex: '#E3B04B',
        badgeColor: 'text-timber',
      },
      kitchen: {
        id: 'kitchen',
        label: lang === 'en' ? 'Kosher Kitchen & Bar' : 'מטבח כשר ובר',
        capacity: lang === 'en' ? 'Glatt Kosher' : 'גלאט כשר',
        price: lang === 'en' ? 'Burgers ₪55 · Combos ₪60' : 'המבורגר ₪55 · ארוחה ₪60',
        note:
          lang === 'en'
            ? 'Glatt kosher meat kitchen certified by Moatza Datit Golan, with beer, wine, and soft drinks.'
            : 'מטבח בשרי גלאט כשר בהשגחת המועצה הדתית גולן, לצד בירה, יין ושתייה קלה.',
        page: 'food-bar',
        cta: lang === 'en' ? 'View Full Menu' : 'לתפריט המלא',
        src: venuePhotos.laserTagEntrance,
        alt: galleryPhotos[5].alt[lang],
        accentHex: '#A8501A',
        badgeColor: 'text-pine',
      },
    }),
    [lang]
  );

  const ambienceMeta: Record<
    AmbienceId,
    { label: string; bg: string; tint: string; note: string; icon: typeof Sun }
  > = {
    afternoon: {
      label: lang === 'en' ? 'Afternoon' : 'אחר הצהריים',
      bg: '#2A221B',
      tint: 'rgba(227, 176, 75, 0.24)',
      note:
        lang === 'en'
          ? 'Sun–Thu 1–4 PM: 3-Hour Power Play bowling (₪80) & relaxed family light.'
          : 'א׳–ה׳ 13:00–16:00: פאוור פליי 3 שעות באולינג (₪80) באווירה משפחתית.',
      icon: Sun,
    },
    night: {
      label: lang === 'en' ? 'Sat Night' : 'מוצ״ש',
      bg: '#16110D',
      tint: 'rgba(227, 164, 78, 0.34)',
      note:
        lang === 'en'
          ? 'Full Edison lantern warmth across bowling, saloon laser tag, VR missions, and the bar.'
          : 'תאורת פנסים חמה מלאה בכל המתחם — באולינג, לייזר טאג, VR והבר.',
      icon: Moon,
    },
    league: {
      label: lang === 'en' ? 'League' : 'ערב ליגה',
      bg: '#1C1B16',
      tint: 'rgba(111, 168, 136, 0.30)',
      note:
        lang === 'en'
          ? 'Mon & Wed 7–10 PM: Unlimited bowling league play (₪500/month).'
          : 'שני ורביעי 19:00–22:00: ערב ליגת באולינג ללא הגבלה (₪500 לחודש).',
      icon: Trophy,
    },
  };

  const activeZone = zones[zone];
  const activeAmb = ambienceMeta[ambience];

  const zoneButtons: { id: ZoneId; x: number; y: number; w: number; h: number; short: string }[] = [
    { id: 'bowling', x: 24, y: 28, w: 256, h: 196, short: lang === 'en' ? 'Bowling · 10 Lanes' : 'באולינג · 10 מסלולים' },
    { id: 'vr', x: 298, y: 28, w: 162, h: 128, short: 'GO.Land VR' },
    { id: 'kitchen', x: 298, y: 172, w: 162, h: 136, short: lang === 'en' ? 'Kosher Bar' : 'מטבח ובר' },
    { id: 'laser', x: 478, y: 28, w: 218, h: 280, short: lang === 'en' ? 'Laser Tag · 2F' : 'לייזר טאג · דו-קומתי' },
    { id: 'mezzanine', x: 24, y: 240, w: 256, h: 68, short: lang === 'en' ? 'Party Mezzanine' : 'מרפסת אירועים' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2 max-w-2xl">
          <h2
            className="font-display font-extrabold text-ink"
            style={{ fontSize: 'var(--text-3xl)' }}
          >
            {lang === 'en' ? 'Explore the lodge map' : 'מפת המתחם האינטראקטיבית'}
          </h2>
          <p className="text-base text-muted">
            {lang === 'en'
              ? 'Tap any room on the floor plan or toggle lighting mood to preview the vibe.'
              : 'לחצו על כל מתחם במפה או החליפו מצב תאורה כדי לחוות את האווירה.'}
          </p>
        </div>

        <Tabs
          layoutId="venueMapAmbience"
          label={lang === 'en' ? 'Venue lighting mood' : 'מצב תאורה במתחם'}
          value={ambience}
          onChange={setAmbience}
          options={[
            { value: 'afternoon', label: ambienceMeta.afternoon.label },
            { value: 'night', label: ambienceMeta.night.label },
            { value: 'league', label: ambienceMeta.league.label },
          ]}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Interactive SVG Architectural Floor Plan */}
        <div className="lg:col-span-7 rounded-2xl bg-inverse border border-hairline-inverse p-4 sm:p-5 shadow-elev-2 flex flex-col gap-4">
          <div dir="ltr" className="relative flex-1 flex items-center overflow-hidden rounded-xl">
            <svg
              viewBox="0 0 720 356"
              className="w-full h-auto block"
              role="group"
              aria-label={lang === 'en' ? 'Interactive GO.Land floor plan' : 'תרשים אינטראקטיבי של GO.Land'}
            >
              <defs>
                <radialGradient id="glMapLantern" cx="50%" cy="50%" r="65%">
                  <stop offset="0%" stopColor={activeZone.accentHex} stopOpacity="0.45" />
                  <stop offset="100%" stopColor={activeZone.accentHex} stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Animated background mood transition */}
              <motion.rect
                x="0"
                y="0"
                width="720"
                height="356"
                rx="16"
                animate={{ fill: activeAmb.bg }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
              />

              {/* Subtle architectural blueprint grid */}
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={`v-${i}`}
                  x1={i * 60}
                  y1="0"
                  x2={i * 60}
                  y2="356"
                  stroke="rgba(247,241,229,0.06)"
                  strokeWidth="1"
                />
              ))}
              {Array.from({ length: 7 }).map((_, i) => (
                <line
                  key={`h-${i}`}
                  x1="0"
                  y1={i * 58}
                  x2="720"
                  y2={i * 58}
                  stroke="rgba(247,241,229,0.06)"
                  strokeWidth="1"
                />
              ))}

              {/* Architectural rooms */}
              {zoneButtons.map((b) => {
                const selected = zone === b.id;
                const fill =
                  b.id === 'vr'
                    ? '#2B4C3B'
                    : b.id === 'laser'
                      ? '#42251E'
                      : b.id === 'kitchen'
                        ? '#3B2B1F'
                        : b.id === 'mezzanine'
                          ? '#4B3624'
                          : '#382B20';
                return (
                  <g
                    key={b.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={selected}
                    aria-label={b.short}
                    onClick={() => setZone(b.id)}
                    onMouseEnter={() => setZone(b.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setZone(b.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <motion.rect
                      x={b.x}
                      y={b.y}
                      width={b.w}
                      height={b.h}
                      rx="12"
                      fill={fill}
                      stroke={selected ? '#E3B04B' : 'rgba(247,241,229,0.22)'}
                      strokeWidth={selected ? 3 : 1.5}
                      animate={{ opacity: selected ? 1 : 0.72 }}
                      transition={{ duration: 0.22, ease: EASE_OUT }}
                    />

                    {/* Ambient room detail lines */}
                    {b.id === 'bowling' &&
                      [0, 1, 2, 3, 4, 5, 6, 7].map((lane) => (
                        <line
                          key={lane}
                          x1={b.x + 18 + lane * 29}
                          y1={b.y + 18}
                          x2={b.x + 18 + lane * 29}
                          y2={b.y + 150}
                          stroke={selected ? '#E3B04B' : '#D7C9B4'}
                          strokeOpacity={selected ? 0.55 : 0.2}
                          strokeWidth="2"
                        />
                      ))}

                    {b.id === 'vr' && (
                      <polygon
                        points={`${b.x + 30},${b.y + 22} ${b.x + 132},${b.y + 22} ${b.x + 81},${b.y + 84}`}
                        fill="rgba(111,168,136,0.28)"
                        stroke="#6FA888"
                        strokeOpacity={selected ? 0.85 : 0.35}
                        strokeWidth="1.5"
                      />
                    )}

                    {b.id === 'laser' && (
                      <g stroke={selected ? '#E3A44E' : '#D7C9B4'} strokeOpacity={selected ? 0.65 : 0.25} strokeWidth="2.5">
                        <rect x={b.x + 26} y={b.y + 28} width="70" height="52" rx="4" fill="none" />
                        <rect x={b.x + 122} y={b.y + 28} width="70" height="52" rx="4" fill="none" />
                        <line x1={b.x + 26} y1={b.y + 134} x2={b.x + 192} y2={b.y + 134} strokeDasharray="8 8" />
                        <rect x={b.x + 32} y={b.y + 162} width="64" height="68" rx="4" fill="none" />
                        <rect x={b.x + 122} y={b.y + 162} width="64" height="68" rx="4" fill="none" />
                      </g>
                    )}

                    {b.id === 'kitchen' && (
                      <g stroke={selected ? '#E3B04B' : '#D7C9B4'} strokeOpacity={selected ? 0.6 : 0.25} strokeWidth="2">
                        <rect x={b.x + 24} y={b.y + 24} width="114" height="22" rx="6" fill="none" />
                        {[42, 68, 94, 120].map((cx) => (
                          <circle key={cx} cx={b.x + cx} cy={b.y + 66} r="6" fill="none" />
                        ))}
                      </g>
                    )}

                    {/* Warm glowing lantern cone over selected room */}
                    {selected && (
                      <circle
                        cx={b.x + b.w / 2}
                        cy={b.y + b.h / 2}
                        r={Math.min(b.w, b.h) * 0.68}
                        fill="url(#glMapLantern)"
                        className="gl-lantern-active pointer-events-none"
                      />
                    )}

                    <text
                      x={b.x + b.w / 2}
                      y={b.id === 'mezzanine' ? b.y + b.h / 2 + 5 : b.y + b.h - 14}
                      textAnchor="middle"
                      fill={selected ? '#E3B04B' : '#F7F1E5'}
                      fontSize="13"
                      fontWeight="700"
                      fontFamily="Rubik, system-ui, sans-serif"
                    >
                      {b.short}
                    </text>
                  </g>
                );
              })}

              {/* Entrance walkway & legend footer inside blueprint */}
              <g pointerEvents="none">
                <line x1="24" y1="328" x2="696" y2="328" stroke="rgba(247,241,229,0.12)" strokeWidth="1" strokeDasharray="6 6" />
                <rect x="318" y="316" width="122" height="24" rx="12" fill="#2B4C3B" stroke="#E3B04B" strokeWidth="1.2" />
                <text
                  x="379"
                  y="332"
                  textAnchor="middle"
                  fill="#F7F1E5"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="Rubik, system-ui, sans-serif"
                >
                  {lang === 'en' ? '▲ Main Entrance' : '▲ כניסה ראשית'}
                </text>
              </g>

              {/* Small ambient mood overlay wash */}
              <rect
                x="0"
                y="0"
                width="720"
                height="356"
                rx="16"
                fill={activeAmb.tint}
                opacity="0.2"
                className="pointer-events-none"
              />
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-inverse-elev px-4 py-3 border border-hairline-inverse text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2 font-semibold text-ink-inverse">
              <span className="relative inline-flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="gl-beacon-ring absolute inset-0 rounded-full bg-gold" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
              </span>
              <activeAmb.icon className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
              <span>{activeAmb.note}</span>
            </span>
          </div>
        </div>

        {/* Live Iris-Revealed Zone Preview Card */}
        <div className="lg:col-span-5 rounded-2xl bg-elevated border border-hairline shadow-elev-1 overflow-hidden flex flex-col">
          <div className="relative aspect-[2000/1116] bg-inverse overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeZone.id}
                src={activeZone.src}
                alt={activeZone.alt}
                width={2000}
                height={1116}
                initial={
                  disable
                    ? { opacity: 1 }
                    : { opacity: 0.25, clipPath: 'circle(20% at 50% 50%)', scale: 1.06 }
                }
                animate={{ opacity: 1, clipPath: 'circle(130% at 50% 50%)', scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.38, ease: EASE_OUT }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-inverse/80 via-transparent to-transparent" />
            <span className="absolute bottom-3 start-3 rounded-full bg-inverse/90 px-3 py-1 text-xs font-bold text-gold tabular">
              {activeZone.capacity}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`zone-info-${activeZone.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="p-6 flex-1 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-extrabold text-ink">
                  {activeZone.label}
                </h3>
                <p className={`text-sm font-bold tabular ${activeZone.badgeColor}`}>
                  {activeZone.price}
                </p>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {activeZone.note}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-hairline">
                <Button variant="ember" onClick={() => onNavigate(activeZone.page)}>
                  <span>{activeZone.cta}</span>
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </Button>
                <span className="text-xs font-semibold text-muted">
                  {lang === 'en' ? 'Delek Mall · Katzrin' : 'קניון דלק · קצרין'}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
