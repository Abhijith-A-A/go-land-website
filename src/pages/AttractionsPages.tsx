import { BrushDivider } from '../components/BrushDivider';
import { PhotoPlaceholder } from '../components/PhotoPlaceholder';
import type { PageId } from '../data/nav';

interface PageProps {
  lang: 'en' | 'he';
  onNavigate: (page: PageId) => void;
}

export function BowlingPage({ lang, onNavigate }: PageProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-2 max-w-2xl">
        <p className="font-script text-2xl text-[#C86D2D]">
          {lang === 'en' ? 'Ten lanes. Every age. Shoes included.' : 'עשרה מסלולים. לכל גיל. כולל נעליים.'}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
          {lang === 'en' ? 'Bowling' : 'באולינג'}
        </h1>
        <p className="text-base text-[#2B231D]">
          {lang === 'en'
            ? 'Our ten modern lanes have electronic scoring, comfortable lane seating and balls for every age and skill level, from first-timers to league regulars. Shoe rental is included in every price, and food and drinks come straight to your lane.'
            : 'עשרת המסלולים המודרניים שלנו כוללים ניקוד אלקטרוני, ישיבה נוחה וכדורים לכל גיל ורמה. השכרת נעליים כלולה בכל מחיר, והאוכל והשתייה מגיעים ישירות למסלול.'}
        </p>
      </div>

      <PhotoPlaceholder label="10 Modern Bowling Lanes" aspect="wide" accent="warm" />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-5 space-y-1.5">
          <h2 className="font-display text-xl font-bold text-[#1F1B17]">
            {lang === 'en' ? '3-Hour Power Play!' : 'פאוור פליי 3 שעות!'}
          </h2>
          <p className="text-sm text-[#2B231D]">
            {lang === 'en'
              ? 'Unlimited bowling Sunday to Thursday, 1:00 to 4:00 PM, for ₪80 per person. Perfect for retirees, parents with little ones, students and anyone who works from home. (Not available during summer or school holidays.)'
              : 'באולינג ללא הגבלה א׳–ה׳, 13:00–16:00, ב-₪80 לאדם. מושלם לגמלאים, הורים עם קטנטנים, סטודנטים ועובדים מהבית. (לא זמין בקיץ ובחופשות בית ספר.)'}
          </p>
        </div>

        <div className="rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-5 space-y-1.5">
          <h2 className="font-display text-xl font-bold text-[#1F1B17]">
            {lang === 'en' ? 'Bowling League' : 'ליגת באולינג'}
          </h2>
          <p className="text-sm text-[#2B231D]">
            {lang === 'en'
              ? 'Mondays and Wednesdays, 7:00 to 10:00 PM. Unlimited league bowling for ₪500 a month.'
              : 'ימי שני ורביעי, 19:00–22:00. באולינג ליגה ללא הגבלה ב-₪500 לחודש.'}
          </p>
        </div>

        <div className="rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-5 space-y-1.5">
          <h2 className="font-display text-xl font-bold text-[#1F1B17]">
            {lang === 'en' ? 'Erev Shabbat Bowling!' : 'באולינג ערב שבת!'}
          </h2>
          <p className="text-sm text-[#2B231D]">
            {lang === 'en'
              ? 'Summer Fridays: a family of four gets one game of bowling, two hamburgers and two hot dogs for ₪250.'
              : 'שישי בקיץ: משפחה של ארבעה מקבלת משחק באולינג אחד, שני המבורגרים ושתי נקניקיות ב-₪250.'}
          </p>
        </div>

        <div className="rounded-[24px] bg-[#2E4D36] text-[#F7F1E5] p-5 space-y-1.5">
          <h2 className="font-display text-xl font-bold text-[#F7F1E5]">
            {lang === 'en' ? 'Punch card' : 'כרטיסייה'}
          </h2>
          <p className="text-sm text-[#F7F1E5]/90">
            {lang === 'en'
              ? 'Bowl 10 games, the 11th is free.'
              : 'שחקו 10 משחקים, ה-11 בחינם.'}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('prices-hours')}
        className="pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5]"
      >
        {lang === 'en' ? 'See Prices & Hours' : 'מחירים ושעות'}
      </button>
    </div>
  );
}

