import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, RotateCcw } from 'lucide-react';
import { BrushDivider } from '../components/BrushDivider';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EASE_OUT, ParallaxFrame, Reveal, SPRING_PLAYFUL } from '../components/MotionPrimitives';
import { galleryPhotos, venuePhotos } from '../data/photos';
import type { PageId } from '../data/nav';

interface PageProps {
  lang: 'en' | 'he';
  onNavigate: (page: PageId) => void;
}

export function BowlingPage({ lang, onNavigate }: PageProps) {
  const [stamps, setStamps] = useState(4);

  return (
    <div className="space-y-8">
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Bowling' : 'באולינג'}
        onNavigate={onNavigate}
      />

      <div className="space-y-2 max-w-2xl">
        <p className="font-script text-2xl text-[#C86D2D]">
          {lang === 'en' ? 'Ten lanes. Every age. Shoes included.' : 'עשרה מסלולים. לכל גיל. כולל נעליים.'}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
          {lang === 'en' ? 'Bowling' : 'באולינג'}
        </h1>
        <p className="text-base text-[#2B231D] leading-relaxed">
          {lang === 'en'
            ? 'Our ten modern lanes have electronic scoring, comfortable lane seating and balls for every age and skill level, from first-timers to league regulars. Shoe rental is included in every price, and food and drinks come straight to your lane.'
            : 'עשרת המסלולים המודרניים שלנו כוללים ניקוד אלקטרוני, ישיבה נוחה וכדורים לכל גיל ורמה. השכרת נעליים כלולה בכל מחיר, והאוכל והשתייה מגיעים ישירות למסלול.'}
        </p>
      </div>

      <ParallaxFrame
        src={venuePhotos.bowlingLodge}
        alt={galleryPhotos[0].alt[lang]}
        className="aspect-[16/9] rounded-[26px] hairline-card elev-2"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Reveal className="rounded-[24px] bg-[#EDE2CE] hairline-card p-5 space-y-1.5">
          <h2 className="font-display text-xl font-bold text-[#1F1B17]">
            {lang === 'en' ? '3-Hour Power Play!' : 'פאוור פליי 3 שעות!'}
          </h2>
          <p className="text-sm text-[#2B231D]">
            {lang === 'en'
              ? 'Unlimited bowling Sunday to Thursday, 1:00 to 4:00 PM, for ₪80 per person. Perfect for retirees, parents with little ones, students and anyone who works from home. (Not available during summer or school holidays.)'
              : 'באולינג ללא הגבלה א׳–ה׳, 13:00–16:00, ב-₪80 לאדם. מושלם לגמלאים, הורים עם קטנטנים, סטודנטים ועובדים מהבית. (לא זמין בקיץ ובחופשות בית ספר.)'}
          </p>
        </Reveal>

        <Reveal delay={60} className="rounded-[24px] bg-[#EDE2CE] hairline-card p-5 space-y-1.5">
          <h2 className="font-display text-xl font-bold text-[#1F1B17]">
            {lang === 'en' ? 'Bowling League' : 'ליגת באולינג'}
          </h2>
          <p className="text-sm text-[#2B231D]">
            {lang === 'en'
              ? 'Mondays and Wednesdays, 7:00 to 10:00 PM. Unlimited league bowling for ₪500 a month.'
              : 'ימי שני ורביעי, 19:00–22:00. באולינג ליגה ללא הגבלה ב-₪500 לחודש.'}
          </p>
        </Reveal>

        <Reveal delay={120} className="rounded-[24px] bg-[#EDE2CE] hairline-card p-5 space-y-1.5">
          <h2 className="font-display text-xl font-bold text-[#1F1B17]">
            {lang === 'en' ? 'Erev Shabbat Bowling!' : 'באולינג ערב שבת!'}
          </h2>
          <p className="text-sm text-[#2B231D]">
            {lang === 'en'
              ? 'Summer Fridays: a family of four gets one game of bowling, two hamburgers and two hot dogs for ₪250.'
              : 'שישי בקיץ: משפחה של ארבעה מקבלת משחק באולינג אחד, שני המבורגרים ושתי נקניקיות ב-₪250.'}
          </p>
        </Reveal>

        {/* Interactive Punch Card Simulator */}
        <Reveal delay={180} className="rounded-[24px] bg-[#2E4D36] text-[#F7F1E5] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold text-[#F7F1E5]">
                {lang === 'en' ? 'Punch card' : 'כרטיסייה'}
              </h2>
              <p className="text-sm text-[#F7F1E5]/85">
                {lang === 'en'
                  ? 'Bowl 10 games, the 11th is free.'
                  : 'שחקו 10 משחקים, ה-11 בחינם.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStamps(0)}
              aria-label="Reset stamp card"
              className="pressable inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F1E5]/15 text-[#F7F1E5]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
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
                  whileTap={{ scale: 0.9 }}
                  transition={SPRING_PLAYFUL}
                  onClick={() => setStamps(isFree ? 10 : i + 1)}
                  className={`aspect-square rounded-full flex items-center justify-center text-xs font-extrabold border transition-colors ${
                    filled
                      ? isFree
                        ? 'bg-[#D9A441] text-[#1F1B17] border-[#F5CB6E]'
                        : 'bg-[#C86D2D] text-[#F7F1E5] border-[#D9A441]/60'
                      : 'bg-[#1F3325] text-[#F7F1E5]/60 border-[#F7F1E5]/20'
                  }`}
                >
                  {filled ? (
                    isFree ? (
                      lang === 'en' ? 'FREE' : 'חינם'
                    ) : (
                      <Check className="h-4 w-4" />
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
        className="pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
      >
        {lang === 'en' ? 'See Prices & Hours' : 'מחירים ושעות'}
      </button>
    </div>
  );
}

export function VRArenaPage({ lang, onNavigate }: PageProps) {
  return (
    <div className="space-y-8">
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'VR Arena' : 'זירת VR'}
        onNavigate={onNavigate}
      />

      <div className="space-y-2 max-w-2xl">
        <p className="font-script text-2xl text-[#0284C7]">
          {lang === 'en' ? 'Step inside the game, together.' : 'נכנסים לתוך המשחק, ביחד.'}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
          {lang === 'en' ? 'VR Arena' : 'זירת VR'}
        </h1>
        <p className="text-base text-[#2B231D] leading-relaxed">
          {lang === 'en'
            ? "Our 6-player VR arena brings you and your friends into immersive virtual worlds for cooperative missions, head-to-head battles and team adventures. It's as social as bowling and as cinematic as a blockbuster."
            : 'זירת ה-VR שלנו ל-6 שחקנים מביאה אתכם ואת החברים לעולמות וירטואליים למשימות שיתופיות, קרבות והרפתקאות צוות.'}
        </p>
      </div>

      <ParallaxFrame
        src={venuePhotos.vrArena}
        alt={galleryPhotos[3].alt[lang]}
        className="aspect-[16/9] rounded-[26px] border-2 border-[#38BDF8]/55 elev-2"
      />

      <Reveal className="rounded-[24px] bg-[#EDE2CE] border border-[#38BDF8]/40 p-5 sm:p-6 grid gap-4 sm:grid-cols-3">
        <div>
          <span className="text-xs uppercase font-bold text-[#655548]">
            {lang === 'en' ? 'Duration' : 'משך משחק'}
          </span>
          <p className="font-display text-xl font-bold">
            {lang === 'en' ? '15 minutes' : '15 דקות'}
          </p>
        </div>
        <div>
          <span className="text-xs uppercase font-bold text-[#655548]">
            {lang === 'en' ? 'Group size' : 'כמות שחקנים'}
          </span>
          <p className="font-display text-xl font-bold">
            {lang === 'en' ? 'Up to 6 players' : 'עד 6 שחקנים'}
          </p>
        </div>
        <div>
          <span className="text-xs uppercase font-bold text-[#655548]">
            {lang === 'en' ? 'Age range' : 'טווח גילאים'}
          </span>
          <p className="font-display text-xl font-bold">
            {lang === 'en' ? 'Minimum 8 • Maximum 99' : 'מגיל 8 עד 99'}
          </p>
        </div>
      </Reveal>

      <BrushDivider />

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
        >
          {lang === 'en' ? 'Book a session' : 'הזמנת סשן'}
        </button>
        <button
          type="button"
          onClick={() => onNavigate('parties')}
          className="pressable min-h-[46px] rounded-full bg-[#2E4D36] px-6 text-sm font-bold text-[#F7F1E5]"
        >
          {lang === 'en' ? 'Add VR to a party' : 'הוספת VR למסיבה'}
        </button>
      </div>
    </div>
  );
}

export function LaserTagPage({ lang, onNavigate }: PageProps) {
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

  const shownModes =
    modeFilter === 'all' ? modes : modes.filter((m) => m.cat === modeFilter);

  return (
    <div className="space-y-8">
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Laser Tag' : 'לייזר טאג'}
        onNavigate={onNavigate}
      />

      <div className="space-y-2 max-w-2xl">
        <p className="font-script text-2xl text-[#7E22CE]">
          {lang === 'en' ? 'Suit up. Team up. Light it up.' : 'מתלבשים. מתחברים. נדלקים.'}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
          {lang === 'en' ? 'Laser Tag' : 'לייזר טאג'}
        </h1>
        <p className="text-base text-[#2B231D] leading-relaxed">
          {lang === 'en'
            ? "Our themed laser tag arena has professional vests, phasers and electronic scoring. It's the best birthday activity there is for ages 8 to 14, a favorite with teens and young adults, and a team-builder for offices and IDF units. No more driving an hour to play."
            : 'זירת הלייזר טאג המעוצבת שלנו כוללת אפודים מקצועיים, רובי לייזר וניקוד אלקטרוני. הפעילות המושלמת לימי הולדת, בני נוער, משרדים ויחידות צה״ל.'}
        </p>
      </div>

      {/* Underline Tabs switching real venue photos with crossfade */}
      <div className="space-y-4">
        <div className="flex gap-5 border-b border-[#5A3D28]/15 overflow-x-auto no-scrollbar">
          {viewTabs.map((t) => {
            const active = viewTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setViewTab(t.id)}
                className={`relative pb-3 text-sm font-bold whitespace-nowrap transition-colors ${
                  active ? 'text-[#7E22CE]' : 'text-[#655548] hover:text-[#1F1B17]'
                }`}
              >
                {t.label}
                {active && (
                  <motion.span
                    layoutId="laserTabUnderline"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute bottom-0 inset-x-0 h-[3px] rounded-full bg-[#A855F7]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="relative overflow-hidden rounded-[26px] border-2 border-[#A855F7]/50 aspect-[16/9] bg-[#1F1B17] elev-2">
          <AnimatePresence mode="wait">
            <motion.img
              key={activePhoto.id}
              src={activePhoto.src}
              alt={activePhoto.alt}
              initial={{ opacity: 0.2, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.2 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>
        </div>
      </div>

      <div className="rounded-[24px] bg-[#EDE2CE] border border-[#A855F7]/40 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="font-display text-xl font-bold text-[#1F1B17]">
              {lang === 'en'
                ? 'Two levels, real cover, many ways to play.'
                : 'שתי קומות, מחסות אמיתיים, הרבה דרכים לשחק.'}
            </p>
            <p className="text-sm text-[#655548]">
              {lang === 'en'
                ? 'Over 17 game modes — filter a few favorites:'
                : 'יותר מ-17 מצבי משחק — סננו דוגמאות:'}
            </p>
          </div>
          <div className="flex gap-1.5">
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
                onClick={() => setModeFilter(f.id)}
                className={`pressable rounded-full px-3.5 py-1.5 text-xs font-bold border ${
                  modeFilter === f.id
                    ? 'bg-[#7E22CE] text-white border-[#7E22CE]'
                    : 'bg-[#F7F1E5] text-[#2B231D] border-[#5A3D28]/15'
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
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="inline-flex rounded-full bg-[#F7F1E5] border border-[#A855F7]/35 px-4 py-1.5 text-xs font-bold text-[#1F1B17]"
              >
                {m.name}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 pt-2 border-t border-[#5A3D28]/12">
          <div>
            <span className="text-xs uppercase font-bold text-[#655548]">
              {lang === 'en' ? 'Duration' : 'משך'}
            </span>
            <p className="font-display text-base font-bold">
              {lang === 'en' ? '30 minutes' : '30 דקות'}
            </p>
          </div>
          <div>
            <span className="text-xs uppercase font-bold text-[#655548]">
              {lang === 'en' ? 'Players' : 'שחקנים'}
            </span>
            <p className="font-display text-base font-bold">
              {lang === 'en' ? 'Up to 24 players' : 'עד 24 שחקנים'}
            </p>
          </div>
          <div>
            <span className="text-xs uppercase font-bold text-[#655548]">
              {lang === 'en' ? 'Age & Height' : 'גיל וגובה'}
            </span>
            <p className="font-display text-base font-bold">
              {lang === 'en' ? 'Ages 6–99 • Min 120 cm' : 'גילאי 6–99 • מינימום 120 ס״מ'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
        >
          {lang === 'en' ? 'Book a game' : 'הזמנת משחק'}
        </button>
        <button
          type="button"
          onClick={() => onNavigate('parties')}
          className="pressable min-h-[46px] rounded-full bg-[#2E4D36] px-6 text-sm font-bold text-[#F7F1E5]"
        >
          {lang === 'en' ? 'Add laser tag to a party' : 'הוספה למסיבה'}
        </button>
        <button
          type="button"
          onClick={() => onNavigate('groups-events')}
          className="pressable min-h-[46px] rounded-full hairline-card bg-[#F7F1E5] px-6 text-sm font-bold text-[#1F1B17]"
        >
          {lang === 'en' ? 'Ask about tournaments and leagues' : 'טורנירים וליגות'}
        </button>
      </div>
    </div>
  );
}
