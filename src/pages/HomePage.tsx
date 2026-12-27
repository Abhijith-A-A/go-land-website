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
  PartyPopper,
  Phone,
  Sparkles,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { HeroLane } from '../components/HeroLane';
import { CountdownBanner } from '../components/CountdownBanner';
import { BrushDivider } from '../components/BrushDivider';
import {
  EASE_OUT,
  ParallaxFrame,
  Reveal,
  SegmentedControl,
  SplitButton,
  TiltCard,
} from '../components/MotionPrimitives';
import { DetailDrawer, type DrawerPayload } from '../components/DetailDrawer';
import { LightboxModal } from '../components/LightboxModal';
import { useToast } from '../components/ToastProvider';
import { homePriceHighlights, packages } from '../data/prices';
import { galleryPhotos, venuePhotos, type PhotoCategory } from '../data/photos';
import { siteConfig } from '../data/siteConfig';
import type { PageId } from '../data/nav';

interface HomePageProps {
  lang: 'en' | 'he';
  onNavigate: (page: PageId) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const reduce = useReducedMotion();
  const { showToast } = useToast();
  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], ['0%', '18%']);
  const heroTextY = useTransform(heroScroll, [0, 1], ['0%', '8%']);
  const heroScale = useTransform(heroScroll, [0, 1], [1.04, 1.14]);

  const [drawerItem, setDrawerItem] = useState<DrawerPayload | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [laserView, setLaserView] = useState<'saloon' | 'balcony'>('saloon');
  const [galleryFilter, setGalleryFilter] = useState<PhotoCategory>('all');
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [priceMode, setPriceMode] = useState<'standard' | 'bundles' | 'parties'>('standard');

  const toggleSave = (id: string, title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const already = savedIds.includes(id);
    const next = already ? savedIds.filter((s) => s !== id) : [...savedIds, id];
    setSavedIds(next);
    showToast({
      message: already
        ? lang === 'en'
          ? `Removed ${title} from your visit list`
          : `${title} הוסר מהרשימה`
        : lang === 'en'
          ? `Saved ${title} to your visit list`
          : `${title} נשמר לרשימת הביקור`,
      tone: 'success',
      actionLabel: lang === 'en' ? 'Undo' : 'בטל',
      onAction: () => setSavedIds(savedIds),
    });
  };

  const pillars: DrawerPayload[] = useMemo(
    () => [
      {
        id: 'bowling',
        pageId: 'bowling',
        badge: lang === 'en' ? '10 Modern Lanes' : '10 מסלולים מודרניים',
        title: lang === 'en' ? 'Bowling' : 'באולינג',
        subtitle: lang === 'en' ? 'Ten lanes. Every age. Shoes included.' : 'עשרה מסלולים. לכל גיל. כולל נעליים.',
        description:
          lang === 'en'
            ? 'Our ten modern lanes have electronic scoring, comfortable lane seating and balls for every age and skill level. Food and drinks come straight to your lane.'
            : 'עשרת המסלולים המודרניים שלנו כוללים ניקוד אלקטרוני, ישיבה נוחה וכדורים לכל גיל ורמה, עם אוכל ושתייה ישירות למסלול.',
        highlights:
          lang === 'en'
            ? [
                '3-Hour Power Play! Sun–Thu 1:00–4:00 PM (₪80)',
                'Bowling League Mon & Wed 7:00–10:00 PM (₪500/mo)',
                'Erev Shabbat Bowling! Family of 4 bundle (₪250)',
                'Punch card: bowl 10 games, the 11th is free',
              ]
            : [
                'פאוור פליי 3 שעות א׳–ה׳ 13:00–16:00 (₪80)',
                'ליגת באולינג שני ורביעי 19:00–22:00 (₪500 לחודש)',
                'באולינג ערב שבת! חבילה משפחתית (₪250)',
                'כרטיסייה: 10 משחקים וה-11 בחינם',
              ],
        priceTag: lang === 'en' ? '₪40 peak / ₪35 off-peak' : '₪40 שיא / ₪35 שפל',
        image: venuePhotos.bowlingLodge,
        imageAlt: galleryPhotos[0].alt[lang],
        accent: 'warm',
        ctaLabel: lang === 'en' ? 'Explore Bowling' : 'עמוד באולינג',
      },
      {
        id: 'vr-arena',
        pageId: 'vr-arena',
        badge: lang === 'en' ? 'Up to 6 Players' : 'עד 6 שחקנים',
        title: lang === 'en' ? 'VR Arena' : 'זירת VR',
        subtitle: lang === 'en' ? 'Step inside the game, together.' : 'נכנסים לתוך המשחק, ביחד.',
        description:
          lang === 'en'
            ? 'A shared virtual-reality game you play with your friends — immersive virtual worlds for cooperative missions, head-to-head battles and team adventures.'
            : 'משחק מציאות מדומה משותף שמשחקים עם חברים — משימות שיתופיות, קרבות ראש בראש והרפתקאות צוות.',
        highlights:
          lang === 'en'
            ? ['15-minute immersive missions', 'Up to 6 players at a time', 'Ages 8 to 99', '3-game pack: ₪110 per person']
            : ['משימות של 15 דקות', 'עד 6 שחקנים במקביל', 'גילאי 8 עד 99', 'חבילת 3 משחקים: ₪110 לאדם'],
        priceTag: lang === 'en' ? '₪45 per 15-min game' : '₪45 למשחק של 15 דקות',
        image: venuePhotos.vrArena,
        imageAlt: galleryPhotos[3].alt[lang],
        accent: 'vr',
        ctaLabel: lang === 'en' ? 'Explore VR Arena' : 'עמוד זירת VR',
      },
      {
        id: 'laser-tag',
        pageId: 'laser-tag',
        badge: lang === 'en' ? '2 Levels • 17+ Modes' : '2 קומות • 17+ מצבים',
        title: lang === 'en' ? 'Laser Tag' : 'לייזר טאג',
        subtitle: lang === 'en' ? 'Suit up. Team up. Light it up.' : 'מתלבשים. מתחברים. נדלקים.',
        description:
          lang === 'en'
            ? 'Two levels, real cover, and over 17 game modes including solo elimination, teams, capture the flag, zombies, vampires and commanders.'
            : 'שתי קומות, מחסות אמיתיים ויותר מ-17 מצבי משחק כולל סולו, קבוצות, תפוס את הדגל, זומבים, ערפדים ומפקדים.',
        highlights:
          lang === 'en'
            ? ['30-minute games, up to 24 players', 'Ages 6–99 • Minimum height 120 cm', '3-game pack: ₪110 per person', 'Great for birthdays, offices & IDF units']
            : ['משחקים של 30 דקות, עד 24 שחקנים', 'גילאי 6–99 • מינימום 120 ס״מ', 'חבילת 3 משחקים: ₪110 לאדם', 'מושלם לימי הולדת, חברות ויחידות צה״ל'],
        priceTag: lang === 'en' ? '₪45 per game / ₪110 for 3' : '₪45 למשחק / ₪110 ל-3',
        image: venuePhotos.laserTagSaloon,
        imageAlt: galleryPhotos[1].alt[lang],
        accent: 'laser',
        ctaLabel: lang === 'en' ? 'Explore Laser Tag' : 'עמוד לייזר טאג',
      },
      {
        id: 'food-bar',
        pageId: 'food-bar',
        badge: lang === 'en' ? 'Glatt Kosher' : 'גלאט כשר',
        title: lang === 'en' ? 'Food & Bar' : 'אוכל ובר',
        subtitle: lang === 'en' ? 'Kosher food made for sharing.' : 'אוכל כשר לחלוק ביחד.',
        description:
          lang === 'en'
            ? 'Our Glatt kosher meat kitchen (certified by Moatza Datit Golan) serves burgers, hot dogs, shnitzelonim and sides straight to your lane, plus beer and wine at the bar.'
            : 'המטבח הבשרי הגלאט כשר שלנו (בהשגחת המועצה הדתית גולן) מגיש המבורגרים, נקניקיות, שניצלונים ותוספות ישירות למסלול, ובר בירה ויין.',
        highlights:
          lang === 'en'
            ? ['Hamburger 200g (₪55) / Meal (₪60)', 'Hot dog with fries or onion rings (₪35)', 'Shnitzelonim meal (₪45)', 'Beer & wine at the bar (₪28–33)']
            : ['המבורגר 200 גרם (₪55) / ארוחה (₪60)', 'נקניקייה עם צ׳יפס/טבעות בצל (₪35)', 'שניצלונים עם צ׳יפס/טבעות בצל (₪45)', 'בירה ויין בבר (₪28–33)'],
        priceTag: lang === 'en' ? 'Snacks from ₪10' : 'נשנושים החל מ-₪10',
        image: venuePhotos.birthdayMezzanine,
        imageAlt: galleryPhotos[2].alt[lang],
        accent: 'olive',
        ctaLabel: lang === 'en' ? 'See Full Menu' : 'לתפריט המלא',
      },
    ],
    [lang]
  );

  const filteredGallery = useMemo(
    () =>
      galleryFilter === 'all'
        ? galleryPhotos
        : galleryPhotos.filter((p) => p.category === galleryFilter),
    [galleryFilter]
  );

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* ===== 1. FULL-BLEED PARALLAX HERO ===== */}
      <section
        ref={heroRef}
        className="relative -mx-4 -mt-4 sm:-mx-8 sm:-mt-8 lg:-mx-10 lg:-mt-10 overflow-hidden rounded-t-[28px] sm:rounded-t-[34px] min-h-[540px] sm:min-h-[600px] flex items-end bg-[#1F1711]"
      >
        <motion.img
          src={venuePhotos.bowlingLodge}
          alt={galleryPhotos[0].alt[lang]}
          style={reduce ? undefined : { y: heroImgY, scale: heroScale }}
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />

        <motion.div
          style={reduce ? undefined : { y: heroTextY }}
          className="relative z-10 w-full px-5 pb-8 pt-24 sm:px-10 sm:pb-12 flex flex-col gap-5"
        >
          {/* Eyebrow + static badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1F1B17]/75 border border-[#D9A441]/45 px-3.5 py-1 text-xs font-bold text-[#D9A441] backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Opening Summer, 2028' : 'פותחים בקיץ 2028'}
            </span>
            <span className="inline-flex rounded-full bg-[#2E4D36]/90 px-3 py-1 text-xs font-bold text-[#F7F1E5]">
              {lang === 'en' ? 'Delek Mall, Katzrin' : 'קניון דלק, קצרין'}
            </span>
            <span className="inline-flex rounded-full bg-[#F7F1E5]/15 border border-[#F7F1E5]/25 px-3 py-1 text-xs font-semibold text-[#F7F1E5] backdrop-blur-xs">
              {lang === 'en' ? 'Glatt Kosher' : 'גלאט כשר'}
            </span>
          </div>

          <div className="max-w-2xl space-y-2.5">
            <p className="font-script text-3xl sm:text-4xl text-[#F5CB6E] leading-none">
              {lang === 'en' ? 'Where Golanis Get Together' : 'איפה הגולנים נפגשים'}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.03] text-[#F7F1E5]">
              <span className="brand-lock text-[#F7F1E5]">
                GO<span className="text-[#D9A441]">.</span>Land
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#F7F1E5]/90 leading-relaxed max-w-xl">
              {lang === 'en'
                ? 'Ten bowling lanes, multiplayer VR, two-level laser tag and a Glatt kosher kitchen — all under one warm roof in Katzrin.'
                : 'עשרה מסלולי באולינג, זירת VR, לייזר טאג דו-קומתי ומטבח בשרי גלאט כשר — הכל תחת קורת גג חמה אחת בקצרין.'}
            </p>
          </div>

          {/* Primary Actions: SplitButton + Secondary */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <SplitButton
              primaryLabel={lang === 'en' ? 'Book a Party' : 'הזמנת מסיבה'}
              primaryIcon={<PartyPopper className="h-4 w-4" />}
              onPrimary={() => onNavigate('parties')}
              ariaMoreLabel={lang === 'en' ? 'More booking options' : 'אפשרויות הזמנה נוספות'}
              menuItems={[
                {
                  label: lang === 'en' ? 'Plan a Group Event' : 'תכנון אירוע קבוצה',
                  icon: <Users className="h-4 w-4 text-[#2E4D36]" />,
                  onClick: () => onNavigate('groups-events'),
                },
                {
                  label: lang === 'en' ? 'Message on WhatsApp' : 'הודעה בוואטסאפ',
                  icon: <MessageCircle className="h-4 w-4 text-[#2E4D36]" />,
                  onClick: () => window.open(siteConfig.contact.whatsappHref, '_blank', 'noreferrer'),
                },
                {
                  label: lang === 'en' ? 'Call +972-58-497-6543' : 'חייגו +972-58-497-6543',
                  icon: <Phone className="h-4 w-4 text-[#C86D2D]" />,
                  onClick: () => {
                    window.location.href = siteConfig.contact.phoneHref;
                  },
                },
              ]}
            />

            <button
              type="button"
              onClick={() => onNavigate('prices-hours')}
              className="pressable inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#F7F1E5]/16 border border-[#F7F1E5]/30 px-5 text-sm font-bold text-[#F7F1E5] backdrop-blur-sm hover:bg-[#F7F1E5]/26"
            >
              <Clock className="h-4 w-4 text-[#D9A441]" />
              <span>{lang === 'en' ? 'See Prices & Hours' : 'מחירים ושעות'}</span>
            </button>
          </div>

          {/* Edge-faded mobile quick jump chip strip */}
          <div className="no-scrollbar edge-fade -mx-2 px-2 flex gap-2 overflow-x-auto pt-1 snap-x">
            {[
              { id: 'bowling' as PageId, label: lang === 'en' ? 'Bowling' : 'באולינג' },
              { id: 'vr-arena' as PageId, label: lang === 'en' ? 'VR Arena' : 'זירת VR' },
              { id: 'laser-tag' as PageId, label: lang === 'en' ? 'Laser Tag' : 'לייזר טאג' },
              { id: 'food-bar' as PageId, label: lang === 'en' ? 'Menu & Bar' : 'תפריט ובר', icon: true },
              { id: 'soldiers' as PageId, label: lang === 'en' ? 'IDF 30% Off' : 'חיילים 30% הנחה' },
              { id: 'camps' as PageId, label: lang === 'en' ? 'Camps' : 'קייטנות' },
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => onNavigate(chip.id)}
                className="pressable snap-start shrink-0 inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#1F1B17]/65 border border-[#F7F1E5]/20 px-4 text-xs font-bold text-[#F7F1E5] backdrop-blur-xs hover:bg-[#2E4D36]"
              >
                {chip.icon && <UtensilsCrossed className="h-3.5 w-3.5 text-[#D9A441]" />}
                {chip.label}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== 2. EDGE-FADED KINETIC MARQUEE ===== */}
      <div
        className="marquee-wrapper edge-fade overflow-hidden -mx-4 sm:mx-0 sm:rounded-full bg-[#1F1B17] border-y sm:border border-[#D9A441]/30 py-3.5 text-[#F7F1E5]"
        dir="ltr"
        aria-hidden="true"
      >
        <div className="marquee-track font-display text-xs sm:text-sm font-extrabold tracking-[0.18em] uppercase">
          {Array.from({ length: 2 }).map((_, copyIdx) => (
            <div key={copyIdx} className="flex items-center gap-7 px-3.5">
              <span>10 Bowling Lanes</span>
              <span className="text-[#D9A441]">•</span>
              <span>6-Player VR Arena</span>
              <span className="text-[#38BDF8]">•</span>
              <span>2-Level Laser Tag</span>
              <span className="text-[#A855F7]">•</span>
              <span>Glatt Kosher Kitchen</span>
              <span className="text-[#6EE7B7]">•</span>
              <span>Birthdays &amp; Bar Mitzvahs</span>
              <span className="text-[#C86D2D]">•</span>
              <span>IDF 30% Off</span>
              <span className="text-[#D9A441]">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Intro neighborly copy */}
      <Reveal className="max-w-3xl mx-auto text-center space-y-3">
        <p className="text-base sm:text-lg text-[#2B231D] leading-relaxed">
          {lang === 'en'
            ? "Bring the kids on a weekday afternoon. Meet your friends on a Saturday night. Celebrate a birthday or a bar mitzvah without driving to Tiberias. Bring your team, your class or your unit. Whoever you're with, there's something here for every one of them."
            : 'הביאו את הילדים אחר הצהריים. היפגשו עם חברים במוצאי שבת. חגגו יום הולדת או בר מצווה בלי לנסוע לטבריה. הביאו את הצוות, הכיתה או היחידה.'}
        </p>
        {savedIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#2E4D36] px-4 py-1.5 text-xs font-bold text-[#F7F1E5]"
          >
            <Heart className="h-3.5 w-3.5 fill-[#D9A441] text-[#D9A441]" />
            <span>
              {lang === 'en'
                ? `${savedIds.length} saved to your visit plan`
                : `${savedIds.length} נשמרו לתוכנית הביקור`}
            </span>
          </motion.div>
        )}
      </Reveal>

      {/* ===== 3. BENTO GRID: Four Activity Pillars ===== */}
      <section className="space-y-5">
        <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
              {lang === 'en' ? 'Pick a lane.' : 'בחרו פעילות.'}
            </h2>
            <p className="mt-1 text-base text-[#655548]">
              {lang === 'en'
                ? 'All of them are inside the same warm building, with the same great food.'
                : 'כולן נמצאות באותו מבנה חם ומזמין, עם אותו אוכל מעולה.'}
            </p>
          </div>
          <span className="text-xs font-bold text-[#655548]">
            {lang === 'en' ? 'Tap any card to preview details →' : 'לחצו על כרטיס לתצוגה מהירה ←'}
          </span>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-6 auto-rows-[270px] md:grid-rows-[270px_270px_220px]">
          {pillars.map((p, idx) => {
            const isHeroBento = idx === 0;
            const spanClass = isHeroBento
              ? 'md:col-span-4 md:row-span-2 h-full'
              : idx === 1
                ? 'md:col-span-2 h-full'
                : idx === 2
                  ? 'md:col-span-2 h-full'
                  : 'md:col-span-6 h-full';
            const glow =
              p.accent === 'vr'
                ? 'rgba(56, 189, 248, 0.28)'
                : p.accent === 'laser'
                  ? 'rgba(168, 85, 247, 0.28)'
                  : p.accent === 'olive'
                    ? 'rgba(110, 231, 183, 0.22)'
                    : 'rgba(217, 164, 65, 0.28)';
            const ring =
              p.accent === 'vr'
                ? 'border-[#38BDF8]/45'
                : p.accent === 'laser'
                  ? 'border-[#A855F7]/45'
                  : 'border-[#5A3D28]/14';
            const saved = savedIds.includes(p.id);

            return (
              <Reveal key={p.id} delay={idx * 65} className={spanClass}>
                <TiltCard
                  glowColor={glow}
                  onClick={() => setDrawerItem(p)}
                  className={`group h-full w-full rounded-[26px] border ${ring} bg-[#1F1B17] text-[#F7F1E5] flex flex-col justify-end`}
                >
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="card-scrim absolute inset-0" />

                  {/* Top badge + optimistic save heart */}
                  <div className="absolute top-3.5 start-3.5 end-3.5 z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-[#1F1B17]/80 border border-[#F7F1E5]/18 px-3 py-1 text-[11px] font-bold text-[#F5CB6E] backdrop-blur-xs">
                      {p.badge}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => toggleSave(p.id, p.title, e)}
                      aria-label={saved ? `Remove ${p.title} from list` : `Save ${p.title} to list`}
                      className="pressable inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1F1B17]/75 border border-[#F7F1E5]/20 text-[#F7F1E5] backdrop-blur-xs hover:bg-[#1F1B17]"
                    >
                      <Heart
                        className={`h-4 w-4 transition-transform ${
                          saved ? 'scale-110 fill-[#C86D2D] text-[#C86D2D]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Bottom card text */}
                  <div className="relative z-10 p-5 sm:p-6 flex flex-col gap-1.5">
                    <h3
                      className={`font-display font-extrabold text-[#F7F1E5] ${
                        isHeroBento ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'
                      }`}
                    >
                      {p.title}
                    </h3>
                    <p
                      className={`text-sm text-[#F7F1E5]/85 ${
                        isHeroBento ? 'max-w-lg line-clamp-3' : 'line-clamp-2'
                      }`}
                    >
                      {p.description}
                    </p>
                    <div className="pt-1 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#D9A441]">{p.priceTag}</span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#F7F1E5]">
                        <span>{lang === 'en' ? 'Quick view' : 'תצוגה מהירה'}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      <BrushDivider />

      {/* ===== 4. INTERACTIVE PLAYABLE BOWLING LANE ===== */}
      <Reveal className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {lang === 'en' ? 'Warm up your swing' : 'חממו את הזריקה'}
            </h2>
            <p className="text-sm sm:text-base text-[#655548]">
              {lang === 'en'
                ? 'Pick left hook, sweet spot, or right hook — then click the lane to roll.'
                : 'בחרו זווית ולחצו על המסלול כדי לגלגל.'}
            </p>
          </div>
        </div>
        <HeroLane lang={lang} />
      </Reveal>

      <BrushDivider />

      {/* ===== 5. ZIGZAG FEATURE WALKTHROUGH (Real Photos + Parallax) ===== */}
      <section className="space-y-10 sm:space-y-14">
        {/* Zigzag 1: Laser Tag (Interactive Crossfade Saloon / Balcony) */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
          <Reveal className="space-y-3">
            <ParallaxFrame
              src={laserView === 'saloon' ? venuePhotos.laserTagSaloon : venuePhotos.laserTagBalcony}
              alt={galleryPhotos[laserView === 'saloon' ? 1 : 4].alt[lang]}
              className="aspect-[16/10] rounded-[26px] border-2 border-[#A855F7]/45 elev-2"
            >
              <div className="absolute bottom-3 start-3 end-3 flex justify-center">
                <div className="inline-flex rounded-full bg-[#1F1B17]/82 p-1 backdrop-blur-md border border-[#F7F1E5]/20">
                  {(
                    [
                      { id: 'saloon', label: lang === 'en' ? 'Saloon Street' : 'רחוב הסלון' },
                      { id: 'balcony', label: lang === 'en' ? 'Upper Balcony' : 'מרפסת עליונה' },
                    ] as const
                  ).map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setLaserView(v.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                        laserView === v.id ? 'bg-[#A855F7] text-white' : 'text-[#F7F1E5]/80'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>
            </ParallaxFrame>
          </Reveal>

          <Reveal delay={80} className="space-y-3.5 lg:px-4">
            <p className="font-script text-2xl text-[#7E22CE]">
              {lang === 'en' ? 'Suit up. Team up. Light it up.' : 'מתלבשים. מתחברים. נדלקים.'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {lang === 'en' ? 'Two levels, real cover, 17+ modes' : 'שתי קומות, מחסות אמיתיים, 17+ מצבים'}
            </h2>
            <p className="text-base text-[#2B231D] leading-relaxed">
              {lang === 'en'
                ? 'Professional vests, phasers and electronic scoring for ages 6 to 99 (min height 120 cm). Up to 24 players per game — no more driving an hour to play.'
                : 'אפודים מקצועיים, רובי לייזר וניקוד אלקטרוני לגילאי 6–99 (מינימום 120 ס״מ). עד 24 שחקנים במשחק.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('laser-tag')}
              className="pressable inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#2E4D36] px-5 text-sm font-bold text-[#F7F1E5]"
            >
              <span>{lang === 'en' ? 'Explore Laser Tag' : 'לזירת הלייזר טאג'}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </Reveal>
        </div>

        {/* Zigzag 2: VR Arena (image right on desktop, image top on mobile) */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
          <Reveal className="lg:order-2">
            <ParallaxFrame
              src={venuePhotos.vrArena}
              alt={galleryPhotos[3].alt[lang]}
              className="aspect-[16/10] rounded-[26px] border-2 border-[#38BDF8]/45 elev-2"
            />
          </Reveal>

          <Reveal delay={80} className="space-y-3.5 lg:order-1 lg:px-4">
            <p className="font-script text-2xl text-[#0284C7]">
              {lang === 'en' ? 'Step inside the game, together.' : 'נכנסים לתוך המשחק, ביחד.'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {lang === 'en' ? '6-player multiplayer VR worlds' : 'עולמות VR מרובי משתתפים'}
            </h2>
            <p className="text-base text-[#2B231D] leading-relaxed">
              {lang === 'en'
                ? "Cooperative missions, head-to-head battles and team adventures. It's as social as bowling and as cinematic as a blockbuster. Games are 15 minutes for ages 8 to 99."
                : 'משימות שיתופיות, קרבות ראש בראש והרפתקאות צוות. חברתי כמו באולינג וקולנועי כמו שובר קופות. משחקים של 15 דקות לגילאי 8–99.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('vr-arena')}
              className="pressable inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#2E4D36] px-5 text-sm font-bold text-[#F7F1E5]"
            >
              <span>{lang === 'en' ? 'Explore VR Arena' : 'לזירת ה-VR'}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </Reveal>
        </div>

        {/* Zigzag 3: Party Mezzanine */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <ParallaxFrame
              src={venuePhotos.birthdayMezzanine}
              alt={galleryPhotos[2].alt[lang]}
              className="aspect-[16/10] rounded-[26px] border border-[#5A3D28]/20 elev-2"
            />
          </Reveal>

          <Reveal delay={80} className="space-y-3.5 lg:px-4">
            <p className="font-script text-2xl text-[#C86D2D]">
              {lang === 'en' ? "The party they'll talk about all year." : 'המסיבה שידברו עליה כל השנה.'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {lang === 'en' ? 'You bring the cake. We handle the rest.' : 'אתם מביאים את העוגה. אנחנו דואגים לכל השאר.'}
            </h2>
            <p className="text-base text-[#2B231D] leading-relaxed">
              {lang === 'en'
                ? 'Birthday Party (2 hours, up to 20 children, ₪2,000) and Bar Mitzvah Party (5 hours, up to 50 children, ₪6,000) in your own reserved party area.'
                : 'יום הולדת (שעתיים, עד 20 ילדים, ₪2,000) ובר מצווה (5 שעות, עד 50 ילדים, ₪6,000) במתחם אירועים שמור.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('parties')}
              className="pressable inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
            >
              <span>{lang === 'en' ? 'Book a Party' : 'הזמנת מסיבה'}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </Reveal>
        </div>
      </section>

      <BrushDivider />

      {/* ===== 6. MASONRY GALLERY (ALL 6 REAL PHOTOS + CHIPS + LIGHTBOX) ===== */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {lang === 'en' ? 'Inside the lodge' : 'הצצה מבפנים'}
            </h2>
            <p className="text-sm sm:text-base text-[#655548]">
              {lang === 'en'
                ? 'Timber beams, stone walls, golden light — tap any photo to expand.'
                : 'קורות עץ, קירות אבן ואור חם — לחצו להגדלה.'}
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter gallery photos">
            {(
              [
                { id: 'all', label: lang === 'en' ? 'All' : 'הכל' },
                { id: 'bowling', label: lang === 'en' ? 'Bowling' : 'באולינג' },
                { id: 'laser-tag', label: lang === 'en' ? 'Laser Tag' : 'לייזר טאג' },
                { id: 'vr', label: lang === 'en' ? 'VR' : 'VR' },
                { id: 'parties', label: lang === 'en' ? 'Parties' : 'מסיבות' },
              ] as { id: PhotoCategory; label: string }[]
            ).map((chip) => {
              const active = galleryFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setGalleryFilter(chip.id)}
                  className={`pressable min-h-[36px] rounded-full px-3.5 text-xs font-bold border transition-colors ${
                    active
                      ? 'bg-[#1F1B17] text-[#F7F1E5] border-[#1F1B17]'
                      : 'bg-[#EDE2CE] text-[#2B231D] border-[#5A3D28]/15 hover:bg-[#E2D2B5]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="masonry-grid">
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((photo, idx) => (
              <motion.figure
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28, delay: idx * 0.04, ease: EASE_OUT }}
                onClick={() => setLightboxId(photo.id)}
                className="masonry-item group relative overflow-hidden rounded-[22px] hairline-card bg-[#1F1B17] cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.alt[lang]}
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="card-scrim absolute inset-0 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200" />
                <div className="absolute top-3 end-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1F1B17]/75 text-[#F7F1E5] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="h-3.5 w-3.5" />
                </div>
                <figcaption className="absolute bottom-0 start-0 end-0 p-4 text-[#F7F1E5] opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                  <p className="font-display text-sm font-bold">{photo.title[lang]}</p>
                  <p className="text-xs text-[#F7F1E5]/80 line-clamp-2">{photo.caption[lang]}</p>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>
      </section>

      <BrushDivider />

      {/* ===== 7. INTERACTIVE PRICING PREVIEW (Segmented Control + Crossfade) ===== */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {lang === 'en' ? 'No surprises at the door' : 'בלי הפתעות בכניסה'}
            </h2>
            <p className="mt-1 text-base text-[#655548]">
              {lang === 'en'
                ? 'Everything you can book on the day, with shoes, scoring and service included.'
                : 'הכל כולל נעליים, מערכת ניקוד ושירות.'}
            </p>
          </div>

          <SegmentedControl
            layoutId="homePricingToggle"
            value={priceMode}
            onChange={setPriceMode}
            options={[
              { value: 'standard', label: lang === 'en' ? 'Games' : 'משחקים' },
              { value: 'bundles', label: lang === 'en' ? 'Deals' : 'מבצעים' },
              { value: 'parties', label: lang === 'en' ? 'Parties' : 'מסיבות' },
            ]}
          />
        </div>

        <AnimatePresence mode="wait">
          {priceMode === 'standard' && (
            <motion.div
              key="std"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="rounded-[24px] overflow-hidden hairline-card bg-[#EDE2CE]"
            >
              {homePriceHighlights.map((row, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-5 py-4 ${
                    idx > 0 ? 'border-t border-[#5A3D28]/12' : ''
                  }`}
                >
                  <span className="font-semibold text-sm sm:text-base text-[#1F1B17]">
                    {row.activity[lang]}
                  </span>
                  <span className="font-display font-bold text-sm sm:text-base text-[#2E4D36]">
                    {row.detail[lang]}
                  </span>
                </div>
              ))}
            </motion.div>
          )}

          {priceMode === 'bundles' && (
            <motion.div
              key="bnd"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="grid gap-3 sm:grid-cols-2"
            >
              <div className="rounded-[22px] hairline-card bg-[#EDE2CE] p-5 space-y-1">
                <h3 className="font-display text-lg font-bold">
                  {lang === 'en' ? '3-Hour Power Play!' : 'פאוור פליי 3 שעות!'}
                </h3>
                <p className="text-sm text-[#655548]">
                  {lang === 'en' ? 'Sun–Thu, 1:00–4:00 PM • Unlimited bowling' : 'א׳–ה׳ 13:00–16:00 • ללא הגבלה'}
                </p>
                <p className="font-display text-xl font-extrabold text-[#C86D2D]">₪80</p>
              </div>
              <div className="rounded-[22px] hairline-card bg-[#EDE2CE] p-5 space-y-1">
                <h3 className="font-display text-lg font-bold">
                  {lang === 'en' ? 'Erev Shabbat Bowling!' : 'באולינג ערב שבת!'}
                </h3>
                <p className="text-sm text-[#655548]">
                  {lang === 'en' ? 'Family of 4: bowling + 2 burgers + 2 hot dogs' : 'משפחה של 4: משחק + 2 המבורגרים + 2 נקניקיות'}
                </p>
                <p className="font-display text-xl font-extrabold text-[#C86D2D]">₪250</p>
              </div>
            </motion.div>
          )}

          {priceMode === 'parties' && (
            <motion.div
              key="pty"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="grid gap-3 sm:grid-cols-2"
            >
              <div className="rounded-[22px] hairline-card bg-[#EDE2CE] p-5 space-y-1">
                <h3 className="font-display text-lg font-bold">
                  {lang === 'en' ? 'Birthday Party' : 'יום הולדת'}
                </h3>
                <p className="text-sm text-[#655548]">
                  {lang === 'en' ? '2 hours • Up to 20 children • Laser tag +₪700' : 'שעתיים • עד 20 ילדים • לייזר טאג +₪700'}
                </p>
                <p className="font-display text-xl font-extrabold text-[#C86D2D]">
                  {packages.birthday.price}
                </p>
              </div>
              <div className="rounded-[22px] hairline-card bg-[#EDE2CE] p-5 space-y-1">
                <h3 className="font-display text-lg font-bold">
                  {lang === 'en' ? 'Bar Mitzvah Party' : 'בר / בת מצווה'}
                </h3>
                <p className="text-sm text-[#655548]">
                  {lang === 'en' ? '5 hours • Up to 50 children • Laser tag +₪1,750' : '5 שעות • עד 50 ילדים • לייזר טאג +₪1,750'}
                </p>
                <p className="font-display text-xl font-extrabold text-[#C86D2D]">
                  {packages.barMitzvah.price}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('parties')}
            className="pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
          >
            {lang === 'en' ? 'Book a Party' : 'הזמנת מסיבה'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('groups-events')}
            className="pressable min-h-[46px] rounded-full bg-[#2E4D36] px-6 text-sm font-bold text-[#F7F1E5]"
          >
            {lang === 'en' ? 'Plan an Event' : 'תכנון אירוע'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('prices-hours')}
            className="pressable min-h-[46px] rounded-full hairline-card bg-[#F7F1E5] px-6 text-sm font-bold text-[#1F1B17]"
          >
            {lang === 'en' ? 'See Prices & Hours' : 'מחירים ושעות'}
          </button>
        </div>
      </section>

      {/* ===== 8. OPENING SUMMER 2028 BANNER ===== */}
      <Reveal>
        <CountdownBanner lang={lang} />
      </Reveal>

      {/* Quick-View Slide-Over Drawer (Desktop) / Bottom Sheet (Mobile) */}
      <DetailDrawer
        item={drawerItem}
        onClose={() => setDrawerItem(null)}
        lang={lang}
        onNavigate={onNavigate}
      />

      {/* Masonry Gallery Lightbox Modal */}
      <LightboxModal
        photos={filteredGallery}
        activeId={lightboxId}
        onSelect={setLightboxId}
        lang={lang}
      />
    </div>
  );
}
