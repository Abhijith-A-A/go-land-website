import { useState } from 'react';
import { motion } from 'framer-motion';
import { InquiryForm } from '../components/InquiryForm';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Button } from '../components/ui/Button';
import {
  ParallaxFrame,
  Reveal,
  RollingNumber,
  SPRING_UI,
} from '../components/ui/Motion';
import { SubpageShell } from '../components/ui/Surface';
import { Tabs } from '../components/ui/Tabs';
import { galleryPhotos, venuePhotos } from '../data/photos';
import { packages } from '../data/prices';
import type { PageId } from '../data/nav';

interface PageProps {
  lang: 'en' | 'he';
  motionPaused: boolean;
  onNavigate: (page: PageId) => void;
}

const fmt = new Intl.NumberFormat('he-IL');

export function PartiesPage({ lang, motionPaused, onNavigate }: PageProps) {
  const [pkg, setPkg] = useState<'birthday' | 'barMitzvah'>('birthday');
  const [addLaser, setAddLaser] = useState(false);

  const isBirthday = pkg === 'birthday';
  const basePrice = isBirthday ? 2000 : 6000;
  const laserPrice = isBirthday ? 700 : 1750;
  const totalPrice = basePrice + (addLaser ? laserPrice : 0);

  const segments = isBirthday
    ? [
        { key: 'bowl', label: lang === 'en' ? '1 hr Bowling' : 'שעה באולינג', flex: 2, cls: 'bg-ember text-white' },
        { key: 'vr', label: lang === 'en' ? 'VR Game' : 'משחק VR', flex: 1, cls: 'bg-pine text-ink-inverse' },
        { key: 'food', label: lang === 'en' ? 'Hot dog & fries' : 'נקניקייה וצ׳יפס', flex: 1, cls: 'bg-timber text-ink-inverse' },
        ...(addLaser
          ? [{ key: 'laser', label: lang === 'en' ? 'Laser Tag' : 'לייזר טאג', flex: 1, cls: 'bg-laser text-ink-inverse' }]
          : []),
      ]
    : [
        { key: 'bowl', label: lang === 'en' ? '2 hr Bowling' : 'שעתיים באולינג', flex: 3, cls: 'bg-ember text-white' },
        { key: 'vr', label: lang === 'en' ? 'VR Game' : 'משחק VR', flex: 1.4, cls: 'bg-pine text-ink-inverse' },
        { key: 'food', label: lang === 'en' ? 'Burger & fries' : 'המבורגר וצ׳יפס', flex: 2, cls: 'bg-timber text-ink-inverse' },
        ...(addLaser
          ? [{ key: 'laser', label: lang === 'en' ? 'Laser Tag' : 'לייזר טאג', flex: 1.4, cls: 'bg-laser text-ink-inverse' }]
          : []),
      ];

  return (
    <SubpageShell>
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Parties' : 'ימי הולדת ובר/בת מצווה'}
        onNavigate={onNavigate}
      />

      <div className="max-w-2xl space-y-4">
        <h1
          id="page-heading"
          tabIndex={-1}
          className="font-display font-extrabold text-ink"
          style={{ fontSize: 'var(--text-hero)' }}
        >
          {lang === 'en' ? 'Parties' : 'ימי הולדת ובר/בת מצווה'}
        </h1>
        <p className="accent-script text-2xl text-ember-text">
          {lang === 'en'
            ? 'The party they’ll talk about all year.'
            : 'המסיבה שידברו עליה כל השנה.'}
        </p>
        <p className="text-lg text-muted leading-relaxed">
          {lang === 'en'
            ? 'We handle the bowling, the games, the food, the drinks, and the decorations in your own reserved party area. You bring the birthday cake, show up, and celebrate.'
            : 'אנחנו דואגים לבאולינג, למשחקים, לאוכל, לשתייה ולקישוטים באזור אירועים שמור. אתם מביאים את העוגה, מגיעים וחוגגים.'}
        </p>
      </div>

      <ParallaxFrame
        paused={motionPaused}
        priority
        src={venuePhotos.birthdayMezzanine}
        alt={galleryPhotos[2].alt[lang]}
        className="aspect-[2000/1116] rounded-2xl"
      />

      {/* Interactive Party Configurator with Animated Breakdown Strip & Rolling Scoreboard */}
      <Reveal paused={motionPaused} className="surface-dark scoreboard-dot-grid rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-extrabold text-gold">
              {lang === 'en' ? 'Configure your celebration' : 'בנו את החגיגה שלכם'}
            </h2>
            <p className="text-sm text-ink-inverse-muted">
              {isBirthday
                ? lang === 'en'
                  ? '2 hours · up to 20 children'
                  : 'שעתיים · עד 20 ילדים'
                : lang === 'en'
                  ? '5 hours · up to 50 children'
                  : '5 שעות · עד 50 ילדים'}
            </p>
          </div>
          <Tabs
            dark
            layoutId="partyPkgSwitch"
            label={lang === 'en' ? 'Party package' : 'סוג חבילה'}
            value={pkg}
            onChange={(next) => setPkg(next)}
            options={[
              { value: 'birthday', label: lang === 'en' ? 'Birthday Party' : 'יום הולדת' },
              { value: 'barMitzvah', label: lang === 'en' ? 'Bar / Bat Mitzvah' : 'בר / בת מצווה' },
            ]}
          />
        </div>

        {/* Animated proportional party flow bar */}
        <div className="flex flex-col sm:flex-row gap-2 overflow-hidden rounded-xl bg-inverse p-2 border border-hairline-inverse">
          {segments.map((seg) => (
            <motion.div
              key={seg.key}
              layout
              transition={SPRING_UI}
              style={{ flex: seg.flex }}
              className={`rounded-lg px-4 py-3 text-center text-xs sm:text-sm font-bold whitespace-nowrap ${seg.cls}`}
            >
              {seg.label}
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-2">
          <label className="flex min-h-14 items-center gap-3 rounded-xl bg-inverse-elev border border-hairline-inverse px-5 py-3 cursor-pointer">
            <input
              type="checkbox"
              checked={addLaser}
              onChange={(e) => setAddLaser(e.target.checked)}
              className="h-5 w-5 accent-gold shrink-0"
            />
            <span className="text-sm font-bold text-ink-inverse tabular">
              {lang === 'en'
                ? `Add Laser Tag for the group (+₪${fmt.format(laserPrice)})`
                : `הוספת לייזר טאג לקבוצה (+₪${fmt.format(laserPrice)})`}
            </span>
          </label>

          <div className="text-start sm:text-end">
            <p className="text-xs font-semibold text-ink-inverse-muted">
              {lang === 'en' ? 'Opening package price' : 'מחיר פתיחה לחבילה'}
            </p>
            <p className="font-display text-4xl sm:text-5xl font-extrabold text-gold tabular leading-none">
              <RollingNumber value={`₪${fmt.format(totalPrice)}`} />
            </p>
          </div>
        </div>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        <Reveal paused={motionPaused} className="rounded-2xl bg-container p-6 space-y-3">
          <h2 className="font-display text-2xl font-bold text-ink">
            {lang === 'en' ? 'Birthday Party' : 'יום הולדת'}
          </h2>
          <p className="text-base text-muted leading-relaxed tabular">
            {lang === 'en'
              ? '2 hours, up to 20 children. Includes 1 hour of bowling, one VR game per child, a hot dog and fries for each child, drinks, and decorations. ₪2,000 opening price. Add a laser tag game for the group: +₪700.'
              : 'שעתיים, עד 20 ילדים. כולל שעת באולינג, משחק VR לכל ילד, נקניקייה וצ׳יפס, שתייה וקישוטים. מחיר פתיחה ₪2,000. תוספת לייזר טאג לקבוצה: +₪700.'}
          </p>
          <p className="font-display text-3xl font-extrabold text-ember-text tabular">
            {packages.birthday.price}
          </p>
        </Reveal>

        <Reveal delay={60} paused={motionPaused} className="rounded-2xl bg-container p-6 space-y-3">
          <h2 className="font-display text-2xl font-bold text-ink">
            {lang === 'en' ? 'Bar Mitzvah Party' : 'בר / בת מצווה'}
          </h2>
          <p className="text-base text-muted leading-relaxed tabular">
            {lang === 'en'
              ? '5 hours, up to 50 children. Includes 2 hours of bowling, one VR game per child, a hamburger and fries for each child, drinks, and decorations. ₪6,000 opening price. Add a laser tag game for the group: +₪1,750.'
              : '5 שעות, עד 50 ילדים. כולל שעתיים באולינג, משחק VR לכל ילד, המבורגר וצ׳יפס, שתייה וקישוטים. מחיר פתיחה ₪6,000. תוספת לייזר טאג לקבוצה: +₪1,750.'}
          </p>
          <p className="font-display text-3xl font-extrabold text-ember-text tabular">
            {packages.barMitzvah.price}
          </p>
        </Reveal>
      </div>

      <p className="text-base text-muted max-w-[65ch]">
        {lang === 'en'
          ? 'Extra children, more food, extra time, and more VR or laser tag can all be added. Join the Birthday Club for a birthday-month greeting, an offer, and early access to the busiest party dates.'
          : 'ניתן להוסיף ילדים נוספים, עוד אוכל, עוד זמן ועוד VR או לייזר טאג. הצטרפו למועדון ימי ההולדת לברכה, הטבה וגישה מוקדמת לתאריכים מבוקשים.'}
      </p>

      <section className="space-y-4 border-t border-hairline pt-10">
        <h2 className="font-display text-3xl font-bold text-ink">
          {lang === 'en' ? 'Check a Date' : 'בדיקת תאריך'}
        </h2>
        <InquiryForm lang={lang} variant="party" />
      </section>
    </SubpageShell>
  );
}

export function GroupsEventsPage({ lang, motionPaused, onNavigate }: PageProps) {
  const [addVr, setAddVr] = useState(false);

  return (
    <SubpageShell>
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Groups & Events' : 'קבוצות ואירועים'}
        onNavigate={onNavigate}
      />

      <div className="max-w-2xl space-y-4">
        <h1
          id="page-heading"
          tabIndex={-1}
          className="font-display font-extrabold text-ink"
          style={{ fontSize: 'var(--text-hero)' }}
        >
          {lang === 'en' ? 'Groups & Events' : 'קבוצות ואירועים'}
        </h1>
        <p className="accent-script text-2xl text-ember-text">
          {lang === 'en' ? 'Get your people talking.' : 'גורמים לאנשים שלכם לדבר.'}
        </p>
        <p className="text-lg text-muted leading-relaxed">
          {lang === 'en'
            ? 'Bowling and laser tag are the easiest team-builders there are: everyone can play, and everyone ends up laughing.'
            : 'באולינג ולייזר טאג הם פעילויות הגיבוש הכי קלות שיש: כולם יכולים לשחק, וכולם יוצאים מחייכים.'}
        </p>
      </div>

      <ParallaxFrame
        paused={motionPaused}
        priority
        src={venuePhotos.laserTagBalcony}
        alt={galleryPhotos[4].alt[lang]}
        className="aspect-[2000/1116] rounded-2xl"
      />

      <div className="rounded-2xl bg-container p-6 sm:p-8 space-y-5">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-ink">
            {lang === 'en'
              ? 'Corporate Event (2 hours, up to 10 adults)'
              : 'אירוע חברה (שעתיים, עד 10 מבוגרים)'}
          </h2>
          <p className="text-base text-muted leading-relaxed tabular">
            {lang === 'en'
              ? '1 hour of bowling, a laser tag game per person, a hamburger, and two large sodas each. ₪1,300 opening price. Add a VR game for the group: +₪375. Larger groups can combine packages, book a custom event, or book the whole venue.'
              : 'שעת באולינג, משחק לייזר טאג לכל משתתף, המבורגר ושתי כוסות שתייה גדולות. מחיר פתיחה ₪1,300. תוספת VR לקבוצה: +₪375. קבוצות גדולות יכולות לשלב חבילות או לשריין את כל המקום.'}
          </p>
        </div>

        <label className="flex min-h-14 items-center justify-between gap-4 rounded-xl bg-elevated border border-field px-5 py-3 cursor-pointer">
          <span className="text-sm font-bold text-ink tabular">
            {lang === 'en' ? 'Add VR game for the group (+₪375)' : 'הוספת משחק VR לקבוצה (+₪375)'}
          </span>
          <input
            type="checkbox"
            checked={addVr}
            onChange={(e) => setAddVr(e.target.checked)}
            className="h-5 w-5 accent-pine shrink-0"
          />
        </label>

        <p className="font-display text-3xl font-extrabold text-ember-text tabular">
          <RollingNumber value={`₪${fmt.format(addVr ? 1675 : 1300)}`} />
        </p>
      </div>

      <div className="space-y-4 max-w-[65ch]">
        <p className="text-base text-ink leading-relaxed">
          {lang === 'en'
            ? 'We also host schools, youth movements, end-of-year events, and organizations of every kind. Tell us about your group and we’ll build the afternoon around it.'
            : 'אנחנו מארחים גם בתי ספר, תנועות נוער, אירועי סוף שנה וארגונים מכל סוג. ספרו לנו על הקבוצה ונבנה סביבה את האירוע.'}
        </p>
        <p className="text-sm text-muted leading-relaxed">
          {lang === 'en'
            ? 'For local businesses: sponsor a Wine & Bowl or Beer & Bowl night or a monthly tournament, or advertise on our scoring screens, menu boards, and lobby signs.'
            : 'לעסקים מקומיים: חסות לערבי Wine & Bowl או Beer & Bowl, טורניר חודשי או פרסום על מסכי הניקוד, לוחות התפריט ושלטי הלובי.'}
        </p>
      </div>

      <Button variant="ember" onClick={() => onNavigate('contact')}>
        {lang === 'en' ? 'Contact us for options' : 'צרו קשר לפרטים'}
      </Button>
    </SubpageShell>
  );
}

export function SoldiersPage({ lang, motionPaused, onNavigate }: PageProps) {
  return (
    <SubpageShell>
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Soldiers & IDF' : 'חיילים וצה״ל'}
        onNavigate={onNavigate}
      />

      <div className="max-w-2xl space-y-4">
        <h1
          id="page-heading"
          tabIndex={-1}
          className="font-display font-extrabold text-ink"
          style={{ fontSize: 'var(--text-hero)' }}
        >
          {lang === 'en' ? 'Soldiers & IDF' : 'חיילים וצה״ל'}
        </h1>
        <p className="accent-script text-2xl text-pine">
          {lang === 'en' ? 'Your evening off, sorted.' : 'הערב החופשי שלכם, מסודר.'}
        </p>
        <p className="text-lg text-muted leading-relaxed">
          {lang === 'en'
            ? 'Serving in the Golan? Come bowl, play laser tag or VR, and grab a burger with your friends. Soldiers get 30% off with valid IDF ID.'
            : 'משרתים בגולן? בואו לשחק באולינג, לייזר טאג או VR ולאכול המבורגר עם החברים. חיילים מקבלים 30% הנחה בהצגת חוגר.'}
        </p>
      </div>

      <ParallaxFrame
        paused={motionPaused}
        priority
        src={venuePhotos.laserTagEntrance}
        alt={galleryPhotos[5].alt[lang]}
        className="aspect-[2000/1116] rounded-2xl"
      />

      <div className="surface-pine-band rounded-2xl p-6 sm:p-8 space-y-2">
        <h2 className="font-display text-2xl font-bold text-gold tabular">
          {lang === 'en' ? '30% off with valid IDF ID' : '30% הנחה בהצגת חוגר בתוקף'}
        </h2>
        <p className="text-base text-ink-inverse/90 tabular">
          {lang === 'en'
            ? 'Unit outings and gibushim: bring 20 to 50 soldiers for laser tag, bowling, VR, and food.'
            : 'ימי גיבוש וימי יחידה: הביאו 20 עד 50 חיילים ללייזר טאג, באולינג, VR ואוכל.'}
        </p>
      </div>

      <Button variant="ember" onClick={() => onNavigate('contact')}>
        {lang === 'en' ? 'Plan a unit outing' : 'תאמו יום יחידה'}
      </Button>
    </SubpageShell>
  );
}

export function CampsPage({ lang, motionPaused, onNavigate }: PageProps) {
  return (
    <SubpageShell>
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Camps' : 'קייטנות'}
        onNavigate={onNavigate}
      />

      <div className="max-w-2xl space-y-4">
        <h1
          id="page-heading"
          tabIndex={-1}
          className="font-display font-extrabold text-ink"
          style={{ fontSize: 'var(--text-hero)' }}
        >
          {lang === 'en' ? 'Camps' : 'קייטנות'}
        </h1>
        <p className="accent-script text-2xl text-ember-text">
          {lang === 'en' ? 'Holiday mornings, handled.' : 'בקרי החופשה, מסודרים.'}
        </p>
        <p className="text-lg text-muted leading-relaxed tabular">
          {lang === 'en'
            ? 'Bowling and gaming camps, Sunday to Thursday, 9:00 AM to 12:00 PM, during summer vacation (7 weeks), Chanukah, and the week before Pesach. Kids get bowling instruction, VR arena time, and snacks, in groups by grade: 3–4, 5–6, 7–8, and 9–10 (minimum 5 children per group).'
            : 'קייטנות באולינג וגיימינג, א׳–ה׳ 09:00–12:00, בחופש הגדול (7 שבועות), חנוכה והשבוע שלפני פסח. קבוצות לפי כיתות ג׳–ד׳, ה׳–ו׳, ז׳–ח׳ ו-ט׳–י׳ (מינימום 5 ילדים בקבוצה).'}
        </p>
      </div>

      <ParallaxFrame
        paused={motionPaused}
        priority
        src={venuePhotos.birthdayMezzanine}
        alt={galleryPhotos[2].alt[lang]}
        className="aspect-[2000/1116] rounded-2xl"
      />

      <div className="rounded-2xl bg-container p-6 sm:p-8">
        <p className="font-display text-3xl font-extrabold text-ember-text tabular">
          {packages.camp.price}{' '}
          <span className="text-lg font-semibold text-ink">
            {lang === 'en' ? 'per child per week' : 'לילד לשבוע'}
          </span>
        </p>
      </div>

      <Button variant="pine" onClick={() => onNavigate('contact')}>
        {lang === 'en' ? 'Ask about camp dates' : 'בירור תאריכי קייטנה'}
      </Button>
    </SubpageShell>
  );
}
