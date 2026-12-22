import { ArrowRight, PartyPopper, Users, Clock, UtensilsCrossed } from 'lucide-react';
import { HeroLane } from '../components/HeroLane';
import { CountdownBanner } from '../components/CountdownBanner';
import { BrushDivider } from '../components/BrushDivider';
import { PhotoPlaceholder } from '../components/PhotoPlaceholder';
import { MotionCard, Reveal } from '../components/MotionCard';
import { homePriceHighlights, packages } from '../data/prices';
import type { PageId } from '../data/nav';

interface HomePageProps {
  lang: 'en' | 'he';
  onNavigate: (page: PageId) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const pillars: {
    id: PageId;
    title: string;
    copy: string;
    accent: 'warm' | 'vr' | 'laser' | 'olive';
  }[] = [
    {
      id: 'bowling',
      title: lang === 'en' ? 'Bowling' : 'באולינג',
      copy:
        lang === 'en'
          ? 'Ten modern lanes with shoes included and food delivered right to your lane.'
          : 'עשרה מסלולים מודרניים, כולל נעליים ואוכל ישר למסלול.',
      accent: 'warm',
    },
    {
      id: 'vr-arena',
      title: lang === 'en' ? 'VR Arena' : 'זירת VR',
      copy:
        lang === 'en'
          ? 'A shared virtual-reality game you play with your friends.'
          : 'משחק מציאות מדומה משותף שמשחקים עם חברים.',
      accent: 'vr',
    },
    {
      id: 'laser-tag',
      title: lang === 'en' ? 'Laser Tag' : 'לייזר טאג',
      copy:
        lang === 'en'
          ? 'Two levels, real cover, and over 17 game modes for up to 24 players.'
          : 'שתי קומות, מחסות אמיתיים ויותר מ-17 מצבי משחק לעד 24 שחקנים.',
      accent: 'laser',
    },
    {
      id: 'food-bar',
      title: lang === 'en' ? 'Food & Bar' : 'אוכל ובר',
      copy:
        lang === 'en'
          ? 'Glatt kosher meat kitchen and bar under the same warm roof.'
          : 'מטבח בשרי גלאט כשר ובר תחת אותה קורת גג חמה.',
      accent: 'olive',
    },
  ];

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Opening Hero */}
      <section className="space-y-5">
        <div className="space-y-2.5 max-w-2xl">
          <p className="font-script text-2xl sm:text-3xl text-[#C86D2D]">
            {lang === 'en' ? 'Where Golanis Get Together' : 'איפה הגולנים נפגשים'}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.08] text-[#1F1B17]">
            <span className="brand-lock">GO.Land</span>
          </h1>
          <p className="text-base sm:text-lg text-[#2B231D] leading-relaxed">
            {lang === 'en'
              ? 'The Golan finally has a place to gather. Ten bowling lanes, a multiplayer VR arena, a laser tag arena and a Glatt kosher meat kitchen and bar, all under one roof in Katzrin.'
              : 'לגולן יש סוף סוף מקום להיפגש בו. עשרה מסלולי באולינג, זירת VR מרובת משתתפים, זירת לייזר טאג ומטבח בשרי גלאט כשר ובר — הכל תחת קורת גג אחת בקצרין.'}
          </p>
        </div>

        {/* Interactive Non-Video Hero Lane */}
        <HeroLane lang={lang} />

        {/* Quick-Jump Snap Strip (mobile thumb-friendly) */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 snap-x">
          {[
            { id: 'parties' as PageId, label: lang === 'en' ? 'Book a Party' : 'הזמנת מסיבה', icon: PartyPopper },
            { id: 'groups-events' as PageId, label: lang === 'en' ? 'Plan an Event' : 'תכנון אירוע', icon: Users },
            { id: 'prices-hours' as PageId, label: lang === 'en' ? 'See Prices & Hours' : 'מחירים ושעות', icon: Clock },
            { id: 'food-bar' as PageId, label: lang === 'en' ? 'Menu & Bar' : 'תפריט ובר', icon: UtensilsCrossed },
          ].map((cta, idx) => {
            const Icon = cta.icon;
            return (
              <button
                key={cta.id}
                type="button"
                onClick={() => onNavigate(cta.id)}
                className={`pressable snap-start shrink-0 inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 text-sm font-bold ${
                  idx === 0
                    ? 'bg-[#C86D2D] text-[#F7F1E5] hover:bg-[#A6551E]'
                    : 'bg-[#EDE2CE] text-[#1F1B17] border border-[#5A3D28]/20 hover:bg-[#E2D2B5]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {cta.label}
              </button>
            );
          })}
        </div>

        <p className="text-base text-[#655548] max-w-2xl">
          {lang === 'en'
            ? "Bring the kids on a weekday afternoon. Meet your friends on a Saturday night. Celebrate a birthday or a bar mitzvah without driving to Tiberias. Bring your team, your class or your unit. Whoever you're with, there's something here for every one of them."
            : 'הביאו את הילדים אחר הצהריים. היפגשו עם חברים במוצאי שבת. חגגו יום הולדת או בר מצווה בלי לנסוע לטבריה. הביאו את הצוות, הכיתה או היחידה.'}
        </p>
      </section>

      {/* Opening Summer 2028 Banner */}
      <Reveal>
        <CountdownBanner lang={lang} />
      </Reveal>

      {/* Full-bleed Kinetic Activity Marquee Ribbon */}
      <div
        className="overflow-hidden -mx-4 sm:mx-0 sm:rounded-full bg-[#1F1B17] border-y sm:border border-[#D9A441]/35 py-3 text-[#F7F1E5]"
        dir="ltr"
        aria-hidden="true"
      >
        <div className="marquee-track font-display text-sm sm:text-base font-extrabold tracking-widest uppercase">
          {Array.from({ length: 2 }).map((_, copyIdx) => (
            <div key={copyIdx} className="flex items-center gap-6 px-3">
              <span>BOWL</span>
              <span className="text-[#D9A441]">•</span>
              <span>PLAY</span>
              <span className="text-[#C86D2D]">•</span>
              <span>VR ARENA</span>
              <span className="text-[#38BDF8]">•</span>
              <span>LASER TAG</span>
              <span className="text-[#A855F7]">•</span>
              <span>EAT</span>
              <span className="text-[#D9A441]">•</span>
              <span>COMPETE</span>
              <span className="text-[#C86D2D]">•</span>
              <span>REPEAT</span>
              <span className="text-[#D9A441]">•</span>
            </div>
          ))}
        </div>
      </div>

      <BrushDivider />

      {/* Four Activity Pillars */}
      <section className="space-y-4">
        <Reveal>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {lang === 'en' ? 'Pick a lane.' : 'בחרו פעילות.'}
            </h2>
            <p className="mt-1 text-base text-[#655548]">
              {lang === 'en'
                ? 'All of them are inside the same warm building, with the same great food.'
                : 'כולן נמצאות באותו מבנה חם ומזמין, עם אותו אוכל מעולה.'}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 70}>
              <MotionCard
                onClick={() => onNavigate(p.id)}
                className={`group h-full text-start rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-3 shadow-xs hover:bg-[#E2D2B5] flex flex-col gap-3 ${
                  p.accent === 'vr' || p.accent === 'laser' ? 'iris-reveal' : ''
                }`}
              >
                <PhotoPlaceholder
                  label={p.title}
                  sublabel="Swap venue photo"
                  accent={p.accent}
                  aspect="video"
                />
                <div className="px-1.5 pb-1 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#1F1B17]">{p.title}</h3>
                    <p className="mt-1 text-sm text-[#655548]">{p.copy}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#C86D2D]">
                    {lang === 'en' ? 'Explore' : 'לפרטים'}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                  </span>
                </div>
              </MotionCard>
            </Reveal>
          ))}
        </div>
      </section>

      <BrushDivider />

      {/* Party Cards on Home Page */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
          {lang === 'en' ? 'Celebrate under one roof' : 'חוגגים תחת קורת גג אחת'}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-5 space-y-2">
            <h3 className="font-display text-xl font-bold">
              {lang === 'en' ? 'Birthday Party' : 'יום הולדת'}
            </h3>
            <p className="text-sm text-[#2B231D]">
              {lang === 'en'
                ? 'Birthday Party – 2 hours, up to 20 children.'
                : 'יום הולדת – שעתיים, עד 20 ילדים.'}
            </p>
            <p className="font-display text-lg font-extrabold text-[#C86D2D]">
              {packages.birthday.price}
            </p>
          </div>
          <div className="rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-5 space-y-2">
            <h3 className="font-display text-xl font-bold">
              {lang === 'en' ? 'Bar Mitzvah Party' : 'בר / בת מצווה'}
            </h3>
            <p className="text-sm text-[#2B231D]">
              {lang === 'en'
                ? 'Bar Mitzvah Party – 5 hours, up to 50 children.'
                : 'בר מצווה – 5 שעות, עד 50 ילדים.'}
            </p>
            <p className="font-display text-lg font-extrabold text-[#C86D2D]">
              {packages.barMitzvah.price}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('parties')}
          className="pressable inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#2E4D36] px-6 text-sm font-bold text-[#F7F1E5]"
        >
          {lang === 'en' ? 'Book a Party' : 'הזמנת מסיבה'}
        </button>
      </section>

      <BrushDivider />

      {/* No surprises at the door */}
      <section className="space-y-4">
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

        <div className="rounded-[24px] overflow-hidden border border-[#5A3D28]/20 bg-[#EDE2CE]">
          {homePriceHighlights.map((row, idx) => (
            <div
              key={idx}
              className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-4 py-3.5 ${
                idx > 0 ? 'border-t border-[#5A3D28]/15' : ''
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
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('parties')}
            className="pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5]"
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
            className="pressable min-h-[46px] rounded-full border border-[#5A3D28]/30 bg-[#F7F1E5] px-6 text-sm font-bold text-[#1F1B17]"
          >
            {lang === 'en' ? 'See Prices & Hours' : 'מחירים ושעות'}
          </button>
        </div>
      </section>
    </div>
  );
}
