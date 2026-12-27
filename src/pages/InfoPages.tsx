import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Info, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { mainItems, sidesAndDrinks } from '../data/menu';
import { fullPriceTable } from '../data/prices';
import { openingHours, peakNote, shabbatNote } from '../data/hours';
import { siteConfig } from '../data/siteConfig';
import { InquiryForm } from '../components/InquiryForm';
import { BrushDivider } from '../components/BrushDivider';
import { EASE_OUT, SegmentedControl } from '../components/MotionPrimitives';
import { useToast } from '../components/ToastProvider';

export function FoodBarPage({ lang }: { lang: 'en' | 'he' }) {
  const [tab, setTab] = useState<'mains' | 'sides'>('mains');
  const [kosherPop, setKosherPop] = useState(false);
  const items = tab === 'mains' ? mainItems : sidesAndDrinks;

  return (
    <div className="space-y-8">
      <div className="space-y-2 max-w-2xl">
        <p className="font-script text-2xl text-[#C86D2D]">
          {lang === 'en' ? 'Kosher food made for sharing.' : 'אוכל כשר לחלוק ביחד.'}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
            {lang === 'en' ? 'Food & Bar' : 'אוכל ובר'}
          </h1>
          <div className="relative">
            <button
              type="button"
              onClick={() => setKosherPop((v) => !v)}
              className="pressable inline-flex items-center gap-1.5 rounded-full bg-[#2E4D36] px-3 py-1 text-xs font-bold text-[#F7F1E5]"
            >
              <Info className="h-3.5 w-3.5 text-[#D9A441]" />
              <span>{lang === 'en' ? 'Glatt Kosher' : 'גלאט כשר'}</span>
            </button>
            <AnimatePresence>
              {kosherPop && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute start-0 top-full mt-2 z-20 w-64 rounded-2xl bg-[#1F1B17] p-3 text-xs text-[#F7F1E5] elev-2 border border-[#D9A441]/30"
                >
                  {lang === 'en'
                    ? 'Glatt kosher meat kitchen certified by Moatza Datit Golan.'
                    : 'מטבח בשרי גלאט כשר בהשגחת המועצה הדתית גולן.'}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <p className="text-base text-[#2B231D] leading-relaxed">
          {lang === 'en'
            ? 'Our Glatt kosher meat kitchen (certified by Moatza Datit Golan) serves the food you actually want on a night out, in our dining area or delivered right to your lane. Adults can enjoy beer and wine at the bar.'
            : 'המטבח הבשרי הגלאט כשר שלנו (בהשגחת המועצה הדתית גולן) מגיש את האוכל שאתם באמת רוצים בערב בחוץ, במתחם הישיבה או ישירות למסלול.'}
        </p>
      </div>

      <SegmentedControl
        layoutId="foodMenuTabs"
        value={tab}
        onChange={setTab}
        options={[
          { value: 'mains', label: lang === 'en' ? 'Main items' : 'עיקריות' },
          { value: 'sides', label: lang === 'en' ? 'Sides, snacks & drinks' : 'תוספות, נשנושים ושתייה' },
        ]}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          className="rounded-[24px] overflow-hidden hairline-card bg-[#EDE2CE]"
        >
          {items.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-between gap-4 px-5 py-4 ${
                idx > 0 ? 'border-t border-[#5A3D28]/12' : ''
              }`}
            >
              <span className="font-semibold text-[#1F1B17]">{item.name[lang]}</span>
              <span className="font-display font-bold text-[#C86D2D] shrink-0">{item.price}</span>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      <p className="text-sm font-semibold text-[#2E4D36]">
        {lang === 'en' ? 'The kitchen is Glatt kosher.' : 'המטבח הוא גלאט כשר.'}
      </p>
    </div>
  );
}

export function PricesHoursPage({ lang }: { lang: 'en' | 'he' }) {
  const [view, setView] = useState<'both' | 'prices' | 'hours'>('both');

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
          {lang === 'en' ? 'Prices & Hours' : 'מחירים ושעות'}
        </h1>
        <SegmentedControl
          layoutId="pricesHoursFilter"
          value={view}
          onChange={setView}
          options={[
            { value: 'both', label: lang === 'en' ? 'All' : 'הכל' },
            { value: 'prices', label: lang === 'en' ? 'Prices' : 'מחירים' },
            { value: 'hours', label: lang === 'en' ? 'Hours' : 'שעות' },
          ]}
        />
      </div>

      {(view === 'both' || view === 'prices') && (
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold">
            {lang === 'en' ? 'Activity prices' : 'מחירי פעילויות'}
          </h2>
          <div className="rounded-[24px] overflow-hidden hairline-card bg-[#EDE2CE]">
            {fullPriceTable.map((row, idx) => (
              <div
                key={idx}
                className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-5 py-4 ${
                  idx > 0 ? 'border-t border-[#5A3D28]/12' : ''
                }`}
              >
                <span className="font-semibold text-[#1F1B17]">{row.activity[lang]}</span>
                <span className="font-display font-bold text-[#2E4D36]">{row.detail[lang]}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-[#655548]">{peakNote[lang]}</p>
        </section>
      )}

      {view === 'both' && <BrushDivider />}

      {(view === 'both' || view === 'hours') && (
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold">
            {lang === 'en' ? 'Opening hours' : 'שעות פתיחה'}
          </h2>
          <div className="rounded-[24px] overflow-hidden hairline-card bg-[#EDE2CE]">
            {openingHours.map((row, idx) => (
              <div
                key={idx}
                className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-5 py-4 ${
                  idx > 0 ? 'border-t border-[#5A3D28]/12' : ''
                }`}
              >
                <span className="font-semibold text-[#1F1B17]">{row.day[lang]}</span>
                <span className="text-sm sm:text-base text-[#2B231D]">{row.hours[lang]}</span>
              </div>
            ))}
          </div>
          <p className="text-sm font-semibold text-[#2E4D36]">{shabbatNote[lang]}</p>
        </section>
      )}
    </div>
  );
}

export function ContactPage({ lang }: { lang: 'en' | 'he' }) {
  const { showToast } = useToast();

  const copyAddress = () => {
    navigator.clipboard?.writeText(siteConfig.contact.address[lang]).catch(() => {});
    showToast({
      message: lang === 'en' ? 'Address copied!' : 'הכתובת הועתקה!',
      tone: 'success',
    });
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
          {lang === 'en' ? 'Contact' : 'צור קשר'}
        </h1>
        <div className="flex flex-wrap items-center gap-2 text-base text-[#2B231D]">
          <MapPin className="h-4 w-4 text-[#C86D2D]" />
          <span>{siteConfig.contact.address[lang]}</span>
          <button
            type="button"
            onClick={copyAddress}
            className="pressable inline-flex items-center gap-1 rounded-full bg-[#EDE2CE] px-3 py-1 text-xs font-bold text-[#1F1B17] hover:bg-[#E2D2B5]"
          >
            <Copy className="h-3 w-3" />
            {lang === 'en' ? 'Copy' : 'העתק'}
          </button>
        </div>
      </div>

      {/* Tap-to-call / WhatsApp / Waze / Google Maps */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <a
          href={siteConfig.contact.phoneHref}
          className="pressable min-h-[52px] rounded-2xl bg-[#EDE2CE] hairline-card px-4 py-3 flex items-center gap-3 font-bold text-sm text-[#1F1B17]"
        >
          <Phone className="h-5 w-5 text-[#C86D2D]" />
          <span dir="ltr">{siteConfig.contact.phoneDisplay}</span>
        </a>
        <a
          href={siteConfig.contact.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="pressable min-h-[52px] rounded-2xl bg-[#2E4D36] px-4 py-3 flex items-center gap-3 font-bold text-sm text-[#F7F1E5]"
        >
          <MessageCircle className="h-5 w-5 text-[#D9A441]" />
          <span>WhatsApp</span>
        </a>
        <a
          href={siteConfig.contact.wazeUrl}
          target="_blank"
          rel="noreferrer"
          className="pressable min-h-[52px] rounded-2xl bg-[#EDE2CE] hairline-card px-4 py-3 flex items-center gap-3 font-bold text-sm text-[#1F1B17]"
        >
          <Navigation className="h-5 w-5 text-[#0284C7]" />
          <span>{lang === 'en' ? 'Open in Waze' : 'ניווט ב-Waze'}</span>
        </a>
        <a
          href={siteConfig.contact.googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="pressable min-h-[52px] rounded-2xl bg-[#EDE2CE] hairline-card px-4 py-3 flex items-center gap-3 font-bold text-sm text-[#1F1B17]"
        >
          <MapPin className="h-5 w-5 text-[#C86D2D]" />
          <span>Google Maps</span>
        </a>
      </div>

      {/* Map Embed Placeholder */}
      <div className="rounded-[24px] overflow-hidden hairline-card bg-[#EDE2CE] aspect-[16/7] flex items-center justify-center p-6 text-center text-sm text-[#655548] dot-grid">
        <div className="rounded-2xl bg-[#F7F1E5]/95 px-6 py-4 hairline-card">
          <MapPin className="h-7 w-7 text-[#C86D2D] mx-auto mb-2" />
          <p className="font-bold text-[#1F1B17]">{siteConfig.contact.address[lang]}</p>
          <p className="mt-1 text-xs">
            {lang === 'en'
              ? '[Map embed placeholder — Delek Mall, Katzrin]'
              : '[מקום להטמעת מפה — קניון דלק, קצרין]'}
          </p>
        </div>
      </div>

      <InquiryForm lang={lang} variant="contact" />
    </div>
  );
}

export function AboutPage({ lang }: { lang: 'en' | 'he' }) {
  return (
    <div className="space-y-6 max-w-2xl">
      <p className="font-script text-2xl text-[#C86D2D]">
        {lang === 'en' ? 'Built by neighbors, for neighbors.' : 'נבנה על ידי שכנים, למען שכנים.'}
      </p>
      <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
        {lang === 'en' ? 'About Us' : 'אודות'}
      </h1>
      <p className="text-base text-[#2B231D] leading-relaxed">
        {lang === 'en'
          ? 'GO.Land was founded by Alan and Chana Frazin, longtime Golan residents who wanted somewhere close to home where their own family, and yours, could get together. Every choice we make starts with one question: would we bring our own kids here?'
          : 'GO.Land נוסד על ידי אלן וחנה פרזין, תושבי הגולן ותיקים שרצו מקום קרוב לבית שבו המשפחה שלהם ושלכם יוכלו להיפגש.'}
      </p>
      <p className="text-base text-[#2B231D] leading-relaxed">
        {lang === 'en'
          ? 'We hire locally, buy locally, keep a Glatt kosher kitchen and Shabbat-observant hours, and give 10% of our positive cash flow to charity. We are building for the residents, not for transient tourism.'
          : 'אנחנו מעסיקים מקומית, קונים מקומית, שומרים על מטבח גלאט כשר ושעות שומרות שבת, ותורמים 10% מתזרים המזומנים החיובי לצדקה.'}
      </p>
    </div>
  );
}

export function AccessibilityPage({ lang }: { lang: 'en' | 'he' }) {
  return (
    <div className="space-y-5 max-w-2xl">
      <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
        {lang === 'en' ? 'Accessibility' : 'הצהרת נגישות'}
      </h1>
      <p className="text-base text-[#2B231D] leading-relaxed">
        {lang === 'en'
          ? 'GO.Land is committed to providing an accessible and welcoming experience for all visitors in Katzrin and online.'
          : 'GO.Land מחויב להעניק חוויה נגישה ומזמינה לכל המבקרים בקצרין ובאתר.'}
      </p>
      <div className="rounded-2xl bg-[#EDE2CE] hairline-card p-5 text-sm font-semibold text-[#1F1B17]">
        {siteConfig.placeholders.accessibilityCoordinator}
      </div>
    </div>
  );
}
