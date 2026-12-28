import { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Compass, Sparkles, Swords, UtensilsCrossed } from 'lucide-react';
import { Button } from './ui/Button';
import { EASE_OUT, RollingNumber, SPRING_UI } from './ui/Motion';
import { galleryPhotos, venuePhotos } from '../data/photos';
import type { PageId } from '../data/nav';

interface ScrollytellingStageProps {
  lang: 'en' | 'he';
  paused?: boolean;
  onNavigate: (page: PageId) => void;
}

interface Chapter {
  id: 'bowling' | 'laser' | 'vr' | 'parties';
  step: string;
  elevation: string;
  title: string;
  tagline: string;
  description: string;
  metric: string;
  metricLabel: string;
  price: string;
  src: string;
  alt: string;
  ctaLabel: string;
  page: PageId;
  accentBg: string;
  accentText: string;
  icon: typeof Compass;
}

/**
 * Scroll-choreographed sticky split-screen Venue Floor Explorer (desktop)
 * and interactive spring-animated chapter stage (mobile).
 * Drives clip-path wipes, depth parallax, progress rail, and rotating lodge dial
 * directly from scroll position without jarring layout shifts.
 */
export function ScrollytellingStage({
  lang,
  paused = false,
  onNavigate,
}: ScrollytellingStageProps) {
  const reduce = useReducedMotion();
  const disable = Boolean(reduce || paused);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const chapters = useMemo<Chapter[]>(
    () => [
      {
        id: 'bowling',
        step: '01',
        elevation: lang === 'en' ? 'Ground Floor' : 'קומת קרקע',
        title: lang === 'en' ? '10 Honey-Oak Bowling Lanes' : '10 מסלולי באולינג מעץ חם',
        tagline: lang === 'en' ? 'Every age · shoes included' : 'לכל גיל · כולל נעליים',
        description:
          lang === 'en'
            ? 'Electronic scoring, leather seating overlooking the Golan hills, and Glatt kosher burgers, fries, and cold drinks served right to your lane.'
            : 'ניקוד אלקטרוני, מושבי עור מול נוף הרי הגולן, והמבורגרים, צ׳יפס ושתייה קרה גלאט כשר שמגיעים ישירות למסלול.',
        metric: '10',
        metricLabel: lang === 'en' ? 'Modern lanes' : 'מסלולים מודרניים',
        price: lang === 'en' ? '₪40 peak / ₪35 off-peak' : '₪40 שיא / ₪35 שפל',
        src: venuePhotos.bowlingLodge,
        alt: galleryPhotos[0].alt[lang],
        ctaLabel: lang === 'en' ? 'Explore Bowling' : 'לעמוד הבאולינג',
        page: 'bowling',
        accentBg: 'bg-ember',
        accentText: 'text-gold',
        icon: Compass,
      },
      {
        id: 'laser',
        step: '02',
        elevation: lang === 'en' ? 'Two Levels' : 'דו-קומתי',
        title: lang === 'en' ? 'Old West Laser Tag Arena' : 'זירת לייזר טאג במערב הפרוע',
        tagline: lang === 'en' ? 'Up to 24 players · 17+ modes' : 'עד 24 שחקנים · מעל 17 מצבים',
        description:
          lang === 'en'
            ? 'Dash past wooden saloon facades on Main Street or hold the high ground along the basalt upper balcony across Solo, Teams, Capture the Flag, and Zombies.'
            : 'תרוצו בין חזיתות העץ של רחוב המערב הפרוע או תפסו עמדה במרפסת האבן העליונה במצבי סולו, קבוצות, תפוס את הדגל וזומבים.',
        metric: '24',
        metricLabel: lang === 'en' ? 'Max players' : 'שחקנים בו זמנית',
        price: lang === 'en' ? '₪45 (3 games ₪110)' : '₪45 (3 משחקים ₪110)',
        src: venuePhotos.laserTagSaloon,
        alt: galleryPhotos[1].alt[lang],
        ctaLabel: lang === 'en' ? 'Explore Laser Tag' : 'לעמוד הלייזר טאג',
        page: 'laser-tag',
        accentBg: 'bg-laser',
        accentText: 'text-laser-light',
        icon: Swords,
      },
      {
        id: 'vr',
        step: '03',
        elevation: lang === 'en' ? 'Main Lodge Pad' : 'מתחם מרכזי',
        title: lang === 'en' ? '6-Player VR Arena' : 'זירת VR ל-6 שחקנים',
        tagline: lang === 'en' ? 'Shared virtual missions' : 'משימות וירטואליות משותפות',
        description:
          lang === 'en'
            ? 'Jump into cooperative missions, fast-paced team challenges, and head-to-head virtual battles designed for 15-minute rounds across ages 8 to 99.'
            : 'קפצו למשימות שיתופיות, אתגרי צוות מהירים וקרבות וירטואליים ראש בראש בסבבים של 15 דקות לגילאי 8 עד 99.',
        metric: '6',
        metricLabel: lang === 'en' ? 'Players / mission' : 'שחקנים למשימה',
        price: lang === 'en' ? '₪45 (3 games ₪110)' : '₪45 (3 משחקים ₪110)',
        src: venuePhotos.vrArena,
        alt: galleryPhotos[3].alt[lang],
        ctaLabel: lang === 'en' ? 'Explore VR Arena' : 'לזירת ה-VR',
        page: 'vr-arena',
        accentBg: 'bg-pine',
        accentText: 'text-vr-light',
        icon: Sparkles,
      },
      {
        id: 'parties',
        step: '04',
        elevation: lang === 'en' ? 'Upper Mezzanine' : 'גלריית אירועים',
        title: lang === 'en' ? 'Mezzanine Parties & Kosher Bar' : 'מרפסת אירועים ובר כשר',
        tagline: lang === 'en' ? 'Birthdays · Bar/Bat Mitzvahs' : 'ימי הולדת · בר/בת מצווה',
        description:
          lang === 'en'
            ? 'Overlook the lanes from a reserved timber deck while we handle bowling, games, Glatt kosher food, drinks, and decorations. Just bring the cake.'
            : 'צפו במסלולים ממרפסת עץ שמורה בזמן שאנחנו דואגים לבאולינג, למשחקים, לאוכל הגלאט כשר, לשתייה ולקישוטים. פשוט הביאו את העוגה.',
        metric: '50',
        metricLabel: lang === 'en' ? 'Bar Mitzvah guests' : 'אורחים בבר מצווה',
        price: lang === 'en' ? 'From ₪2,000' : 'החל מ-₪2,000',
        src: venuePhotos.birthdayMezzanine,
        alt: galleryPhotos[2].alt[lang],
        ctaLabel: lang === 'en' ? 'Plan a Party' : 'תכנון מסיבה',
        page: 'parties',
        accentBg: 'bg-gold',
        accentText: 'text-gold',
        icon: UtensilsCrossed,
      },
    ],
    [lang]
  );

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start center', 'end center'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const dialRotate = useTransform(smoothProgress, [0, 1], [0, 270]);
  const railScale = useTransform(smoothProgress, [0, 1], [0.12, 1]);
  const imgParallaxY = useTransform(smoothProgress, [0, 1], ['-3%', '3%']);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.min(chapters.length - 1, Math.max(0, Math.floor(v * chapters.length)));
    setActiveIdx((prev) => (prev === next ? prev : next));
  });

  const active = chapters[activeIdx];
  const jumpToChapter = (idx: number) => {
    setActiveIdx(idx);
    const el = document.getElementById(`scrolly-chapter-${chapters[idx].id}`);
    el?.scrollIntoView({ behavior: disable ? 'instant' : 'smooth', block: 'center' });
  };

  return (
    <div className="space-y-8">
      {/* Header + Quick Floor Selector Pills */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-2">
          <h2
            className="font-display font-extrabold text-ink-inverse"
            style={{ fontSize: 'var(--text-3xl)' }}
          >
            {lang === 'en' ? 'Walk the lodge floor by floor' : 'טיילו במתחם קומה אחר קומה'}
          </h2>
          <p className="text-base text-ink-inverse-muted">
            {lang === 'en'
              ? 'Scroll to explore every zone continuously, or jump straight to your next round.'
              : 'גללו כדי לעבור בין המתחמים בתנועה רציפה, או קפצו ישירות לאטרקציה הבאה.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={lang === 'en' ? 'Venue floor chapters' : 'פרקי סיור במתחם'}
          className="flex flex-wrap items-center gap-2"
        >
          {chapters.map((ch, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => jumpToChapter(idx)}
                className={`relative z-10 min-h-11 rounded-full px-4 text-sm font-bold transition-colors whitespace-nowrap ${
                  selected
                    ? 'text-inverse'
                    : 'bg-inverse-elev text-ink-inverse border border-hairline-inverse hover:bg-pine'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="scrollyChapterPill"
                    transition={SPRING_UI}
                    className="absolute inset-0 -z-10 rounded-full bg-gold"
                  />
                )}
                <span className="tabular me-1 opacity-75">{ch.step}</span>
                <span>{ch.elevation}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MOBILE / TABLET: Interactive Spring Card Stack (zero awkward sticky overflow) */}
      <div className="lg:hidden space-y-4">
        <div className="relative aspect-[2000/1116] overflow-hidden rounded-2xl bg-inverse-elev border border-hairline-inverse">
          <AnimatePresence mode="wait">
            <motion.img
              key={active.id}
              src={active.src}
              alt={active.alt}
              width={2000}
              height={1116}
              initial={disable ? { opacity: 1 } : { opacity: 0.25, clipPath: 'circle(24% at 50% 50%)', scale: 1.05 }}
              animate={{ opacity: 1, clipPath: 'circle(125% at 50% 50%)', scale: 1 }}
              exit={{ opacity: 0.2 }}
              transition={{ duration: 0.42, ease: EASE_OUT }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-inverse/90 via-inverse/20 to-transparent" />
          <div className="absolute bottom-4 inset-x-4 flex items-end justify-between gap-3">
            <div className="rounded-xl bg-inverse/90 border border-hairline-inverse px-3 py-2">
              <div className={`font-display text-2xl font-extrabold leading-none ${active.accentText}`}>
                <RollingNumber value={active.metric} />
              </div>
              <div className="text-xs font-semibold text-ink-inverse-muted mt-1">{active.metricLabel}</div>
            </div>
            <span className="rounded-full bg-inverse/90 border border-hairline-inverse px-3 py-2 text-xs font-bold text-ink-inverse tabular">
              {active.price}
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`mobile-copy-${active.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="rounded-2xl bg-inverse-elev border border-hairline-inverse p-5 space-y-4"
          >
            <div className="space-y-1">
              <p className={`text-xs font-bold ${active.accentText}`}>{active.tagline}</p>
              <h3 className="font-display text-2xl font-extrabold text-ink-inverse">{active.title}</h3>
            </div>
            <p className="text-sm text-ink-inverse-muted leading-relaxed">{active.description}</p>
            <Button variant="ember" onClick={() => onNavigate(active.page)}>
              <span>{active.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </Button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* DESKTOP: Sticky Pinned Split-Screen Scrollytelling Choreographer */}
      <div ref={trackRef} className="hidden lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start">
        {/* Scrollable narrative steps */}
        <div className="lg:col-span-5 space-y-12 py-8">
          {chapters.map((ch, idx) => {
            const isActive = idx === activeIdx;
            const Icon = ch.icon;
            return (
              <motion.article
                id={`scrolly-chapter-${ch.id}`}
                key={ch.id}
                onClick={() => setActiveIdx(idx)}
                animate={
                  disable
                    ? undefined
                    : {
                        opacity: isActive ? 1 : 0.48,
                        scale: isActive ? 1 : 0.98,
                      }
                }
                transition={{ duration: 0.28, ease: EASE_OUT }}
                className={`cursor-pointer rounded-2xl p-6 transition-colors border ${
                  isActive
                    ? 'bg-inverse-elev border-gold/60 shadow-elev-2'
                    : 'bg-inverse/40 border-hairline-inverse hover:opacity-80'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-gold tabular">
                    <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${ch.accentBg} ${ch.id === 'parties' ? 'text-inverse' : 'text-white'}`}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{ch.step}</span>
                    <span>·</span>
                    <span>{ch.elevation}</span>
                  </span>
                  <span className="text-xs font-bold text-ink-inverse-muted tabular">{ch.price}</span>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-ink-inverse mb-2">
                  {ch.title}
                </h3>
                <p className="text-sm font-semibold text-gold mb-3">{ch.tagline}</p>
                <p className="text-base text-ink-inverse-muted leading-relaxed mb-5">
                  {ch.description}
                </p>

                <Button
                  variant={isActive ? 'ember' : 'outlineInverse'}
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate(ch.page);
                  }}
                >
                  <span>{ch.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </Button>
              </motion.article>
            );
          })}
        </div>

        {/* Sticky Cinema Viewport with Clip-Path Curtain Wipe & Rotating Lodge Compass */}
        <div className="lg:col-span-7 sticky scrolly-sticky-frame space-y-4">
          <div className="relative aspect-[2000/1116] overflow-hidden rounded-2xl bg-inverse-elev border border-hairline-inverse shadow-elev-2">
            <motion.div
              style={disable ? undefined : { y: imgParallaxY, scale: 1.06 }}
              className="absolute inset-0 will-change-transform"
            >
              <AnimatePresence mode="sync" initial={false}>
                <motion.img
                  key={active.id}
                  src={active.src}
                  alt={active.alt}
                  width={2000}
                  height={1116}
                  initial={
                    disable
                      ? { opacity: 1 }
                      : {
                          opacity: 0,
                          clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
                          scale: 1.08,
                        }
                  }
                  animate={
                    disable
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0 100%)',
                          scale: 1,
                        }
                  }
                  exit={disable ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.56, ease: EASE_OUT }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </motion.div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-inverse/90 via-inverse/15 to-transparent" />

            {/* Rotating Lodge Compass Dial (scroll-linked) */}
            <div
              aria-hidden="true"
              className="absolute top-5 end-5 flex h-16 w-16 items-center justify-center rounded-full bg-inverse/85 border border-hairline-inverse backdrop-blur-sm"
            >
              <motion.svg
                viewBox="0 0 64 64"
                className="h-12 w-12"
                style={disable ? undefined : { rotate: dialRotate }}
              >
                <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(227,176,75,0.3)" strokeWidth="2" strokeDasharray="4 5" />
                <polygon points="32,8 37,32 32,28 27,32" fill="#E3B04B" />
                <polygon points="32,56 37,32 32,36 27,32" fill="#F7F1E5" fillOpacity="0.45" />
                <circle cx="32" cy="32" r="3" fill="#E3B04B" />
              </motion.svg>
            </div>

            {/* Bottom floating numeric telemetry readout */}
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
              <div className="rounded-xl bg-inverse/92 border border-hairline-inverse px-5 py-3 backdrop-blur-sm">
                <div className="flex items-baseline gap-3">
                  <span className={`font-display text-4xl font-extrabold leading-none ${active.accentText}`}>
                    <RollingNumber value={active.metric} />
                  </span>
                  <span className="text-sm font-bold text-ink-inverse">{active.metricLabel}</span>
                </div>
              </div>

              <div className="rounded-full bg-inverse/92 border border-hairline-inverse px-4 py-2 text-sm font-bold text-gold tabular backdrop-blur-sm">
                {active.elevation} · {active.step}/04
              </div>
            </div>
          </div>

          {/* Scroll-linked continuous horizontal progress bar */}
          <div className="rounded-full bg-inverse-elev p-1 border border-hairline-inverse overflow-hidden">
            <motion.div
              className="scroll-rail h-2 w-full rounded-full bg-gold will-change-transform"
              style={disable ? { scaleX: (activeIdx + 1) / chapters.length } : { scaleX: railScale }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