export function VRArenaPage({ lang, onNavigate }: PageProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-2 max-w-2xl">
        <p className="font-script text-2xl text-[#0284C7]">
          {lang === 'en' ? 'Step inside the game, together.' : 'נכנסים לתוך המשחק, ביחד.'}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
          {lang === 'en' ? 'VR Arena' : 'זירת VR'}
        </h1>
        <p className="text-base text-[#2B231D]">
          {lang === 'en'
            ? "Our 6-player VR arena brings you and your friends into immersive virtual worlds for cooperative missions, head-to-head battles and team adventures. It's as social as bowling and as cinematic as a blockbuster."
            : 'זירת ה-VR שלנו ל-6 שחקנים מביאה אתכם ואת החברים לעולמות וירטואליים למשימות שיתופיות, קרבות והרפתקאות צוות.'}
        </p>
      </div>

      <div className="iris-reveal">
        <PhotoPlaceholder
          label="6-Player Multiplayer VR Worlds"
          sublabel="Neon cyan accent framed inside the warm lodge"
          aspect="wide"
          accent="vr"
        />
      </div>

      <div className="rounded-[24px] bg-[#EDE2CE] border border-[#38BDF8]/45 p-5 grid gap-3 sm:grid-cols-3">
        <div>
          <span className="text-xs uppercase font-bold text-[#655548]">
            {lang === 'en' ? 'Duration' : 'משך משחק'}
          </span>
          <p className="font-display text-lg font-bold">
            {lang === 'en' ? '15 minutes' : '15 דקות'}
          </p>
        </div>
        <div>
          <span className="text-xs uppercase font-bold text-[#655548]">
            {lang === 'en' ? 'Group size' : 'כמות שחקנים'}
          </span>
          <p className="font-display text-lg font-bold">
            {lang === 'en' ? 'Up to 6 players' : 'עד 6 שחקנים'}
          </p>
        </div>
        <div>
          <span className="text-xs uppercase font-bold text-[#655548]">
            {lang === 'en' ? 'Age range' : 'טווח גילאים'}
          </span>
          <p className="font-display text-lg font-bold">
            {lang === 'en' ? 'Minimum 8 • Maximum 99' : 'מגיל 8 עד 99'}
          </p>
        </div>
      </div>

      <BrushDivider />

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5]"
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
  return (
    <div className="space-y-8">
      <div className="space-y-2 max-w-2xl">
        <p className="font-script text-2xl text-[#7E22CE]">
          {lang === 'en' ? 'Suit up. Team up. Light it up.' : 'מתלבשים. מתחברים. נדלקים.'}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
          {lang === 'en' ? 'Laser Tag' : 'לייזר טאג'}
        </h1>
        <p className="text-base text-[#2B231D]">
          {lang === 'en'
            ? "Our themed laser tag arena has professional vests, phasers and electronic scoring. It's the best birthday activity there is for ages 8 to 14, a favorite with teens and young adults, and a team-builder for offices and IDF units. No more driving an hour to play."
            : 'זירת הלייזר טאג המעוצבת שלנו כוללת אפודים מקצועיים, רובי לייזר וניקוד אלקטרוני. הפעילות המושלמת לימי הולדת, בני נוער, משרדים ויחידות צה״ל.'}
        </p>
      </div>

      <div className="iris-reveal">
        <PhotoPlaceholder
          label="Two-Level Themed Laser Tag Arena"
          sublabel="Neon purple accent framed inside the warm lodge"
          aspect="wide"
          accent="laser"
        />
      </div>

      <div className="rounded-[24px] bg-[#EDE2CE] border border-[#A855F7]/45 p-5 space-y-4">
        <p className="font-display text-lg font-bold text-[#1F1B17]">
          {lang === 'en'
            ? 'Two levels, real cover, many ways to play.'
            : 'שתי קומות, מחסות אמיתיים, הרבה דרכים לשחק.'}
        </p>
        <p className="text-sm text-[#2B231D]">
          {lang === 'en'
            ? 'Over 17 game modes including solo elimination, teams, capture the flag, zombies, vampires, commanders, and many more!'
            : 'יותר מ-17 מצבי משחק כולל סולו, קבוצות, תפוס את הדגל, זומבים, ערפדים, מפקדים ועוד!'}
        </p>
        <div className="grid gap-3 sm:grid-cols-3 pt-1">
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
          className="pressable min-h-[46px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5]"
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
          className="pressable min-h-[46px] rounded-full border border-[#5A3D28]/30 bg-[#F7F1E5] px-6 text-sm font-bold text-[#1F1B17]"
        >
          {lang === 'en' ? 'Ask about tournaments and leagues' : 'טורנירים וליגות'}
        </button>
      </div>
    </div>
  );
}
