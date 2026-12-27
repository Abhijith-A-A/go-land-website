import { useState } from 'react';
import { InquiryForm } from '../components/InquiryForm';
import { BrushDivider } from '../components/BrushDivider';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ParallaxFrame, Reveal } from '../components/MotionPrimitives';
import { galleryPhotos, venuePhotos } from '../data/photos';
import { packages } from '../data/prices';
import type { PageId } from '../data/nav';

interface PageProps {
  lang: 'en' | 'he';
  onNavigate: (page: PageId) => void;
}

export function PartiesPage({ lang, onNavigate }: PageProps) {
  return (
    <div className="space-y-8">
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Parties' : 'ימי הולדת ובר/בת מצווה'}
        onNavigate={onNavigate}
      />

      <div className="space-y-2 max-w-2xl">
        <p className="font-script text-2xl text-[#C86D2D]">
          {lang === 'en' ? "The party they'll talk about all year." : 'המסיבה שידברו עליה כל השנה.'}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
          {lang === 'en' ? 'Parties' : 'ימי הולדת ובר/בת מצווה'}
        </h1>
        <p className="text-base text-[#2B231D] leading-relaxed">
          {lang === 'en'
            ? 'We handle the bowling, the games, the food, the drinks and the decorations, in your own reserved party area. You bring the birthday cake, show up, and celebrate.'
            : 'אנחנו דואגים לבאולינג, למשחקים, לאוכל, לשתייה ולקישוטים באזור אירועים שמור. אתם מביאים את העוגה, מגיעים וחוגגים.'}
        </p>
      </div>

      <ParallaxFrame
        src={venuePhotos.birthdayMezzanine}
        alt={galleryPhotos[2].alt[lang]}
        className="aspect-[16/9] rounded-[26px] hairline-card elev-2"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Reveal className="rounded-[24px] bg-[#EDE2CE] hairline-card p-6 space-y-3">
          <h2 className="font-display text-2xl font-bold">
            {lang === 'en' ? 'Birthday Party' : 'יום הולדת'}
          </h2>
          <p className="text-sm text-[#2B231D] leading-relaxed">
            {lang === 'en'
              ? '2 hours, up to 20 children. Includes 1 hour of bowling, one VR game per child, a hot dog and fries for each child, drinks and decorations. ₪2,000 opening price. Add a laser tag game for the group: + ₪700.'
              : 'שעתיים, עד 20 ילדים. כולל שעת באולינג, משחק VR לכל ילד, נקניקייה וצ׳יפס, שתייה וקישוטים. מחיר פתיחה ₪2,000. תוספת לייזר טאג לקבוצה: +₪700.'}
          </p>
          <p className="font-display text-2xl font-extrabold text-[#C86D2D]">
            {packages.birthday.price}
          </p>
        </Reveal>

        <Reveal delay={70} className="rounded-[24px] bg-[#EDE2CE] hairline-card p-6 space-y-3">
          <h2 className="font-display text-2xl font-bold">
            {lang === 'en' ? 'Bar Mitzvah Party' : 'בר / בת מצווה'}
          </h2>
          <p className="text-sm text-[#2B231D] leading-relaxed">
            {lang === 'en'
              ? '5 hours, up to 50 children. Includes 2 hours of bowling, one VR game per child, a hamburger and fries for each child, drinks and decorations. ₪6,000 opening price. Add a laser tag game for the group: +₪1,750.'
              : '5 שעות, עד 50 ילדים. כולל שעתיים באולינג, משחק VR לכל ילד, המבורגר וצ׳יפס, שתייה וקישוטים. מחיר פתיחה ₪6,000. תוספת לייזר טאג לקבוצה: +₪1,750.'}
          </p>
          <p className="font-display text-2xl font-extrabold text-[#C86D2D]">
            {packages.barMitzvah.price}
          </p>
        </Reveal>
      </div>

      <p className="text-sm text-[#655548]">
        {lang === 'en'
          ? 'Extra children, more food, extra time and more VR or laser tag can all be added. Join the Birthday Club for a birthday-month greeting, an offer, and early access to the busiest party dates.'
          : 'ניתן להוסיף ילדים נוספים, עוד אוכל, עוד זמן ועוד VR או לייזר טאג. הצטרפו למועדון ימי ההולדת לברכה, הטבה וגישה מוקדמת לתאריכים מבוקשים.'}
      </p>

      <BrushDivider />

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold">
          {lang === 'en' ? 'Check a Date' : 'בדיקת תאריך'}
        </h2>
        <InquiryForm lang={lang} variant="party" />
      </section>
    </div>
  );
}

