import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, RotateCcw } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EASE_OUT, ParallaxPhoto, Reveal, SPRING_PLAYFUL, SPRING_UI } from '../components/MotionPrimitives';
import { galleryPhotos, venuePhotos } from '../data/photos';
import type { PageId } from '../data/nav';

interface PageProps {
  lang: 'en' | 'he';
  motionPaused: boolean;
  onNavigate: (page: PageId) => void;
}

export function BowlingPage({ lang, motionPaused, onNavigate }: PageProps) {
  const [stamps, setStamps] = useState(4);

  return (
    <div className="bg-canvas py-10 sm:py-14 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <Breadcrumbs
          lang={lang}
          currentLabel={lang === 'en' ? 'Bowling' : 'באולינג'}
          onNavigate={onNavigate}
        />

        <div className="max-w-2xl space-y-4">
          <h1
            id="page-heading"
            tabIndex={-1}
            className="font-display font-extrabold text-ink"
            style={{ fontSize: 'var(--text-hero)' }}
          >
            {lang === 'en' ? 'Bowling' : 'באולינג'}
          </h1>
          <p className="accent-script text-2xl text-ember-text">
            {lang === 'en'
              ? 'Ten lanes. Every age. Shoes included.'
              : 'עשרה מסלולים. לכל גיל. כולל נעליים.'}
          </p>
          <p className="text-lg text-muted leading-relaxed">
            {lang === 'en'
              ? 'Our ten modern lanes have electronic scoring, comfortable lane seating, and balls for every age and skill level — from first-timers to league regulars. Shoe rental is included in every price, and food and drinks come straight to your lane.'
              : 'עשרת המסלולים המודרניים שלנו כוללים ניקוד אלקטרוני, ישיבה נוחה וכדורים לכל גיל ורמה. השכרת נעליים כלולה בכל מחיר, והאוכל והשתייה מגיעים ישירות למסלול.'}
          </p>
        </div>

        <ParallaxPhoto
          paused={motionPaused}
          priority
          src={venuePhotos.bowlingLodge}
          alt={galleryPhotos[0].alt[lang]}
          className="aspect-[2000/1116] rounded-2xl"
        />

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal paused={motionPaused} className="rounded-2xl bg-container p-6 space-y-2">
            <h2 className="font-display text-2xl font-bold text-ink">
              {lang === 'en' ? '3-Hour Power Play!' : 'פאוור פליי 3 שעות!'}
            </h2>
            <p className="text-base text-muted leading-relaxed">
              {lang === 'en'
                ? 'Unlimited bowling Sunday to Thursday, 1:00 to 4:00 PM, for ₪80 per person. Perfect for retirees, parents with little ones, students, and anyone working from home. (Not available during summer or school holidays.)'
                : 'באולינג ללא הגבלה א׳–ה׳, 13:00–16:00, ב-₪80 לאדם. מושלם לגמלאים, הורים עם קטנטנים, סטודנטים ועובדים מהבית. (לא זמין בקיץ ובחופשות בית ספר.)'}
            </p>
          </Reveal>

          <Reveal delay={60} paused={motionPaused} className="rounded-2xl bg-container p-6 space-y-2">
            <h2 className="font-display text-2xl font-bold text-ink">
              {lang === 'en' ? 'Bowling League' : 'ליגת באולינג'}
            </h2>
            <p className="text-base text-muted leading-relaxed">
              {lang === 'en'
                ? 'Mondays and Wednesdays, 7:00 to 10:00 PM. Unlimited league bowling for ₪500 a month.'
                : 'ימי שני ורביעי, 19:00–22:00. באולינג ליגה ללא הגבלה ב-₪500 לחודש.'}
            </p>
          </Reveal>

          <Reveal delay={90} paused={motionPaused} className="rounded-2xl bg-container p-6 space-y-2">
            <h2 className="font-display text-2xl font-bold text-ink">
              {lang === 'en' ? 'Erev Shabbat Bowling!' : 'באולינג ערב שבת!'}
            </h2>
            <p className="text-base text-muted leading-relaxed">
              {lang === 'en'
                ? 'Summer Fridays: a family of four gets one game of bowling, two hamburgers, and two hot dogs for ₪250.'
                : 'שישי בקיץ: משפחה של ארבעה מקבלת משחק באולינג אחד, שני המבורגרים ושתי נקניקיות ב-₪250.'}
            </p>
          </Reveal>

          {/* Interactive Punch Card */}
          <Reveal delay={120} paused={motionPaused} className="surface-pine-band rounded-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold text-ink-inverse">
                  {lang === 'en' ? 'Punch card' : 'כרטיסייה'}
                </h2>
                <p className="text-sm text-ink-inverse/85">
                  {lang === 'en'
                    ? 'Bowl 10 games, the 11th is free. Tap stamps to preview.'
                    : 'שחקו 10 משחקים, ה-11 בחינם. לחצו על החותמות להדגמה.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStamps(0)}
                aria-label={lang === 'en' ? 'Reset punch card' : 'איפוס כרטיסייה'}
                className="pressable inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pine-deep text-ink-inverse hover:bg-inverse"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-6 gap-2">
              {Array.from({ length: 11 }).map((_, i) => {
                const isFree = i === 10;
                const filled = isFree ? stamps >= 10 : i < stamps;
                return (
                  <motion.button
                    key={i}
                    type="button"
                    aria-label={
                      isFree
                        ? lang === 'en' ? 'Free 11th game slot' : 'משחק 11 בחינם'
                        : lang === 'en' ? `Mark game ${i + 1}` : `סמן משחק ${i + 1}`
                    }
                    aria-pressed={filled}
                    whileTap={motionPaused ? undefined : { scale: 0.92 }}
                    transition={SPRING_PLAYFUL}
                    onClick={() => setStamps(isFree ? 10 : i + 1)}
                    className={`min-h-11 aspect-square rounded-full flex items-center justify-center text-xs font-extrabold border tabular transition-colors ${
                      filled
                        ? isFree
                          ? 'bg-gold text-inverse border-gold'
                          : 'bg-ember text-white border-gold'
                        : 'bg-pine-deep text-ink-inverse/75 border-hairline-inverse'
                    }`}
                  >
                    {filled ? (
                      isFree ? (
                        lang === 'en' ? 'FREE' : 'חינם'
                      ) : (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      )
                    ) : isFree ? (
                      '11'
                    ) : (
                      i + 1
                    )}
                  </motion.button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('prices-hours')}
          className="pressable inline-flex min-h-12 items-center rounded-full bg-ember px-6 text-sm font-bold text-white hover:bg-ember-hover"
        >
          {lang === 'en' ? 'See Prices & Hours' : 'מחירים ושעות'}
        </button>
      </div>
    </div>
  );
}

export function VRArenaPage({ lang, motionPaused, onNavigate }: PageProps) {
  return (
    <div className="bg-canvas py-10 sm:py-14 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <Breadcrumbs
          lang={lang}
          currentLabel={lang === 'en' ? 'VR Arena' : 'זירת VR'}
          onNavigate={onNavigate}
        />

        <div className="max-w-2xl space-y-4">
          <h1
            id="page-heading"
            tabIndex={-1}
            className="font-display font-extrabold text-ink"
            style={{ fontSize: 'var(--text-hero)' }}
          >
            {lang === 'en' ? 'VR Arena' : 'זירת VR'}
          </h1>
          <p className="accent-script text-2xl text-vr">
            {lang === 'en' ? 'Step inside the game, together.' : 'נכנסים לתוך המשחק, ביחד.'}
          </p>
          <p className="text-lg text-muted leading-relaxed">
            {lang === 'en'
              ? 'Our 6-player VR arena brings you and your friends into immersive virtual worlds for cooperative missions, head-to-head battles, and shared team adventures.'
              : 'זירת ה-VR שלנו ל-6 שחקנים מביאה אתכם ואת החברים לעולמות וירטואליים למשימות שיתופיות, קרבות ראש בראש והרפתקאות צוות.'}
          </p>
        </div>

        <ParallaxPhoto
          paused={motionPaused}
          priority
          src={venuePhotos.vrArena}
          alt={galleryPhotos[3].alt[lang]}
          className="aspect-[2000/1116] rounded-2xl"
        />

        <div className="grid gap-4 sm:grid-cols-3 rounded-2xl bg-container p-6">
          <div className="space-y-1">
            <p className="text-xs font-bold text-muted">{lang === 'en' ? 'Duration' : 'משך משחק'}</p>
            <p className="font-display text-2xl font-extrabold text-ink">
              {lang === 'en' ? '15 minutes' : '15 דקות'}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-bold text-muted">{lang === 'en' ? 'Players' : 'כמות שחקנים'}</p>
            <p className="font-display text-2xl font-extrabold text-ink">
              {lang === 'en' ? 'Up to 6 players' : 'עד 6 שחקנים'}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-bold text-muted">{lang === 'en' ? 'Age range' : 'טווח גילאים'}</p>
            <p className="font-display text-2xl font-extrabold text-ink">
              {lang === 'en' ? 'Ages 8–99' : 'גילאי 8–99'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="pressable inline-flex min-h-12 items-center rounded-full bg-ember px-6 text-sm font-bold text-white hover:bg-ember-hover"
          >
            {lang === 'en' ? 'Book a session' : 'הזמנת סשן'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('parties')}
            className="pressable inline-flex min-h-12 items-center rounded-full bg-pine px-6 text-sm font-bold text-ink-inverse hover:bg-pine-deep"
          >
            {lang === 'en' ? 'Add VR to a party' : 'הוספת VR למסיבה'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function LaserTagPage({ lang, motionPaused, onNavigate }: PageProps) {
  const [viewTab, setViewTab] = useState<'saloon' | 'balcony' | 'entrance'>('saloon');
  const [modeFilter, setModeFilter] = useState<'all' | 'team' | 'action'>('all');

  const viewTabs = [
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
  const activePhoto = viewTabs.find((t) => t.id === viewTab) ?? viewTabs[0];

  const modes = [
    { name: lang === 'en' ? 'Solo elimination' : 'סולו', cat: 'action' as const },
    { name: lang === 'en' ? 'Teams' : 'קבוצות', cat: 'team' as const },
    { name: lang === 'en' ? 'Capture the flag' : 'תפוס את הדגל', cat: 'team' as const },
    { name: lang === 'en' ? 'Zombies' : 'זומבים', cat: 'action' as const },
    { name: lang === 'en' ? 'Vampires' : 'ערפדים', cat: 'action' as const },
    { name: lang === 'en' ? 'Commanders' : 'מפקדים', cat: 'team' as const },
  ];
  const shownModes = modeFilter === 'all' ? modes : modes.filter((m) => m.cat === modeFilter);

  return (
    <div className="bg-canvas py-10 sm:py-14 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <Breadcrumbs
          lang={lang}
          currentLabel={lang === 'en' ? 'Laser Tag' : 'לייזר טאג'}
          onNavigate={onNavigate}
        />

        <div className="max-w-2xl space-y-4">
          <h1
            id="page-heading"
            tabIndex={-1}
            className="font-display font-extrabold text-ink"
            style={{ fontSize: 'var(--text-hero)' }}
          >
            {lang === 'en' ? 'Laser Tag' : 'לייזר טאג'}
          </h1>
          <p className="accent-script text-2xl text-laser">
            {lang === 'en' ? 'Suit up. Team up. Light it up.' : 'מתלבשים. מתחברים. נדלקים.'}
          </p>
          <p className="text-lg text-muted leading-relaxed">
            {lang === 'en'
              ? 'Our themed laser tag arena has professional vests, phasers, and electronic scoring. It is the favorite birthday activity for ages 8 to 14, a hit with teens and young adults, and a go-to team-builder for offices and IDF units — no more driving an hour to play.'
              : 'זירת הלייזר טאג המעוצבת שלנו כוללת אפודים מקצועיים, רובי לייזר וניקוד אלקטרוני. הפעילות המושלמת לימי הולדת, בני נוער, משרדים ויחידות צה״ל.'}
          </p>
        </div>

        <div className="space-y-4">
          <div
            role="tablist"
            aria-label={lang === 'en' ? 'Laser Tag views' : 'זוויות צפייה בלייזר טאג'}
            className="flex gap-6 border-b border-hairline overflow-x-auto no-scrollbar"
          >
            {viewTabs.map((t) => {
              const active = viewTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewTab(t.id)}
                  className={`relative min-h-11 pb-3 text-sm font-bold whitespace-nowrap transition-colors ${
                    active ? 'text-laser' : 'text-muted hover:text-ink'
                  }`}
                >
                  {t.label}
                  {active && (
                    <motion.span
                      layoutId="laserPageTabLine"
                      transition={SPRING_UI}
                      className="absolute inset-x-0 bottom-0 h-1 rounded-full bg-laser"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative aspect-[2000/1116] overflow-hidden rounded-2xl bg-inverse">
            <AnimatePresence mode="wait">
              <motion.img
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={2000}
                height={1116}
                initial={{ opacity: 0.25, scale: motionPaused ? 1 : 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.26, ease: EASE_OUT }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>

        <div className="rounded-2xl bg-container p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold text-ink">
                {lang === 'en' ? 'Two levels, over 17 game modes' : 'שתי קומות, יותר מ-17 מצבי משחק'}
              </h2>
              <p className="text-sm text-muted">
                {lang === 'en' ? 'Filter a few player favorites:' : 'סננו דוגמאות אהובות:'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: lang === 'en' ? 'All' : 'הכל' },
                  { id: 'team', label: lang === 'en' ? 'Team' : 'קבוצתי' },
                  { id: 'action', label: lang === 'en' ? 'Survival' : 'הישרדות' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={modeFilter === f.id}
                  onClick={() => setModeFilter(f.id)}
                  className={`pressable min-h-11 rounded-full px-4 text-sm font-bold ${
                    modeFilter === f.id
                      ? 'bg-laser text-ink-inverse'
                      : 'bg-elevated text-ink border border-field hover:bg-container-high'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <AnimatePresence mode="popLayout">
              {shownModes.map((m) => (
                <motion.span
                  key={m.name}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="inline-flex rounded-full bg-elevated px-4 py-2 text-sm font-bold text-ink border border-hairline"
                >
                  {m.name}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 border-t border-hairline pt-4">
            <div>
              <p className="text-xs font-bold text-muted">{lang === 'en' ? 'Duration' : 'משך'}</p>
              <p className="font-display text-lg font-bold text-ink">
                {lang === 'en' ? '30 minutes' : '30 דקות'}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-muted">{lang === 'en' ? 'Players' : 'שחקנים'}</p>
              <p className="font-display text-lg font-bold text-ink">
                {lang === 'en' ? 'Up to 24 players' : 'עד 24 שחקנים'}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-muted">{lang === 'en' ? 'Age & height' : 'גיל וגובה'}</p>
              <p className="font-display text-lg font-bold text-ink">
                {lang === 'en' ? 'Ages 6–99 · Min 120 cm' : 'גילאי 6–99 · מינימום 120 ס״מ'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="pressable inline-flex min-h-12 items-center rounded-full bg-ember px-6 text-sm font-bold text-white hover:bg-ember-hover"
          >
            {lang === 'en' ? 'Book a game' : 'הזמנת משחק'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('parties')}
            className="pressable inline-flex min-h-12 items-center rounded-full bg-pine px-6 text-sm font-bold text-ink-inverse hover:bg-pine-deep"
          >
            {lang === 'en' ? 'Add laser tag to a party' : 'הוספה למסיבה'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('groups-events')}
            className="pressable inline-flex min-h-12 items-center rounded-full border border-field bg-elevated px-6 text-sm font-bold text-ink hover:bg-container"
          >
            {lang === 'en' ? 'Tournaments & leagues' : 'טורנירים וליגות'}
          </button>
        </div>
      </div>
    </div>
  );
}
