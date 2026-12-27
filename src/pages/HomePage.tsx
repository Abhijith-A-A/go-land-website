import { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Clock,
  Expand,
  Heart,
  MessageCircle,
  Phone,
  ShieldCheck,
  UtensilsCrossed,
} from 'lucide-react';
import { CountdownBanner } from '../components/CountdownBanner';
import { DetailDrawer, type DrawerPayload } from '../components/DetailDrawer';
import { LightboxModal } from '../components/LightboxModal';
import { VisitEstimator } from '../components/VisitEstimator';
import {
  EASE_OUT,
  ParallaxPhoto,
  Reveal,
  SegmentedControl,
  SPRING_UI,
  SplitButton,
} from '../components/MotionPrimitives';
import { BrandOnDark, renderWithBrand } from '../components/Brand';
import { useToast } from '../components/ToastProvider';
import { homePriceHighlights, packages } from '../data/prices';
import { galleryPhotos, venuePhotos, type PhotoCategory } from '../data/photos';
import { siteConfig } from '../data/siteConfig';
import type { PageId } from '../data/nav';

interface HomePageProps {
  lang: 'en' | 'he';
  motionPaused: boolean;
  onNavigate: (page: PageId) => void;
}

export function HomePage({ lang, motionPaused, onNavigate }: HomePageProps) {
  const reduce = useReducedMotion();
  const { showToast } = useToast();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const heroCopyY = useTransform(heroScroll, [0, 1], ['0%', '8%']);

  const [drawerItem, setDrawerItem] = useState<DrawerPayload | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [laserAngle, setLaserAngle] = useState<'saloon' | 'balcony' | 'entrance'>('saloon');
  const [priceTab, setPriceTab] = useState<'highlights' | 'estimator'>('highlights');
  const [galleryFilter, setGalleryFilter] = useState<PhotoCategory>('all');
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const toggleSave = (id: string, title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const prev = savedIds;
    const already = prev.includes(id);
    const next = already ? prev.filter((x) => x !== id) : [...prev, id];
    setSavedIds(next);
    showToast({
      message: already
        ? lang === 'en'
          ? `Removed ${title} from your list`
          : `${title} הוסר מהרשימה`
        : lang === 'en'
          ? `Saved ${title} for your visit`
          : `${title} נשמר לביקור שלכם`,
      tone: 'success',
      actionLabel: lang === 'en' ? 'Undo' : 'בטל',
      onAction: () => setSavedIds(prev),
    });
  };

  const drawerPayloads = useMemo<Record<string, DrawerPayload>>(
    () => ({
      bowling: {
        id: 'bowling',
        title: lang === 'en' ? '10 Modern Bowling Lanes' : '10 מסלולי באולינג מודרניים',
        subtitle: lang === 'en' ? 'Shoes included' : 'כולל נעליים',
        description:
          lang === 'en'
            ? 'Electronic scoring, comfortable leather seating, balls for every age and skill level, and Glatt kosher food and drinks served straight to your lane.'
            : 'ניקוד אלקטרוני, ישיבה נוחה, כדורים לכל גיל ורמה, ואוכל ושתייה גלאט כשר שמגיעים ישירות למסלול.',
        image: venuePhotos.bowlingLodge,
        imageAlt: galleryPhotos[0].alt[lang],
        highlights:
          lang === 'en'
            ? [
                '₪40 peak / ₪35 off-peak per game per person',
                '3-Hour Power Play (Sun–Thu 1:00–4:00 PM): ₪80',
                'League Mon & Wed 7:00–10:00 PM: ₪500/month',
                'Punch card: bowl 10 games, the 11th is free',
              ]
            : [
                '₪40 בשעות שיא / ₪35 בשפל למשחק לאדם',
                'פאוור פליי 3 שעות (א׳–ה׳ 13:00–16:00): ₪80',
                'ליגת באולינג שני ורביעי 19:00–22:00: ₪500 לחודש',
                'כרטיסייה: 10 משחקים, ה-11 בחינם',
              ],
        ctaLabel: lang === 'en' ? 'Explore Bowling' : 'לעמוד הבאולינג',
        ctaPage: 'bowling',
        tone: 'ember',
      },
      'laser-tag': {
        id: 'laser-tag',
        title: lang === 'en' ? 'Two-Level Laser Tag Arena' : 'זירת לייזר טאג דו-קומתית',
        subtitle: lang === 'en' ? 'Up to 24 players' : 'עד 24 שחקנים',
        description:
          lang === 'en'
            ? 'Old West saloon street and upper stone balcony with professional vests, phasers, electronic scoring, and more than 17 game modes.'
            : 'רחוב המערב הפרוע ומרפסת אבן עליונה עם אפודים מקצועיים, רובי לייזר, ניקוד אלקטרוני ויותר מ-17 מצבי משחק.',
        image: venuePhotos.laserTagSaloon,
        imageAlt: galleryPhotos[1].alt[lang],
        highlights:
          lang === 'en'
            ? [
                '30-minute session: ₪45 per person',
                '3-game bundle: ₪110 per person',
                'Ages 6–99 · Minimum height 120 cm',
                'Solo, Teams, Capture the Flag, Zombies, Vampires, Commanders',
              ]
            : [
                'משחק של 30 דקות: ₪45 לאדם',
                'חבילת 3 משחקים: ₪110 לאדם',
                'גילאי 6–99 · גובה מינימום 120 ס״מ',
                'סולו, קבוצות, תפוס את הדגל, זומבים, ערפדים ומפקדים',
              ],
        ctaLabel: lang === 'en' ? 'Explore Laser Tag' : 'לעמוד הלייזר טאג',
        ctaPage: 'laser-tag',
        tone: 'clay',
      },
      vr: {
        id: 'vr',
        title: lang === 'en' ? '6-Player VR Arena' : 'זירת VR ל-6 שחקנים',
        subtitle: lang === 'en' ? '15-minute missions' : 'משימות של 15 דקות',
        description:
          lang === 'en'
            ? 'Cooperative virtual missions, head-to-head battles, and shared team adventures designed for ages 8 to 99.'
            : 'משימות וירטואליות שיתופיות, קרבות ראש בראש והרפתקאות צוות משותפות לגילאי 8 עד 99.',
        image: venuePhotos.vrArena,
        imageAlt: galleryPhotos[3].alt[lang],
        highlights:
          lang === 'en'
            ? [
                'One 15-minute game: ₪45 per person',
                '3-game bundle: ₪110 per person',
                'Up to 6 players per session',
                'Ages 8–99 · Great add-on for parties and groups',
              ]
            : [
                'משחק של 15 דקות: ₪45 לאדם',
                'חבילת 3 משחקים: ₪110 לאדם',
                'עד 6 שחקנים בסשן',
                'גילאי 8–99 · תוספת נהדרת למסיבות ולקבוצות',
              ],
        ctaLabel: lang === 'en' ? 'Explore VR Arena' : 'לזירת ה-VR',
        ctaPage: 'vr-arena',
        tone: 'pine',
      },
      parties: {
        id: 'parties',
        title: lang === 'en' ? 'Reserved Party Mezzanine' : 'מרפסת אירועים שמורה',
        subtitle: lang === 'en' ? 'Birthdays & Bar/Bat Mitzvahs' : 'ימי הולדת ובר/בת מצווה',
        description:
          lang === 'en'
            ? 'We handle the bowling, games, food, drinks, and decorations overlooking the lanes. You bring the cake, arrive, and celebrate.'
            : 'אנחנו דואגים לבאולינג, למשחקים, לאוכל, לשתייה ולקישוטים במרפסת המשקיפה על המסלולים. אתם מביאים את העוגה וחוגגים.',
        image: venuePhotos.birthdayMezzanine,
        imageAlt: galleryPhotos[2].alt[lang],
        highlights:
          lang === 'en'
            ? [
                `Birthday Party (${packages.birthday.duration.en}, up to 20 kids): ${packages.birthday.price}`,
                `Bar Mitzvah (${packages.barMitzvah.duration.en}, up to 50 kids): ${packages.barMitzvah.price}`,
                `Add Laser Tag: ${packages.birthday.addon} / ${packages.barMitzvah.addon}`,
              ]
            : [
                `יום הולדת (${packages.birthday.duration.he}, עד 20 ילדים): ${packages.birthday.price}`,
                `בר/בת מצווה (${packages.barMitzvah.duration.he}, עד 50 ילדים): ${packages.barMitzvah.price}`,
                `תוספת לייזר טאג: ${packages.birthday.addon} / ${packages.barMitzvah.addon}`,
              ],
        ctaLabel: lang === 'en' ? 'Plan a Party' : 'תכנון מסיבה',
        ctaPage: 'parties',
        tone: 'gold',
      },
    }),
    [lang]
  );

  const laserAngles = [
    {
      id: 'saloon' as const,
      label: lang === 'en' ? 'Old West Street' : 'רחוב המערב הפרוע',
      src: venuePhotos.laserTagSaloon,
      alt: galleryPhotos[1].alt[lang],
    },
    {
      id: 'balcony' as const,
      label: lang === 'en' ? 'Upper Balcony' : 'מרפסת עליונה',
      src: venuePhotos.laserTagBalcony,
      alt: galleryPhotos[4].alt[lang],
    },
    {
      id: 'entrance' as const,
      label: lang === 'en' ? 'Lodge Entrance' : 'כניסה מהלובי',
      src: venuePhotos.laserTagEntrance,
      alt: galleryPhotos[5].alt[lang],
    },
  ];
  const activeLaser = laserAngles.find((a) => a.id === laserAngle) ?? laserAngles[0];

  const filteredPhotos = useMemo(
    () =>
      galleryFilter === 'all'
        ? galleryPhotos
        : galleryPhotos.filter((p) => p.category === galleryFilter),
    [galleryFilter]
  );

  const marqueeItems =
    lang === 'en'
      ? [
          '10 Bowling Lanes',
          '6-Player VR Arena',
          'Two-Level Laser Tag',
          'Glatt Kosher Meat Kitchen',
          'Birthday & Bar Mitzvah Mezzanine',
          '30% Off IDF with Valid ID',
          'Delek Mall, Katzrin',
          'Closed Shabbat & Chagim',
        ]
      : [
          '10 מסלולי באולינג',
          'זירת VR ל-6 שחקנים',
          'לייזר טאג דו-קומתי',
          'מטבח בשרי גלאט כשר',
          'מרפסת ימי הולדת ובר/בת מצווה',
          '30% הנחה לחיילים עם חוגר',
          'קניון דלק, קצרין',
          'סגור בשבתות ובחגים',
        ];

  const disableMotion = Boolean(reduce || motionPaused);

  return (
    <div>
      {/* ===== 1. FULL-BLEED GOLDEN-HOUR LODGE HERO ===== */}
      <section
        ref={heroRef}
        className="surface-dark relative -mt-20 pt-20 overflow-hidden min-h-[82svh] flex flex-col justify-end"
      >
        <motion.div
          style={disableMotion ? undefined : { y: heroImgY }}
          className="absolute inset-0"
          aria-hidden="true"
        >
          <img
            src={venuePhotos.bowlingLodge}
            alt=""
            width={2000}
            height={1116}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className={`h-full w-full object-cover object-center ${
              disableMotion ? '' : 'hero-ambient'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse via-inverse/70 to-inverse/35" />
          <div className="absolute inset-0 bg-radial-[at_85%_65%] from-inverse/55 via-transparent to-transparent ltr:bg-radial-[at_15%_65%]" />
        </motion.div>

        <motion.div
          style={disableMotion ? undefined : { y: heroCopyY }}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 pt-24 pb-12 sm:pb-16 space-y-8"
        >
          <div className="max-w-3xl space-y-4">
            <h1
              id="page-heading"
              tabIndex={-1}
              className="font-display font-extrabold text-ink-inverse leading-[1.06] tracking-tight focus-visible:outline-gold"
              style={{ fontSize: 'var(--text-hero)' }}
            >
              <BrandOnDark />
              <span className="block mt-2 accent-script text-gold font-bold" style={{ fontSize: 'var(--text-3xl)' }}>
                {siteConfig.tagline[lang]}
              </span>
            </h1>
            <p className="max-w-[60ch] text-lg sm:text-xl text-ink-inverse/95 font-medium leading-relaxed">
              {lang === 'en'
                ? 'Ten bowling lanes, a 6-player multiplayer VR arena, two-level laser tag, and a Glatt kosher meat kitchen and bar — right at Delek Mall, Katzrin.'
                : 'עשרה מסלולי באולינג, זירת VR ל-6 שחקנים, לייזר טאג דו-קומתי, ומטבח בשרי גלאט כשר ובר — כאן בקניון דלק, קצרין.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <SplitButton
              primaryLabel={lang === 'en' ? 'Plan a Party' : 'תכנון מסיבה או אירוע'}
              onPrimary={() => onNavigate('parties')}
              menuAriaLabel={lang === 'en' ? 'More booking options' : 'אפשרויות הזמנה נוספות'}
              actions={[
                {
                  label: lang === 'en' ? 'Groups & Corporate Events' : 'קבוצות ואירועי חברה',
                  onClick: () => onNavigate('groups-events'),
                },
                {
                  label: lang === 'en' ? 'Prices & Opening Hours' : 'מחירים ושעות פתיחה',
                  onClick: () => onNavigate('prices-hours'),
                },
                {
                  label: lang === 'en' ? 'Soldiers & IDF (30% off)' : 'חיילים וצה״ל (30% הנחה)',
                  onClick: () => onNavigate('soldiers'),
                },
              ]}
            />

            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="pressable inline-flex min-h-12 items-center gap-2 rounded-full bg-pine px-6 text-sm font-bold text-ink-inverse hover:bg-pine-deep"
            >
              <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href={siteConfig.contact.phoneHref}
              className="pressable inline-flex min-h-12 items-center gap-2 rounded-full bg-inverse/80 border border-hairline-inverse px-5 text-sm font-bold text-ink-inverse hover:bg-inverse"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              <span dir="ltr" className="tabular">{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>

          {/* Quick attraction strip */}
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              { id: 'bowling' as PageId, label: lang === 'en' ? 'Bowling' : 'באולינג' },
              { id: 'vr-arena' as PageId, label: lang === 'en' ? 'VR Arena' : 'זירת VR' },
              { id: 'laser-tag' as PageId, label: lang === 'en' ? 'Laser Tag' : 'לייזר טאג' },
              { id: 'food-bar' as PageId, label: lang === 'en' ? 'Food & Bar' : 'אוכל ובר' },
              { id: 'prices-hours' as PageId, label: lang === 'en' ? 'Prices & Hours' : 'מחירים ושעות' },
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => onNavigate(chip.id)}
                className="pressable min-h-11 rounded-full bg-inverse/70 border border-hairline-inverse px-4 text-sm font-semibold text-ink-inverse hover:bg-elevated hover:text-ink"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== 2. PAUSABLE MARQUEE RIBBON ===== */}
      <div
        aria-label={lang === 'en' ? 'Highlights ticker' : 'תקציר האטרקציות'}
        className="surface-pine-band marquee-shell overflow-hidden py-4 border-y border-hairline-inverse"
      >
        <div className="edge-fade-mask overflow-hidden">
          <div className="marquee-track items-center gap-8">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                aria-hidden={idx >= marqueeItems.length}
                className="inline-flex items-center gap-8 font-display text-sm sm:text-base font-bold text-ink-inverse whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ===== 3. ASYMMETRIC BENTO GRID (ALL REAL VENUE PHOTOS) ===== */}
      <section className="bg-canvas py-16 sm:py-20 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display font-extrabold text-ink" style={{ fontSize: 'var(--text-3xl)' }}>
              {lang === 'en' ? 'Everything under one warm roof' : 'הכל תחת קורת גג חמה אחת'}
            </h2>
            <p className="text-base sm:text-lg text-muted">
              {lang === 'en'
                ? 'Tap any space for prices and details, or save your favorites for your next evening out in Katzrin.'
                : 'לחצו על כל מתחם לפרטים ומחירים, או שמרו את המועדפים שלכם לערב הבא בקצרין.'}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-12">
            {/* Tile 1: Bowling — 7 cols */}
            <Reveal paused={motionPaused} className="md:col-span-7">
              <div
                role="button"
                tabIndex={0}
                onClick={() => setDrawerItem(drawerPayloads.bowling)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setDrawerItem(drawerPayloads.bowling);
                  }
                }}
                className="group hover-lift relative aspect-[2000/1116] w-full overflow-hidden rounded-2xl bg-inverse text-start cursor-pointer"
              >
                <img
                  src={venuePhotos.bowlingLodge}
                  alt={galleryPhotos[0].alt[lang]}
                  width={2000}
                  height={1116}
                  loading="lazy"
                  decoding="async"
                  className="photo-zoom h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse/90 via-inverse/25 to-transparent" />
                <button
                  type="button"
                  aria-pressed={savedIds.includes('bowling')}
                  aria-label={
                    lang === 'en' ? 'Save Bowling to your list' : 'שמור את הבאולינג לרשימה'
                  }
                  onClick={(e) =>
                    toggleSave('bowling', lang === 'en' ? 'Bowling' : 'באולינג', e)
                  }
                  className="pressable absolute top-4 end-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-inverse/80 text-ink-inverse hover:bg-ember"
                >
                  <Heart
                    className={`h-5 w-5 ${savedIds.includes('bowling') ? 'fill-gold text-gold' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-extrabold text-ink-inverse">
                      {lang === 'en' ? '10 Bowling Lanes' : '10 מסלולי באולינג'}
                    </h3>
                    <p className="text-sm text-ink-inverse-muted">
                      {lang === 'en'
                        ? 'Shoes included · ₪40 peak / ₪35 off-peak'
                        : 'כולל נעליים · ₪40 שיא / ₪35 שפל'}
                    </p>
                  </div>
                  <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ember px-4 text-sm font-bold text-white">
                    <span>{lang === 'en' ? 'Details' : 'לפרטים'}</span>
                    <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Tile 2: Laser Tag — 5 cols */}
            <Reveal delay={60} paused={motionPaused} className="md:col-span-5">
              <div
                role="button"
                tabIndex={0}
                onClick={() => setDrawerItem(drawerPayloads['laser-tag'])}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setDrawerItem(drawerPayloads['laser-tag']);
                  }
                }}
                className="group hover-lift relative aspect-[2000/1116] md:aspect-auto md:h-full md:min-h-80 w-full overflow-hidden rounded-2xl bg-inverse text-start cursor-pointer"
              >
                <img
                  src={venuePhotos.laserTagSaloon}
                  alt={galleryPhotos[1].alt[lang]}
                  width={2000}
                  height={1116}
                  loading="lazy"
                  decoding="async"
                  className="photo-zoom h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse/90 via-inverse/25 to-transparent" />
                <button
                  type="button"
                  aria-pressed={savedIds.includes('laser-tag')}
                  aria-label={
                    lang === 'en' ? 'Save Laser Tag to your list' : 'שמור את הלייזר טאג לרשימה'
                  }
                  onClick={(e) =>
                    toggleSave('laser-tag', lang === 'en' ? 'Laser Tag' : 'לייזר טאג', e)
                  }
                  className="pressable absolute top-4 end-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-inverse/80 text-ink-inverse hover:bg-laser"
                >
                  <Heart
                    className={`h-5 w-5 ${savedIds.includes('laser-tag') ? 'fill-gold text-gold' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <div className="absolute inset-x-0 bottom-0 p-6 space-y-1">
                  <h3 className="font-display text-2xl font-extrabold text-ink-inverse">
                    {lang === 'en' ? 'Two-Level Laser Tag' : 'לייזר טאג דו-קומתי'}
                  </h3>
                  <p className="text-sm text-ink-inverse-muted">
                    {lang === 'en'
                      ? 'Up to 24 players · ₪45 (3 games ₪110)'
                      : 'עד 24 שחקנים · ₪45 (3 משחקים ₪110)'}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Tile 3: VR Arena — 4 cols */}
            <Reveal delay={90} paused={motionPaused} className="md:col-span-4 h-full">
              <div
                role="button"
                tabIndex={0}
                onClick={() => setDrawerItem(drawerPayloads.vr)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setDrawerItem(drawerPayloads.vr);
                  }
                }}
                className="group hover-lift relative aspect-[2000/1116] md:h-full md:min-h-60 w-full overflow-hidden rounded-2xl bg-inverse text-start cursor-pointer"
              >
                <img
                  src={venuePhotos.vrArena}
                  alt={galleryPhotos[3].alt[lang]}
                  width={2000}
                  height={1116}
                  loading="lazy"
                  decoding="async"
                  className="photo-zoom h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse/95 via-inverse/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 space-y-1">
                  <h3 className="font-display text-xl font-extrabold text-ink-inverse">
                    {lang === 'en' ? '6-Player VR Arena' : 'זירת VR ל-6 שחקנים'}
                  </h3>
                  <p className="text-sm text-ink-inverse-muted">
                    {lang === 'en' ? '15 min · ₪45 (3 games ₪110)' : '15 דקות · ₪45 (3 משחקים ₪110)'}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Tile 4: Parties Mezzanine — 4 cols */}
            <Reveal delay={120} paused={motionPaused} className="md:col-span-4 h-full">
              <div
                role="button"
                tabIndex={0}
                onClick={() => setDrawerItem(drawerPayloads.parties)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setDrawerItem(drawerPayloads.parties);
                  }
                }}
                className="group hover-lift relative aspect-[2000/1116] md:h-full md:min-h-60 w-full overflow-hidden rounded-2xl bg-inverse text-start cursor-pointer"
              >
                <img
                  src={venuePhotos.birthdayMezzanine}
                  alt={galleryPhotos[2].alt[lang]}
                  width={2000}
                  height={1116}
                  loading="lazy"
                  decoding="async"
                  className="photo-zoom h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse/95 via-inverse/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 space-y-1">
                  <h3 className="font-display text-xl font-extrabold text-ink-inverse">
                    {lang === 'en' ? 'Party Mezzanine' : 'מרפסת מסיבות ואירועים'}
                  </h3>
                  <p className="text-sm text-ink-inverse-muted">
                    {lang === 'en'
                      ? 'Birthdays ₪2,000 · Bar Mitzvah ₪6,000'
                      : 'ימי הולדת ₪2,000 · בר מצווה ₪6,000'}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Tile 5: Glatt Kosher Kitchen & Bar — 4 cols tonal Pine */}
            <Reveal delay={150} paused={motionPaused} className="md:col-span-4 h-full">
              <button
                type="button"
                onClick={() => onNavigate('food-bar')}
                className="surface-pine-band pressable hover-lift flex h-full min-h-60 w-full flex-col justify-between rounded-2xl p-6 text-start"
              >
                <UtensilsCrossed className="h-7 w-7 text-gold" aria-hidden="true" />
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-extrabold text-ink-inverse">
                    {lang === 'en' ? 'Glatt Kosher Kitchen & Bar' : 'מטבח בשרי גלאט כשר ובר'}
                  </h3>
                  <p className="text-sm text-ink-inverse/85">
                    {lang === 'en'
                      ? 'Burgers ₪55, combos ₪60, hot dogs ₪35, beer & wine — certified by Moatza Datit Golan.'
                      : 'המבורגר ₪55, ארוחה ₪60, נקניקייה ₪35, בירה ויין — בהשגחת המועצה הדתית גולן.'}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-bold text-gold pt-2">
                  <span>{lang === 'en' ? 'See full menu' : 'לתפריט המלא'}</span>
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </span>
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== 4. ZIGZAG ATTRACTION SPOTLIGHT ===== */}
      <section className="bg-container py-16 sm:py-20 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl space-y-16 sm:space-y-24">
          {/* Row 1: Bowling */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <ParallaxPhoto
                paused={motionPaused}
                src={venuePhotos.bowlingLodge}
                alt={galleryPhotos[0].alt[lang]}
                className="aspect-[2000/1116] rounded-2xl"
              />
            </div>
            <Reveal paused={motionPaused} className="lg:col-span-5 space-y-4">
              <h2 className="font-display font-extrabold text-ink" style={{ fontSize: 'var(--text-3xl)' }}>
                {lang === 'en' ? 'Roll right into a Golan evening' : 'להיכנס ישר לערב של באולינג בגולן'}
              </h2>
              <p className="text-base text-muted leading-relaxed">
                {lang === 'en'
                  ? 'Ten modern lanes with electronic scoring, warm timber columns, leather seating, and views of the Golan hills. Food and drinks come straight to your lane.'
                  : 'עשרה מסלולים מודרניים עם ניקוד אלקטרוני, עמודי עץ חמים, ישיבה נוחה ונוף להרי הגולן. אוכל ושתייה מגיעים ישר למסלול.'}
              </p>
              <ul className="space-y-2 text-sm font-semibold text-ink">
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-ember-text shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? '3-Hour Power Play (Sun–Thu 1–4 PM): ₪80'
                      : 'פאוור פליי 3 שעות (א׳–ה׳ 13:00–16:00): ₪80'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-ember-text shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'League (Mon & Wed 7–10 PM): ₪500/month'
                      : 'ליגה (שני ורביעי 19:00–22:00): ₪500 לחודש'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-ember-text shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Summer Erev Shabbat family bundle: ₪250'
                      : 'באולינג ערב שבת בקיץ (משפחה של 4): ₪250'}
                  </span>
                </li>
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('bowling')}
                className="pressable inline-flex min-h-12 items-center gap-2 rounded-full bg-ember px-6 text-sm font-bold text-white hover:bg-ember-hover"
              >
                <span>{lang === 'en' ? 'Bowling details & punch card' : 'פרטי באולינג וכרטיסייה'}</span>
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            </Reveal>
          </div>

          {/* Row 2: Laser Tag Interactive Angle Crossfade */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <Reveal paused={motionPaused} className="lg:col-span-5 lg:order-1 order-2 space-y-5">
              <h2 className="font-display font-extrabold text-ink" style={{ fontSize: 'var(--text-3xl)' }}>
                {lang === 'en' ? 'Two levels of Old West laser tag' : 'שתי קומות של לייזר טאג במערב הפרוע'}
              </h2>
              <p className="text-base text-muted leading-relaxed">
                {lang === 'en'
                  ? 'Professional vests, phasers, electronic scoring, and more than 17 game modes — right here in Katzrin, no long drive required.'
                  : 'אפודים מקצועיים, רובי לייזר, ניקוד אלקטרוני ויותר מ-17 מצבי משחק — ממש כאן בקצרין, בלי נסיעה ארוכה.'}
              </p>

              {/* Underline tabs with shared spring indicator */}
              <div
                role="tablist"
                aria-label={lang === 'en' ? 'Laser Tag arena views' : 'זוויות צפייה בזירת הלייזר טאג'}
                className="flex gap-5 border-b border-hairline overflow-x-auto no-scrollbar"
              >
                {laserAngles.map((a) => {
                  const active = a.id === laserAngle;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setLaserAngle(a.id)}
                      className={`relative min-h-11 pb-3 text-sm font-bold whitespace-nowrap transition-colors ${
                        active ? 'text-laser' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {a.label}
                      {active && (
                        <motion.span
                          layoutId="homeLaserTabLine"
                          transition={SPRING_UI}
                          className="absolute inset-x-0 bottom-0 h-1 rounded-full bg-laser"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('laser-tag')}
                className="pressable inline-flex min-h-12 items-center gap-2 rounded-full bg-laser px-6 text-sm font-bold text-ink-inverse hover:opacity-90"
              >
                <span>{lang === 'en' ? 'Explore Laser Tag modes' : 'כל מצבי המשחק'}</span>
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            </Reveal>

            <div className="lg:col-span-7 lg:order-2 order-1">
              <div className="relative aspect-[2000/1116] overflow-hidden rounded-2xl bg-inverse">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeLaser.id}
                    src={activeLaser.src}
                    alt={activeLaser.alt}
                    width={2000}
                    height={1116}
                    initial={{ opacity: 0.25, scale: disableMotion ? 1 : 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.28, ease: EASE_OUT }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Row 3: VR Arena (strictly shared virtual gameplay wording) */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <ParallaxPhoto
                paused={motionPaused}
                src={venuePhotos.vrArena}
                alt={galleryPhotos[3].alt[lang]}
                className="aspect-[2000/1116] rounded-2xl"
              />
            </div>
            <Reveal paused={motionPaused} className="lg:col-span-5 space-y-4">
              <h2 className="font-display font-extrabold text-ink" style={{ fontSize: 'var(--text-3xl)' }}>
                {lang === 'en'
                  ? 'Cooperative virtual missions for up to 6 players'
                  : 'משימות וירטואליות משותפות עד 6 שחקנים'}
              </h2>
              <p className="text-base text-muted leading-relaxed">
                {lang === 'en'
                  ? 'Team up inside immersive virtual worlds for cooperative missions, head-to-head challenges, and fast 15-minute rounds built for ages 8 to 99.'
                  : 'מתחברים יחד לעולמות וירטואליים למשימות שיתופיות, אתגרי ראש בראש וסבבים מהירים של 15 דקות לגילאי 8 עד 99.'}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('vr-arena')}
                className="pressable inline-flex min-h-12 items-center gap-2 rounded-full bg-pine px-6 text-sm font-bold text-ink-inverse hover:bg-pine-deep"
              >
                <span>{lang === 'en' ? 'Explore VR Arena' : 'לזירת ה-VR'}</span>
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== 5. PRICES HIGHLIGHT + INTERACTIVE VISIT ESTIMATOR ===== */}
      <section className="bg-canvas py-16 sm:py-20 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display font-extrabold text-ink" style={{ fontSize: 'var(--text-3xl)' }}>
                {lang === 'en' ? 'Clear, neighborly pricing' : 'מחירים ברורים והוגנים'}
              </h2>
              <p className="text-base text-muted">
                {lang === 'en'
                  ? 'Every bowling price includes shoe rental. Soldiers get 30% off with valid IDF ID.'
                  : 'כל מחיר באולינג כולל השכרת נעליים. חיילים מקבלים 30% הנחה בהצגת חוגר.'}
              </p>
            </div>

            <SegmentedControl
              layoutId="homePricingToggle"
              label={lang === 'en' ? 'Pricing view' : 'תצוגת מחירים'}
              value={priceTab}
              onChange={setPriceTab}
              options={[
                { value: 'highlights', label: lang === 'en' ? 'Quick prices' : 'מחירון מהיר' },
                { value: 'estimator', label: lang === 'en' ? 'Estimate visit' : 'מחשבון ביקור' },
              ]}
            />
          </div>

          <AnimatePresence mode="wait">
            {priceTab === 'highlights' ? (
              <motion.div
                key="price-table"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="space-y-6"
              >
                <div className="overflow-x-auto rounded-2xl bg-container" role="region" aria-label={lang === 'en' ? 'Activity prices' : 'מחירי פעילויות'} tabIndex={0}>
                  <table className="w-full text-start border-collapse">
                    <caption className="visually-hidden">
                      {lang === 'en' ? 'GO.Land opening activity price highlights' : 'מחירי פתיחה עיקריים ב-GO.Land'}
                    </caption>
                    <thead>
                      <tr className="border-b border-hairline">
                        <th scope="col" className="px-6 py-4 text-start font-display text-sm font-bold text-ink">
                          {lang === 'en' ? 'Activity' : 'פעילות'}
                        </th>
                        <th scope="col" className="px-6 py-4 text-end font-display text-sm font-bold text-ink">
                          {lang === 'en' ? 'Opening price' : 'מחיר פתיחה'}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {homePriceHighlights.map((row) => (
                        <tr key={row.activity.en} className="border-b border-hairline last:border-b-0">
                          <th scope="row" className="px-6 py-4 text-start font-semibold text-ink">
                            {row.activity[lang]}
                          </th>
                          <td className="px-6 py-4 text-end font-display font-bold text-ember-text tabular">
                            {row.detail[lang]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('prices-hours')}
                  className="pressable inline-flex min-h-12 items-center gap-2 rounded-full border border-field bg-elevated px-6 text-sm font-bold text-ink hover:bg-container"
                >
                  <span>{lang === 'en' ? 'See full Prices & Hours' : 'למחירון המלא ושעות הפתיחה'}</span>
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="price-estimator"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
              >
                <VisitEstimator lang={lang} onNavigate={onNavigate} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ===== 6. FILTERABLE REAL VENUE GALLERY + LIGHTBOX ===== */}
      <section className="surface-dark py-16 sm:py-20 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="font-display font-extrabold text-ink-inverse" style={{ fontSize: 'var(--text-3xl)' }}>
                {lang === 'en' ? 'Inside ' : 'הצצה אל '}
                <BrandOnDark />
              </h2>
              <p className="text-base text-ink-inverse-muted">
                {lang === 'en'
                  ? 'Select any photo to explore full screen with arrow keys.'
                  : 'לחצו על כל תמונה לתצוגה מלאה ומעבר מהיר.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label={lang === 'en' ? 'Filter photos' : 'סינון תמונות'}>
              {(
                [
                  { id: 'all', label: lang === 'en' ? 'All' : 'הכל' },
                  { id: 'bowling', label: lang === 'en' ? 'Bowling' : 'באולינג' },
                  { id: 'vr', label: lang === 'en' ? 'VR' : 'VR' },
                  { id: 'laser-tag', label: lang === 'en' ? 'Laser Tag' : 'לייזר טאג' },
                  { id: 'parties', label: lang === 'en' ? 'Parties' : 'מסיבות' },
                ] as const
              ).map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={galleryFilter === chip.id}
                  onClick={() => setGalleryFilter(chip.id)}
                  className={`pressable min-h-11 rounded-full px-4 text-sm font-bold ${
                    galleryFilter === chip.id
                      ? 'bg-gold text-inverse'
                      : 'bg-inverse-elev text-ink-inverse border border-hairline-inverse hover:bg-pine'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredPhotos.map((photo) => (
                <motion.button
                  key={photo.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                  onClick={() => setLightboxId(photo.id)}
                  className="group relative aspect-[2000/1116] overflow-hidden rounded-2xl bg-inverse-elev text-start focus-visible:outline-gold"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt[lang]}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="photo-zoom h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-inverse/95 via-inverse/40 to-transparent" />
                  <span className="absolute top-3 end-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-inverse/80 text-ink-inverse">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-display text-base font-bold text-ink-inverse">
                      {renderWithBrand(photo.title[lang], true)}
                    </p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ===== 7. COMMUNITY HIGHLIGHTS (PARTIES, SOLDIERS, CAMPS) ===== */}
      <section className="surface-pine-band py-16 sm:py-20 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl grid gap-10 md:grid-cols-3">
          <div className="space-y-3 border-t border-hairline-inverse pt-6">
            <h3 className="font-display text-2xl font-extrabold text-gold">
              {lang === 'en' ? 'Birthdays & Bar Mitzvahs' : 'ימי הולדת ובר/בת מצווה'}
            </h3>
            <p className="text-base text-ink-inverse/90">
              {lang === 'en'
                ? 'Reserved mezzanine, bowling, VR, food, drinks, and decor. From ₪2,000.'
                : 'מרפסת שמורה, באולינג, VR, אוכל, שתייה וקישוטים. החל מ-₪2,000.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('parties')}
              className="pressable inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink-inverse hover:text-gold"
            >
              <span>{lang === 'en' ? 'See party packages' : 'לחבילות המסיבה'}</span>
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-3 border-t border-hairline-inverse pt-6">
            <h3 className="font-display text-2xl font-extrabold text-gold inline-flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span>{lang === 'en' ? 'Soldiers & IDF' : 'חיילים וצה״ל'}</span>
            </h3>
            <p className="text-base text-ink-inverse/90">
              {lang === 'en'
                ? '30% off with valid IDF ID. Unit outings and gibushim for 20 to 50 soldiers.'
                : '30% הנחה בהצגת חוגר בתוקף. ימי גיבוש ויחידה ל-20 עד 50 חיילים.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('soldiers')}
              className="pressable inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink-inverse hover:text-gold"
            >
              <span>{lang === 'en' ? 'Plan a unit outing' : 'תאמו יום יחידה'}</span>
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-3 border-t border-hairline-inverse pt-6">
            <h3 className="font-display text-2xl font-extrabold text-gold">
              {lang === 'en' ? 'Holiday Camps' : 'קייטנות חופשה'}
            </h3>
            <p className="text-base text-ink-inverse/90">
              {lang === 'en'
                ? 'Summer (7 weeks), Chanukah & pre-Pesach. Grades 3–10, ₪400/child/week.'
                : 'קיץ (7 שבועות), חנוכה ולפני פסח. כיתות ג׳–י׳, ₪400 לילד לשבוע.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('camps')}
              className="pressable inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink-inverse hover:text-gold"
            >
              <span>{lang === 'en' ? 'Camp details' : 'פרטי קייטנות'}</span>
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ===== 8. OPENING SUMMER 2028 COUNTDOWN & BIRTHDAY CLUB ===== */}
      <section className="bg-canvas py-16 sm:py-20 px-4 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <CountdownBanner lang={lang} />
        </div>
      </section>

      <DetailDrawer
        item={drawerItem}
        lang={lang}
        onClose={() => setDrawerItem(null)}
        onNavigate={onNavigate}
      />
      <LightboxModal
        photos={galleryPhotos}
        activeId={lightboxId}
        lang={lang}
        onClose={() => setLightboxId(null)}
        onSelect={setLightboxId}
      />
    </div>
  );
}