export function GroupsEventsPage({ lang, onNavigate }: PageProps) {
  const [addVr, setAddVr] = useState(false);

  return (
    <div className="space-y-8">
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Groups & Events' : 'קבוצות ואירועים'}
        onNavigate={onNavigate}
      />

      <div className="space-y-2 max-w-2xl">
        <p className="font-script text-2xl text-[#C86D2D]">
          {lang === 'en' ? 'Get your people talking.' : 'גורמים לאנשים שלכם לדבר.'}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
          {lang === 'en' ? 'Groups & Events' : 'קבוצות ואירועים'}
        </h1>
        <p className="text-base text-[#2B231D]">
          {lang === 'en'
            ? 'Bowling and laser tag are the easiest team-builders there are: everyone can play, and everyone ends up laughing.'
            : 'באולינג ולייזר טאג הם פעילויות הגיבוש הכי קלות שיש: כולם יכולים לשחק, וכולם יוצאים מחייכים.'}
        </p>
      </div>

      <ParallaxFrame
        src={venuePhotos.laserTagBalcony}
        alt={galleryPhotos[4].alt[lang]}
        className="aspect-[16/9] rounded-[26px] hairline-card elev-2"
      />

      <div className="rounded-[26px] bg-[#EDE2CE] hairline-card p-6 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold">
            {lang === 'en'
              ? 'Corporate Event (2 hours, up to 10 adults)'
              : 'אירוע חברה (שעתיים, עד 10 מבוגרים)'}
          </h2>
          <p className="mt-1.5 text-sm text-[#2B231D] leading-relaxed">
            {lang === 'en'
              ? '1 hour of bowling, a laser tag game per person, a hamburger and two large sodas each. ₪1,300 opening price. Add a VR game for the group: +₪375. Larger groups can combine packages, book a custom event, or book the whole venue.'
              : 'שעת באולינג, משחק לייזר טאג לכל משתתף, המבורגר ושתי כוסות שתייה גדולות. מחיר פתיחה ₪1,300. תוספת VR לקבוצה: +₪375. קבוצות גדולות יכולות לשלב חבילות או לשריין את כל המקום.'}
          </p>
        </div>

        <label className="flex items-center justify-between gap-3 rounded-2xl bg-[#F7F1E5] hairline-card px-4 py-3 cursor-pointer">
          <span className="text-sm font-bold text-[#1F1B17]">
            {lang === 'en' ? 'Add VR game for the group (+₪375)' : 'הוספת משחק VR לקבוצה (+₪375)'}
          </span>
          <input
            type="checkbox"
            checked={addVr}
            onChange={(e) => setAddVr(e.target.checked)}
            className="h-5 w-5 accent-[#2E4D36]"
          />
        </label>

        <p className="font-display text-2xl font-extrabold text-[#C86D2D]">
          ₪{(addVr ? 1675 : 1300).toLocaleString()}
        </p>
      </div>

      <p className="text-base text-[#2B231D]">
        {lang === 'en'
          ? "We also host schools, youth movements, end-of-year events and organizations of every kind. Tell us about your group and we'll build the afternoon around it."
          : 'אנחנו מארחים גם בתי ספר, תנועות נוער, אירועי סוף שנה וארגונים מכל סוג.'}
      </p>

      <p className="text-sm text-[#655548]">
        {lang === 'en'
          ? 'For local businesses: sponsor a Wine & Bowl or Beer & Bowl night or a monthly tournament, or advertise on our scoring screens, menu boards and lobby signs. Contact us for options.'
          : 'לעסקים מקומיים: חסות לערבי Wine & Bowl או Beer & Bowl, טורניר חודשי או פרסום על מסכי הניקוד, לוחות התפריט ושלטי הלובי.'}
      </p>

      <button
        type="button"
        onClick={() => onNavigate('contact')}
        className="pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
      >
        {lang === 'en' ? 'Contact us for options' : 'צרו קשר לפרטים'}
      </button>
    </div>
  );
}

