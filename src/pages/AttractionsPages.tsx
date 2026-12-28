import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, RotateCcw } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { InteractiveBowlingLane } from '../components/InteractiveBowlingLane';
import { Button } from '../components/ui/Button';
import {
  EASE_OUT,
  ParallaxFrame,
  Reveal,
  RollingNumber,
  SPRING_PLAYFUL,
  SpotlightFrame,
  TiltStage,
} from '../components/ui/Motion';
import { SubpageShell } from '../components/ui/Surface';
import { Tabs } from '../components/ui/Tabs';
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
    <SubpageShell>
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

      <ParallaxFrame
        paused={motionPaused}
        priority
        src={venuePhotos.bowlingLodge}
        alt={galleryPhotos[0].alt[lang]}
        className="aspect-[2000/1116] rounded-2xl"
      />

      {/* Interactive Virtual Bowling Lane */}
      <Reveal paused={motionPaused}>
        <InteractiveBowlingLane lang={lang} paused={motionPaused} />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        <Reveal paused={motionPaused} className="rounded-2xl bg-container p-6 space-y-2">
          <h2 className="font-display text-2xl font-bold text-ink">
            {lang === 'en' ? '3-Hour Power Play!' : 'פאוור פליי 3 שעות!'}
          </h2>
          <p className="text-base text-muted leading-relaxed tabular">
            {lang === 'en'
              ? 'Unlimited bowling Sunday to Thursday, 1:00 to 4:00 PM, for ₪80 per person. Perfect for retirees, parents with little ones, students, and anyone working from home. (Not available during summer or school holidays.)'
              : 'באולינג ללא הגבלה א׳–ה׳, 13:00–16:00, ב-₪80 לאדם. מושלם לגמלאים, הורים עם קטנטנים, סטודנטים ועובדים מהבית. (לא זמין בקיץ ובחופשות בית ספר.)'}
          </p>
        </Reveal>

        <Reveal delay={60} paused={motionPaused} className="rounded-2xl bg-container p-6 space-y-2">
          <h2 className="font-display text-2xl font-bold text-ink">
            {lang === 'en' ? 'Bowling League' : 'ליגת באולינג'}
          </h2>
          <p className="text-base text-muted leading-relaxed tabular">
            {lang === 'en'
              ? 'Mondays and Wednesdays, 7:00 to 10:00 PM. Unlimited league bowling for ₪500 a month.'
              : 'ימי שני ורביעי, 19:00–22:00. באולינג ליגה ללא הגבלה ב-₪500 לחודש.'}
          </p>
        </Reveal>

        <Reveal delay={90} paused={motionPaused} className="rounded-2xl bg-container p-6 space-y-2">
          <h2 className="font-display text-2xl font-bold text-ink">
            {lang === 'en' ? 'Erev Shabbat Bowling!' : 'באולינג ערב שבת!'}
          </h2>
          <p className="text-base text-muted leading-relaxed tabular">
            {lang === 'en'
              ? 'Summer Fridays: a family of four gets one game of bowling, two hamburgers, and two hot dogs for ₪250.'
              : 'שישי בקיץ: משפחה של ארבעה מקבלת משחק באולינג אחד, שני המבורגרים ושתי נקניקיות ב-₪250.'}
          </p>
        </Reveal>

        {/* Interactive Punch Card with ink-stamp spring pop */}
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
                  whileTap={motionPaused ? undefined : { scale: 0.88 }}
                  animate={
                    filled && !motionPaused ? { scale: [1, 1.12, 1] } : { scale: 1 }
                  }
                  transition={SPRING_PLAYFUL}
                  onClick={() => setStamps(isFree ? 10 : i + 1)}
                  className={`min-h-11 aspect-square rounded-full flex items-center justify-center text-xs font-extrabold border tabular transition-colors ${
                    filled
                      ? isFree
                        ? 'bg-gold text-inverse border-gold'
                        : 'bg-ember text-white border-gold'
                      : 'bg-pine-deep text-ink-inverse/80 border-hairline-inverse'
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

          <AnimatePresence>
            {stamps >= 10 && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={SPRING_PLAYFUL}
                className="text-sm font-bold text-gold"
              >
                {lang === 'en'
                  ? 'Card full — your 11th game is on the house!'
                  : 'הכרטיסייה מלאה — המשחק ה-11 עלינו!'}
              </motion.p>
            )}
          </AnimatePresence>
        </Reveal>
      </div>

      <Button variant="ember" onClick={() => onNavigate('prices-hours')}>
        {lang === 'en' ? 'See Prices & Hours' : 'מחירים ושעות'}
      </Button>
    </SubpageShell>
  );
}

export function VRArenaPage({ lang, motionPaused, onNavigate }: PageProps) {
  const [players, setPlayers] = useState(4);
  const [bundle, setBundle] = useState<'single' | 'three'>('single');
  const unitPrice = bundle === 'single' ? 45 : 110;
  const totalPrice = unitPrice * players;

  const missionTypes = [
    {
      title: lang === 'en' ? 'Cooperative Missions' : 'משימות שיתופיות',
      copy:
        lang === 'en'
          ? 'Work as one crew inside fast-paced virtual worlds where communication clears every stage.'
          : 'פועלים כצוות אחד בעולמות וירטואליים מהירים שבהם תקשורת מנצחת כל שלב.',
    },
    {
      title: lang === 'en' ? 'Head-to-Head Battles' : 'קרבות ראש בראש',
      copy:
        lang === 'en'
          ? 'Friendly rounds built for bragging rights with friends, coworkers, and visiting units.'
          : 'סבבים תחרותיים וחברותיים עם חברים, צוותי עבודה ויחידות.',
    },
  ];

  return (
    <SubpageShell>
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
            ? 'Our 6-player VR arena brings your group into shared virtual worlds for cooperative missions, head-to-head battles, and team adventures.'
            : 'זירת ה-VR שלנו ל-6 שחקנים מביאה את הקבוצה שלכם לעולמות וירטואליים משותפים למשימות שיתופיות, קרבות ראש בראש והרפתקאות צוות.'}
        </p>
      </div>

      <ParallaxFrame
        paused={motionPaused}
        priority
        src={venuePhotos.vrArena}
        alt={galleryPhotos[3].alt[lang]}
        className="aspect-[2000/1116] rounded-2xl"
      />

      {/* Interactive Squad Session Calculator with RollingNumber */}
      <Reveal paused={motionPaused} className="surface-dark scoreboard-dot-grid rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-extrabold text-gold">
              {lang === 'en' ? 'Build your VR session' : 'תכננו את סשן ה-VR'}
            </h2>
            <p className="text-sm text-ink-inverse-muted">
              {lang === 'en'
                ? '15-minute virtual rounds for ages 8–99.'
                : 'סבבים וירטואליים של 15 דקות לגילאי 8–99.'}
            </p>
          </div>
          <Tabs
            dark
            layoutId="vrBundleSwitch"
            label={lang === 'en' ? 'Session pack' : 'סוג חבילה'}
            value={bundle}
            onChange={setBundle}
            options={[
              { value: 'single', label: lang === 'en' ? '1 game (₪45)' : 'משחק 1 (₪45)' },
              { value: 'three', label: lang === 'en' ? '3 games (₪110)' : '3 משחקים (₪110)' },
            ]}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8 space-y-2">
            <div className="flex items-center justify-between text-sm font-bold text-ink-inverse">
              <label htmlFor="gl-vr-players">
                {lang === 'en' ? 'Players in your squad' : 'כמות שחקנים בסשן'}
              </label>
              <span className="tabular text-gold">
                <RollingNumber value={players} /> / 6
              </span>
            </div>
            <input
              id="gl-vr-players"
              type="range"
              min={1}
              max={6}
              value={players}
              onChange={(e) => setPlayers(Number(e.target.value))}
              style={{ '--range-track': 'var(--surface-inverse-elev)' } as React.CSSProperties}
              className="gl-range"
            />
          </div>

          <div className="md:col-span-4 rounded-xl bg-inverse-elev border border-hairline-inverse p-5 text-center md:text-end">
            <p className="text-xs font-semibold text-ink-inverse-muted">
              {lang === 'en' ? 'Group total' : 'סה״כ לקבוצה'}
            </p>
            <p className="font-display text-4xl font-extrabold text-gold tabular">
              <RollingNumber value={`₪${totalPrice}`} />
            </p>
          </div>
        </div>
      </Reveal>

      {/* Two asymmetric mission archetype cards with 3D TiltStage */}
      <div className="grid gap-6 md:grid-cols-2">
        {missionTypes.map((m, idx) => (
          <Reveal key={m.title} delay={idx * 70} paused={motionPaused}>
            <TiltStage paused={motionPaused} maxTilt={4}>
              <div className="h-full rounded-2xl bg-container p-6 space-y-2">
                <h2 className="font-display text-2xl font-bold text-ink">{m.title}</h2>
                <p className="text-base text-muted leading-relaxed">{m.copy}</p>
              </div>
            </TiltStage>
          </Reveal>
        ))}
      </div>

      <dl className="grid gap-6 sm:grid-cols-3 rounded-2xl bg-container p-6 tabular">
        <div className="space-y-1">
          <dt className="text-xs font-bold text-muted">{lang === 'en' ? 'Duration' : 'משך משחק'}</dt>
          <dd className="font-display text-2xl font-extrabold text-ink">
            {lang === 'en' ? '15 minutes' : '15 דקות'}
          </dd>
        </div>
        <div className="space-y-1">
          <dt className="text-xs font-bold text-muted">{lang === 'en' ? 'Players' : 'כמות שחקנים'}</dt>
          <dd className="font-display text-2xl font-extrabold text-ink">
            {lang === 'en' ? 'Up to 6 players' : 'עד 6 שחקנים'}
          </dd>
        </div>
        <div className="space-y-1">
          <dt className="text-xs font-bold text-muted">{lang === 'en' ? 'Age range' : 'טווח גילאים'}</dt>
          <dd className="font-display text-2xl font-extrabold text-ink">
            {lang === 'en' ? 'Ages 8–99' : 'גילאי 8–99'}
          </dd>
        </div>
      </dl>

      <div className="flex flex-wrap gap-3">
        <Button variant="ember" onClick={() => onNavigate('contact')}>
          {lang === 'en' ? 'Book a session' : 'הזמנת סשן'}
        </Button>
        <Button variant="pine" onClick={() => onNavigate('parties')}>
          {lang === 'en' ? 'Add VR to a party' : 'הוספת VR למסיבה'}
        </Button>
      </div>
    </SubpageShell>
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
    <SubpageShell>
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
        <Tabs
          variant="underline"
          accent="laser"
          layoutId="laserPageTabLine"
          label={lang === 'en' ? 'Laser Tag views' : 'זוויות צפייה בלייזר טאג'}
          value={viewTab}
          onChange={setViewTab}
          options={viewTabs.map((t) => ({ value: t.id, label: t.label }))}
        />

        <SpotlightFrame paused={motionPaused} className="aspect-[2000/1116] rounded-2xl bg-inverse">
          <AnimatePresence mode="wait">
            <motion.img
              key={activePhoto.id}
              src={activePhoto.src}
              alt={activePhoto.alt}
              width={2000}
              height={1116}
              initial={
                motionPaused
                  ? { opacity: 0.4 }
                  : { opacity: 0.25, clipPath: 'circle(24% at 50% 50%)', scale: 1.04 }
              }
              animate={{ opacity: 1, clipPath: 'circle(125% at 50% 50%)', scale: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.42, ease: EASE_OUT }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>
        </SpotlightFrame>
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

        <dl className="grid gap-4 sm:grid-cols-3 border-t border-hairline pt-4 tabular">
          <div>
            <dt className="text-xs font-bold text-muted">{lang === 'en' ? 'Duration' : 'משך'}</dt>
            <dd className="font-display text-lg font-bold text-ink">
              {lang === 'en' ? '30 minutes' : '30 דקות'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-bold text-muted">{lang === 'en' ? 'Players' : 'שחקנים'}</dt>
            <dd className="font-display text-lg font-bold text-ink">
              {lang === 'en' ? 'Up to 24 players' : 'עד 24 שחקנים'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-bold text-muted">{lang === 'en' ? 'Age & height' : 'גיל וגובה'}</dt>
            <dd className="font-display text-lg font-bold text-ink">
              {lang === 'en' ? 'Ages 6–99 · Min 120 cm' : 'גילאי 6–99 · מינימום 120 ס״מ'}
            </dd>
          </div>
        </dl>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button variant="ember" onClick={() => onNavigate('contact')}>
          {lang === 'en' ? 'Book a game' : 'הזמנת משחק'}
        </Button>
        <Button variant="pine" onClick={() => onNavigate('parties')}>
          {lang === 'en' ? 'Add laser tag to a party' : 'הוספה למסיבה'}
        </Button>
        <Button variant="secondary" onClick={() => onNavigate('groups-events')}>
          {lang === 'en' ? 'Tournaments & leagues' : 'טורנירים וליגות'}
        </Button>
      </div>
    </SubpageShell>
  );
}
