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
import { Brand, BrandOnDark, renderWithBrand } from '../components/Brand';
import { Button, LinkButton } from '../components/ui/Button';
import {
  EASE_OUT,
  ParallaxFrame,
  Reveal,
  SplitButton,
} from '../components/ui/Motion';
import { Hairline, SectionBand } from '../components/ui/Surface';
import { Tabs } from '../components/ui/Tabs';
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
  const heroImgY = useTransform(heroScroll, [0, 1], ['0%', '12%']);
  const heroCopyY = useTransform(heroScroll, [0, 1], ['0%', '6%']);

  const [drawerItem, setDrawerItem] = useState<DrawerPayload | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [laserAngle, setLaserAngle] = useState<'saloon' | 'balcony' | 'entrance'>('saloon');
  const [priceTab, setPriceTab] = useState<'highlights' | 'estimator'>('highlights');
  const [galleryFilter, setGalleryFilter] = useState<PhotoCategory>('all');
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const toggleSave = (id: string, title: string) => {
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
            ? 'Shared virtual missions, head-to-head battles, and cooperative team adventures designed for ages 8 to 99.'
            : 'משימות וירטואליות משותפות, קרבות ראש בראש והרפתקאות צוות שיתופיות לגילאי 8 עד 99.',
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

  // Asymmetric magazine spans for the "all" gallery view
  const masonrySpan = (idx: number) => {
    if (galleryFilter !== 'all') return 'sm:col-span-6 lg:col-span-4';
    const spans = [
      'sm:col-span-12 lg:col-span-7',
      'sm:col-span-12 lg:col-span-5',
      'sm:col-span-6 lg:col-span-4',
      'sm:col-span-6 lg:col-span-4',
      'sm:col-span-6 lg:col-span-4',
      'sm:col-span-12 lg:col-span-12',
    ];
    return spans[idx] ?? 'sm:col-span-6 lg:col-span-4';
  };

  return (
    <div>
      {/* ===== 1. FULL-BLEED ARCHITECTURAL LODGE HERO ===== */}
      <section
        ref={heroRef}
        className="surface-dark relative -mt-20 pt-20 overflow-hidden min-h-[84svh] flex flex-col justify-end"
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
          <div className="absolute inset-0 bg-gradient-to-t from-inverse via-inverse/75 sm:via-inverse/60 to-inverse/25" />
          <div className="absolute inset-0 bg-radial-[at_85%_70%] from-inverse/55 via-transparent to-transparent ltr:bg-radial-[at_15%_70%]" />
        </motion.div>

        <motion.div
          style={disableMotion ? undefined : { y: heroCopyY }}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 pt-28 pb-14 sm:pb-20 space-y-8"
        >
          <div className="max-w-3xl space-y-4">
            <h1
              id="page-heading"
              tabIndex={-1}
              className="font-display font-extrabold text-ink-inverse leading-[1.04] tracking-tight focus-visible:outline-gold"
              style={{ fontSize: 'var(--text-hero)' }}
            >
              <BrandOnDark />
              <span
                className="block mt-2 accent-script text-gold font-bold"
                style={{ fontSize: 'var(--text-3xl)' }}
              >
                {siteConfig.tagline[lang]}
              </span>
            </h1>
            <p className="max-w-[58ch] text-lg sm:text-xl text-ink-inverse/95 font-medium leading-relaxed">
              {lang === 'en'
                ? 'Ten bowling lanes, a 6-player multiplayer VR arena, two-level laser tag, and a Glatt kosher meat kitchen and bar — at Delek Mall, Katzrin.'
                : 'עשרה מסלולי באולינג, זירת VR ל-6 שחקנים, לייזר טאג דו-קומתי, ומטבח בשרי גלאט כשר ובר — בקניון דלק, קצרין.'}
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

            <LinkButton
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              variant="pine"
            >
              <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>WhatsApp</span>
            </LinkButton>

            <LinkButton href={siteConfig.contact.phoneHref} variant="outlineInverse">
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              <span dir="ltr" className="tabular">{siteConfig.contact.phoneDisplay}</span>
            </LinkButton>
          </div>
        </motion.div>
      </section>

      {/* ===== 2. COURTYARD PAIRED-VIEW WELCOME & PAUSABLE TICKER ===== */}
      <SectionBand tone="limestone" className="pb-12 sm:pb-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <Reveal paused={motionPaused} className="lg:col-span-4 hidden lg:block">
            <figure className="space-y-2">
              <div className="aspect-[2000/1116] overflow-hidden rounded-xl bg-inverse">
                <img
                  src={venuePhotos.laserTagEntrance}
                  alt={galleryPhotos[5].alt[lang]}
                  width={2000}
                  height={1116}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="text-xs font-medium text-muted">
                {lang === 'en' ? 'Timber & basalt entrance, Katzrin' : 'כניסת עץ ובזלת, קצרין'}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal paused={motionPaused} className="lg:col-span-4 text-center space-y-4 px-2">
            <h2
              className="font-display font-extrabold text-ink"
              style={{ fontSize: 'var(--text-2xl)' }}
            >
              {lang === 'en' ? (
                <>The Golan’s first home for play, food & celebration</>
              ) : (
                <>הבית הראשון בגולן למשחק, אוכל וחגיגות</>
              )}
            </h2>
            <p className="text-base text-muted leading-relaxed mx-auto max-w-[44ch]">
              {lang === 'en' ? (
                <>
                  Founded by longtime residents Alan and Chana Frazin — built for families,
                  friends, youth groups, offices, and IDF units across the Heights.
                </>
              ) : (
                <>
                  נוסד על ידי תושבי הגולן אלן וחנה פרזין — נבנה למשפחות, חברים, תנועות נוער,
                  חברות ויחידות צה״ל מרחבי הגולן.
                </>
              )}
            </p>
            <Button variant="secondary" size="sm" onClick={() => onNavigate('about')}>
              <span>{lang === 'en' ? 'Our story' : 'הסיפור שלנו'}</span>
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </Button>
          </Reveal>

          <Reveal delay={60} paused={motionPaused} className="lg:col-span-4">
            <figure className="space-y-2 lg:translate-y-4">
              <div className="aspect-[2000/1116] overflow-hidden rounded-xl bg-inverse">
                <img
                  src={venuePhotos.vrArena}
                  alt={galleryPhotos[3].alt[lang]}
                  width={2000}
                  height={1116}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="text-xs font-medium text-muted">
                {lang === 'en' ? 'VR missions for up to 6 players' : 'משימות VR עד 6 שחקנים'}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </SectionBand>

      {/* Slim pausable venue highlights ticker (WCAG 2.2.2 Pause button lives in header) */}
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

      {/* ===== 3. ASYMMETRIC BENTO SHOWCASE (SEMANTIC NON-NESTED CONTROLS) ===== */}
      <SectionBand tone="canvas">
        <div className="space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2
              className="font-display font-extrabold text-ink"
              style={{ fontSize: 'var(--text-3xl)' }}
            >
              {lang === 'en' ? 'Everything under one warm roof' : 'הכל תחת קורת גג חמה אחת'}
            </h2>
            <p className="text-base sm:text-lg text-muted">
              {lang === 'en'
                ? 'Open any space for prices and details, or save your favorites for your next evening in Katzrin.'
                : 'לחצו על כל מתחם לפרטים ומחירים, או שמרו את המועדפים שלכם לערב הבא בקצרין.'}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-12">
            {/* Tile 1: Bowling — 7 cols */}
            <Reveal paused={motionPaused} className="md:col-span-7">
              <article className="group hover-lift relative aspect-[2000/1116] w-full overflow-hidden rounded-2xl bg-inverse">
                <img
                  src={venuePhotos.bowlingLodge}
                  alt={galleryPhotos[0].alt[lang]}
                  width={2000}
                  height={1116}
                  loading="lazy"
                  decoding="async"
                  className="photo-zoom h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-inverse/95 via-inverse/50 to-transparent" />
                <button
                  type="button"
                  onClick={() => setDrawerItem(drawerPayloads.bowling)}
                  aria-label={
                    lang === 'en' ? 'Open Bowling details' : 'פתח פרטים על באולינג'
                  }
                  className="absolute inset-0 z-10 h-full w-full cursor-pointer rounded-2xl focus-visible:outline-gold focus-visible:-outline-offset-4"
                />
                <button
                  type="button"
                  aria-pressed={savedIds.includes('bowling')}
                  aria-label={
                    lang === 'en' ? 'Save Bowling to your list' : 'שמור את הבאולינג לרשימה'
                  }
                  onClick={() =>
                    toggleSave('bowling', lang === 'en' ? 'Bowling' : 'באולינג')
                  }
                  className="pressable absolute top-4 end-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-inverse/80 text-ink-inverse hover:bg-ember"
                >
                  <Heart
                    className={`h-5 w-5 ${savedIds.includes('bowling') ? 'fill-gold text-gold' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex flex-col items-start sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-extrabold text-ink-inverse">
                      {lang === 'en' ? '10 Bowling Lanes' : '10 מסלולי באולינג'}
                    </h3>
                    <p className="text-sm text-ink-inverse-muted tabular">
                      {lang === 'en' ? (
                        'Shoes included · ₪40 peak / ₪35 off-peak'
                      ) : (
                        <>
                          כולל נעליים · <span dir="ltr" className="inline-block">₪40</span> שיא /{' '}
                          <span dir="ltr" className="inline-block">₪35</span> שפל
                        </>
                      )}
                    </p>
                  </div>
                  <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ember px-4 text-sm font-bold text-white shrink-0">
                    <span>{lang === 'en' ? 'Details' : 'לפרטים'}</span>
                    <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                  </span>
                </div>
              </article>
            </Reveal>

            {/* Tile 2: Laser Tag — 5 cols */}
            <Reveal delay={60} paused={motionPaused} className="md:col-span-5">
              <article className="group hover-lift relative aspect-[2000/1116] md:aspect-auto md:h-full md:min-h-80 w-full overflow-hidden rounded-2xl bg-inverse">
                <img
                  src={venuePhotos.laserTagSaloon}
                  alt={galleryPhotos[1].alt[lang]}
                  width={2000}
                  height={1116}
                  loading="lazy"
                  decoding="async"
                  className="photo-zoom h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-inverse/95 via-inverse/50 to-transparent" />
                <button
                  type="button"
                  onClick={() => setDrawerItem(drawerPayloads['laser-tag'])}
                  aria-label={
                    lang === 'en' ? 'Open Laser Tag details' : 'פתח פרטים על לייזר טאג'
                  }
                  className="absolute inset-0 z-10 h-full w-full cursor-pointer rounded-2xl focus-visible:outline-gold focus-visible:-outline-offset-4"
                />
                <button
                  type="button"
                  aria-pressed={savedIds.includes('laser-tag')}
                  aria-label={
                    lang === 'en' ? 'Save Laser Tag to your list' : 'שמור את הלייזר טאג לרשימה'
                  }
                  onClick={() =>
                    toggleSave('laser-tag', lang === 'en' ? 'Laser Tag' : 'לייזר טאג')
                  }
                  className="pressable absolute top-4 end-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-inverse/80 text-ink-inverse hover:bg-laser"
                >
                  <Heart
                    className={`h-5 w-5 ${savedIds.includes('laser-tag') ? 'fill-gold text-gold' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-6 space-y-1">
                  <h3 className="font-display text-2xl font-extrabold text-ink-inverse">
                    {lang === 'en' ? 'Two-Level Laser Tag' : 'לייזר טאג דו-קומתי'}
                  </h3>
                  <p className="text-sm text-ink-inverse-muted tabular">
                    {lang === 'en' ? (
                      'Up to 24 players · ₪45 (3 games ₪110)'
                    ) : (
                      <>
                        עד 24 שחקנים · <span dir="ltr" className="inline-block">₪45</span> (3 משחקים{' '}
                        <span dir="ltr" className="inline-block">₪110</span>)
                      </>
                    )}
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Tile 3: VR Arena — 4 cols */}
            <Reveal delay={90} paused={motionPaused} className="md:col-span-4 h-full">
              <article className="group hover-lift relative aspect-[2000/1116] md:h-full md:min-h-60 w-full overflow-hidden rounded-2xl bg-inverse">
                <img
                  src={venuePhotos.vrArena}
                  alt={galleryPhotos[3].alt[lang]}
                  width={2000}
                  height={1116}
                  loading="lazy"
                  decoding="async"
                  className="photo-zoom h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-inverse/95 via-inverse/45 to-transparent" />
                <button
                  type="button"
                  onClick={() => setDrawerItem(drawerPayloads.vr)}
                  aria-label={
                    lang === 'en' ? 'Open VR Arena details' : 'פתח פרטים על זירת VR'
                  }
                  className="absolute inset-0 z-10 h-full w-full cursor-pointer rounded-2xl focus-visible:outline-gold focus-visible:-outline-offset-4"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 space-y-1">
                  <h3 className="font-display text-xl font-extrabold text-ink-inverse">
                    {lang === 'en' ? '6-Player VR Arena' : 'זירת VR ל-6 שחקנים'}
                  </h3>
                  <p className="text-sm text-ink-inverse-muted tabular">
                    {lang === 'en' ? (
                      '15 min · ₪45 (3 games ₪110)'
                    ) : (
                      <>
                        15 דקות · <span dir="ltr" className="inline-block">₪45</span> (3 משחקים{' '}
                        <span dir="ltr" className="inline-block">₪110</span>)
                      </>
                    )}
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Tile 4: Parties Mezzanine — 4 cols */}
            <Reveal delay={120} paused={motionPaused} className="md:col-span-4 h-full">
              <article className="group hover-lift relative aspect-[2000/1116] md:h-full md:min-h-60 w-full overflow-hidden rounded-2xl bg-inverse">
                <img
                  src={venuePhotos.birthdayMezzanine}
                  alt={galleryPhotos[2].alt[lang]}
                  width={2000}
                  height={1116}
                  loading="lazy"
                  decoding="async"
                  className="photo-zoom h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-inverse/95 via-inverse/40 to-transparent" />
                <button
                  type="button"
                  onClick={() => setDrawerItem(drawerPayloads.parties)}
                  aria-label={
                    lang === 'en' ? 'Open Party Mezzanine details' : 'פתח פרטים על מרפסת מסיבות'
                  }
                  className="absolute inset-0 z-10 h-full w-full cursor-pointer rounded-2xl focus-visible:outline-gold focus-visible:-outline-offset-4"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 space-y-1">
                  <h3 className="font-display text-xl font-extrabold text-ink-inverse">
                    {lang === 'en' ? 'Party Mezzanine' : 'מרפסת מסיבות ואירועים'}
                  </h3>
                  <p className="text-sm text-ink-inverse-muted tabular">
                    {lang === 'en' ? (
                      'Birthdays ₪2,000 · Bar Mitzvah ₪6,000'
                    ) : (
                      <>
                        ימי הולדת <span dir="ltr" className="inline-block">₪2,000</span> · בר מצווה{' '}
                        <span dir="ltr" className="inline-block">₪6,000</span>
                      </>
                    )}
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Tile 5: Glatt Kosher Kitchen & Bar — 4 cols Pine tonal block */}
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
                  <p className="text-sm text-ink-inverse/85 tabular">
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
      </SectionBand>

      {/* ===== 4. ZIGZAG ATTRACTION SPOTLIGHTS ===== */}
      <SectionBand tone="container">
        <div className="space-y-16 sm:space-y-24">
          {/* Row 1: Bowling */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <ParallaxFrame
                paused={motionPaused}
                src={venuePhotos.bowlingLodge}
                alt={galleryPhotos[0].alt[lang]}
                className="aspect-[2000/1116] rounded-2xl"
              />
            </div>
            <Reveal paused={motionPaused} className="lg:col-span-5 space-y-5">
              <h2
                className="font-display font-extrabold text-ink"
                style={{ fontSize: 'var(--text-3xl)' }}
              >
                {lang === 'en' ? 'Roll right into a Golan evening' : 'להיכנס ישר לערב של באולינג בגולן'}
              </h2>
              <p className="text-base text-muted leading-relaxed">
                {lang === 'en'
                  ? 'Ten modern lanes with electronic scoring, warm timber columns, leather seating, and views of the Golan hills. Food and drinks come straight to your lane.'
                  : 'עשרה מסלולים מודרניים עם ניקוד אלקטרוני, עמודי עץ חמים, ישיבה נוחה ונוף להרי הגולן. אוכל ושתייה מגיעים ישר למסלול.'}
              </p>
              <ul className="space-y-2 text-sm font-semibold text-ink tabular">
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-ember-text shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'en' ? (
                      '3-Hour Power Play (Sun–Thu 1–4 PM): ₪80'
                    ) : (
                      <>
                        פאוור פליי 3 שעות (א׳–ה׳ 13:00–16:00):{' '}
                        <span dir="ltr" className="inline-block font-bold">₪80</span>
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-ember-text shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'en' ? (
                      'League (Mon & Wed 7–10 PM): ₪500/month'
                    ) : (
                      <>
                        ליגה (שני ורביעי 19:00–22:00):{' '}
                        <span dir="ltr" className="inline-block font-bold">₪500</span> לחודש
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-ember-text shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'en' ? (
                      'Summer Erev Shabbat family bundle: ₪250'
                    ) : (
                      <>
                        באולינג ערב שבת בקיץ (משפחה של 4):{' '}
                        <span dir="ltr" className="inline-block font-bold">₪250</span>
                      </>
                    )}
                  </span>
                </li>
              </ul>
              <Button variant="ember" onClick={() => onNavigate('bowling')}>
                <span>{lang === 'en' ? 'Bowling details & punch card' : 'פרטי באולינג וכרטיסייה'}</span>
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </Button>
            </Reveal>
          </div>

          {/* Row 2: Laser Tag Interactive Angle Crossfade */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <Reveal paused={motionPaused} className="lg:col-span-5 lg:order-1 order-2 space-y-5">
              <h2
                className="font-display font-extrabold text-ink"
                style={{ fontSize: 'var(--text-3xl)' }}
              >
                {lang === 'en' ? 'Two levels of Old West laser tag' : 'שתי קומות של לייזר טאג במערב הפרוע'}
              </h2>
              <p className="text-base text-muted leading-relaxed">
                {lang === 'en'
                  ? 'Professional vests, phasers, electronic scoring, and more than 17 game modes — right here in Katzrin, no long drive required.'
                  : 'אפודים מקצועיים, רובי לייזר, ניקוד אלקטרוני ויותר מ-17 מצבי משחק — ממש כאן בקצרין, בלי נסיעה ארוכה.'}
              </p>

              <Tabs
                variant="underline"
                accent="laser"
                layoutId="homeLaserTabLine"
                label={lang === 'en' ? 'Laser Tag arena views' : 'זוויות צפייה בזירת הלייזר טאג'}
                value={laserAngle}
                onChange={setLaserAngle}
                options={laserAngles.map((a) => ({ value: a.id, label: a.label }))}
              />

              <Button variant="laser" onClick={() => onNavigate('laser-tag')}>
                <span>{lang === 'en' ? 'Explore Laser Tag modes' : 'כל מצבי המשחק'}</span>
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </Button>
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
                    transition={{ duration: 0.26, ease: EASE_OUT }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Row 3: VR Arena (strictly shared virtual gameplay wording) */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <ParallaxFrame
                paused={motionPaused}
                src={venuePhotos.vrArena}
                alt={galleryPhotos[3].alt[lang]}
                className="aspect-[2000/1116] rounded-2xl"
              />
            </div>
            <Reveal paused={motionPaused} className="lg:col-span-5 space-y-5">
              <h2
                className="font-display font-extrabold text-ink"
                style={{ fontSize: 'var(--text-3xl)' }}
              >
                {lang === 'en'
                  ? 'Shared virtual missions for up to 6 players'
                  : 'משימות וירטואליות משותפות עד 6 שחקנים'}
              </h2>
              <p className="text-base text-muted leading-relaxed">
                {lang === 'en'
                  ? 'Team up inside immersive virtual worlds for cooperative missions, head-to-head challenges, and fast 15-minute rounds built for ages 8 to 99.'
                  : 'מתחברים יחד לעולמות וירטואליים למשימות שיתופיות, אתגרי ראש בראש וסבבים מהירים של 15 דקות לגילאי 8 עד 99.'}
              </p>
              <Button variant="pine" onClick={() => onNavigate('vr-arena')}>
                <span>{lang === 'en' ? 'Explore VR Arena' : 'לזירת ה-VR'}</span>
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </Button>
            </Reveal>
          </div>
        </div>
      </SectionBand>

      {/* ===== 5. CLEAR RATES LEDGER & LIVE VISIT ESTIMATOR ===== */}
      <SectionBand tone="canvas">
        <div className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2 max-w-2xl">
              <h2
                className="font-display font-extrabold text-ink"
                style={{ fontSize: 'var(--text-3xl)' }}
              >
                {lang === 'en' ? 'Clear, neighborly pricing' : 'מחירים ברורים והוגנים'}
              </h2>
              <p className="text-base text-muted">
                {lang === 'en'
                  ? 'Every bowling price includes shoe rental. Soldiers get 30% off with valid IDF ID.'
                  : 'כל מחיר באולינג כולל השכרת נעליים. חיילים מקבלים 30% הנחה בהצגת חוגר.'}
              </p>
            </div>

            <Tabs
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
                <div
                  className="overflow-x-auto rounded-2xl bg-container"
                  role="region"
                  aria-label={lang === 'en' ? 'Activity prices' : 'מחירי פעילויות'}
                  tabIndex={0}
                >
                  <table className="w-full text-start border-collapse">
                    <caption className="visually-hidden">
                      {lang === 'en'
                        ? 'GO.Land opening activity price highlights'
                        : 'מחירי פתיחה עיקריים ב-GO.Land'}
                    </caption>
                    <thead>
                      <tr className="border-b border-hairline">
                        <th
                          scope="col"
                          className="px-6 py-4 text-start font-display text-sm font-bold text-ink"
                        >
                          {lang === 'en' ? 'Activity' : 'פעילות'}
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-4 text-end font-display text-sm font-bold text-ink"
                        >
                          {lang === 'en' ? 'Opening price' : 'מחיר פתיחה'}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {homePriceHighlights.map((row) => (
                        <tr
                          key={row.activity.en}
                          className="border-b border-hairline last:border-b-0"
                        >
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
                <Button variant="secondary" onClick={() => onNavigate('prices-hours')}>
                  <span>
                    {lang === 'en' ? 'See full Prices & Hours' : 'למחירון המלא ושעות הפתיחה'}
                  </span>
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </Button>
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
      </SectionBand>

      {/* ===== 6. EDITORIAL ASYMMETRIC GALLERY (ALL 6 REAL PHOTOS) ===== */}
      <SectionBand tone="dark">
        <div className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2
                className="font-display font-extrabold text-ink-inverse"
                style={{ fontSize: 'var(--text-3xl)' }}
              >
                {lang === 'en' ? 'Inside ' : 'הצצה אל '}
                <BrandOnDark />
              </h2>
              <p className="text-base text-ink-inverse-muted">
                {lang === 'en'
                  ? 'Open any photo full screen — use arrow keys to browse.'
                  : 'פתחו כל תמונה במסך מלא ועברו בין התמונות עם מקשי החצים.'}
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label={lang === 'en' ? 'Filter photos' : 'סינון תמונות'}
            >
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

          <div className="grid gap-5 sm:grid-cols-12">
            <AnimatePresence mode="popLayout">
              {filteredPhotos.map((photo, idx) => (
                <motion.button
                  key={photo.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                  onClick={() => setLightboxId(photo.id)}
                  className={`group relative overflow-hidden rounded-2xl bg-inverse-elev text-start focus-visible:outline-gold ${masonrySpan(idx)} ${
                    galleryFilter === 'all' && idx === 5
                      ? 'aspect-[2000/1116] lg:aspect-[21/8]'
                      : 'aspect-[2000/1116]'
                  }`}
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
                  <div className="absolute inset-0 bg-gradient-to-t from-inverse/90 via-inverse/25 to-transparent" />
                  <span className="absolute top-3 end-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-inverse/80 text-ink-inverse">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 space-y-1">
                    <p className="font-display text-base sm:text-lg font-bold text-ink-inverse">
                      {renderWithBrand(photo.title[lang], true)}
                    </p>
                    <p className="text-xs sm:text-sm text-ink-inverse-muted line-clamp-1">
                      {renderWithBrand(photo.caption[lang], true)}
                    </p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </SectionBand>

      {/* ===== 7. CELEBRATIONS & COMMUNITY LEDGER (ASYMMETRIC 7/5 — ZERO 3-CARD TRIO) ===== */}
      <SectionBand tone="pine">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* 7-col featured mezzanine party showcase */}
          <Reveal paused={motionPaused} className="lg:col-span-7 space-y-5">
            <div className="aspect-[2000/1116] overflow-hidden rounded-2xl bg-inverse">
              <img
                src={venuePhotos.birthdayMezzanine}
                alt={galleryPhotos[2].alt[lang]}
                width={2000}
                height={1116}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-lg">
                <h2
                  className="font-display font-extrabold text-gold"
                  style={{ fontSize: 'var(--text-3xl)' }}
                >
                  {lang === 'en' ? 'Birthdays & Bar Mitzvahs' : 'ימי הולדת ובר/בת מצווה'}
                </h2>
                <p className="text-base text-ink-inverse/90 tabular">
                  {lang === 'en'
                    ? 'Reserved mezzanine overlooking the lanes, bowling, VR, food, drinks & decor — from ₪2,000.'
                    : 'מרפסת שמורה מעל המסלולים, באולינג, VR, אוכל, שתייה וקישוטים — החל מ-₪2,000.'}
                </p>
              </div>
              <Button variant="ember" onClick={() => onNavigate('parties')}>
                <span>{lang === 'en' ? 'Party packages' : 'חבילות מסיבה'}</span>
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          {/* 5-col ruled community ledger */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-extrabold text-gold inline-flex items-center gap-2">
                <ShieldCheck className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span>{lang === 'en' ? 'Soldiers & IDF' : 'חיילים וצה״ל'}</span>
              </h3>
              <p className="text-base text-ink-inverse/90 tabular">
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

            <Hairline inverse />

            <div className="space-y-2">
              <h3 className="font-display text-2xl font-extrabold text-gold">
                {lang === 'en' ? 'Holiday Camps' : 'קייטנות חופשה'}
              </h3>
              <p className="text-base text-ink-inverse/90 tabular">
                {lang === 'en'
                  ? 'Sun–Thu 9:00 AM–12:00 PM · Summer (7 wks), Chanukah & pre-Pesach · Grades 3–10 · ₪400/child/week.'
                  : 'א׳–ה׳ 09:00–12:00 · קיץ (7 שבועות), חנוכה ולפני פסח · כיתות ג׳–י׳ · ₪400 לילד לשבוע.'}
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

            <Hairline inverse />

            <div className="space-y-2">
              <h3 className="font-display text-2xl font-extrabold text-gold">
                {lang === 'en' ? 'Built for the Golan' : 'נבנה למען הגולן'}
              </h3>
              <p className="text-base text-ink-inverse/90">
                {lang === 'en' ? (
                  <>
                    <BrandOnDark /> hires and buys locally and gives 10% of positive cash flow to
                    charity.
                  </>
                ) : (
                  <>
                    <BrandOnDark /> מעסיק וקונה מקומית ותורם 10% מתזרים המזומנים החיובי לצדקה.
                  </>
                )}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="pressable inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink-inverse hover:text-gold"
              >
                <span>{lang === 'en' ? 'Meet Alan & Chana' : 'הכירו את אלן וחנה'}</span>
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </SectionBand>

      {/* ===== 8. OPENING SUMMER 2028 SCOREBOARD COUNTDOWN & BIRTHDAY CLUB ===== */}
      <SectionBand tone="canvas" maxWidth="max-w-5xl">
        <CountdownBanner lang={lang} />
      </SectionBand>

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