export function SoldiersPage({ lang, onNavigate }: PageProps) {
  return (
    <div className="space-y-6">
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Soldiers & IDF' : 'חיילים וצה״ל'}
        onNavigate={onNavigate}
      />

      <div className="space-y-2 max-w-2xl">
        <p className="font-script text-2xl text-[#2E4D36]">
          {lang === 'en' ? 'Your evening off, sorted.' : 'הערב החופשי שלכם, מסודר.'}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
          {lang === 'en' ? 'Soldiers & IDF' : 'חיילים וצה״ל'}
        </h1>
        <p className="text-base text-[#2B231D]">
          {lang === 'en'
            ? 'Serving in the Golan? Come bowl, play laser tag or VR, and grab a burger with your friends. Soldiers get 30% off with valid IDF ID.'
            : 'משרתים בגולן? בואו לשחק באולינג, לייזר טאג או VR ולאכול המבורגר עם החברים. חיילים מקבלים 30% הנחה בהצגת חוגר.'}
        </p>
      </div>

      <ParallaxFrame
        src={venuePhotos.laserTagEntrance}
        alt={galleryPhotos[5].alt[lang]}
        className="aspect-[16/9] rounded-[26px] hairline-card elev-2"
      />

      <div className="rounded-[24px] bg-[#2E4D36] text-[#F7F1E5] p-6 space-y-2">
        <h2 className="font-display text-xl font-bold text-[#D9A441]">
          {lang === 'en' ? '30% off with valid IDF ID' : '30% הנחה בהצגת חוגר בתוקף'}
        </h2>
        <p className="text-sm text-[#F7F1E5]/90">
          {lang === 'en'
            ? 'Unit outings and gibushim: bring 20 to 50 soldiers for laser tag, bowling, VR and food.'
            : 'ימי גיבוש וימי יחידה: הביאו 20 עד 50 חיילים ללייזר טאג, באולינג, VR ואוכל.'}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('contact')}
        className="pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5]"
      >
        {lang === 'en' ? 'Plan a unit outing' : 'תאמו יום יחידה'}
      </button>
    </div>
  );
}

export function CampsPage({ lang, onNavigate }: PageProps) {
  return (
    <div className="space-y-6">
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Camps' : 'קייטנות'}
        onNavigate={onNavigate}
      />

      <div className="space-y-2 max-w-2xl">
        <p className="font-script text-2xl text-[#C86D2D]">
          {lang === 'en' ? 'Holiday mornings, handled.' : 'בקרי החופשה, מסודרים.'}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
          {lang === 'en' ? 'Camps' : 'קייטנות'}
        </h1>
        <p className="text-base text-[#2B231D] leading-relaxed">
          {lang === 'en'
            ? 'Bowling and gaming camps, Sunday to Thursday, 9:00 AM to 12:00 PM, during summer vacation (7 weeks), Chanukah and the week before Pesach. Kids get bowling instruction, VR arena time and snacks, in groups by grade: 3–4, 5–6, 7–8 and 9–10 (minimum 5 children per group).'
            : 'קייטנות באולינג וגיימינג, א׳–ה׳ 09:00–12:00, בחופש הגדול (7 שבועות), חנוכה והשבוע שלפני פסח. קבוצות לפי כיתות ג׳–ד׳, ה׳–ו׳, ז׳–ח׳ ו-ט׳–י׳ (מינימום 5 ילדים בקבוצה).'}
        </p>
      </div>

      <ParallaxFrame
        src={venuePhotos.birthdayMezzanine}
        alt={galleryPhotos[2].alt[lang]}
        className="aspect-[16/9] rounded-[26px] hairline-card elev-2"
      />

      <div className="rounded-[24px] bg-[#EDE2CE] hairline-card p-6">
        <p className="font-display text-2xl font-extrabold text-[#C86D2D]">
          {packages.camp.price}{' '}
          <span className="text-base font-semibold text-[#2B231D]">
            {lang === 'en' ? 'per child per week' : 'לילד לשבוע'}
          </span>
        </p>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('contact')}
        className="pressable min-h-[46px] rounded-full bg-[#2E4D36] px-6 text-sm font-bold text-[#F7F1E5]"
      >
        {lang === 'en' ? 'Ask about camp dates' : 'בירור תאריכי קייטנה'}
      </button>
    </div>
  );
}
