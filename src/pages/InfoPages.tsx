import { useState } from 'react';
import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { mainItems, sidesAndDrinks } from '../data/menu';
import { fullPriceTable } from '../data/prices';
import { openingHours, peakNote, shabbatNote } from '../data/hours';
import { siteConfig } from '../data/siteConfig';
import { InquiryForm } from '../components/InquiryForm';
import { BrushDivider } from '../components/BrushDivider';

export function FoodBarPage({ lang }: { lang: 'en' | 'he' }) {
  const [tab, setTab] = useState<'mains' | 'sides'>('mains');
  const items = tab === 'mains' ? mainItems : sidesAndDrinks;

  return (
    <div className="space-y-8">
      <div className="space-y-2 max-w-2xl">
        <p className="font-script text-2xl text-[#C86D2D]">
          {lang === 'en' ? 'Kosher food made for sharing.' : 'אוכל כשר לחלוק ביחד.'}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
          {lang === 'en' ? 'Food & Bar' : 'אוכל ובר'}
        </h1>
        <p className="text-base text-[#2B231D]">
          {lang === 'en'
            ? 'Our Glatt kosher meat kitchen (certified by Moatza Datit Golan) serves the food you actually want on a night out, in our dining area or delivered right to your lane. Adults can enjoy beer and wine at the bar.'
            : 'המטבח הבשרי הגלאט כשר שלנו (בהשגחת המועצה הדתית גולן) מגיש את האוכל שאתם באמת רוצים בערב בחוץ, במתחם הישיבה או ישירות למסלול.'}
        </p>
      </div>

      {/* Animated sliding pill tabs */}
      <div className="inline-flex rounded-full bg-[#EDE2CE] p-1 border border-[#5A3D28]/20">
        {[
          { id: 'mains' as const, label: lang === 'en' ? 'Main items' : 'עיקריות' },
          { id: 'sides' as const, label: lang === 'en' ? 'Sides, snacks & drinks' : 'תוספות, נשנושים ושתייה' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`pressable min-h-[42px] rounded-full px-5 text-sm font-bold transition-colors ${
              tab === t.id ? 'bg-[#2E4D36] text-[#F7F1E5]' : 'text-[#2B231D]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-[24px] overflow-hidden border border-[#5A3D28]/20 bg-[#EDE2CE]">
        {items.map((item, idx) => (
          <div
            key={idx}
            className={`flex items-center justify-between gap-4 px-5 py-4 ${
              idx > 0 ? 'border-t border-[#5A3D28]/15' : ''
            }`}
          >
            <span className="font-semibold text-[#1F1B17]">{item.name[lang]}</span>
            <span className="font-display font-bold text-[#C86D2D] shrink-0">{item.price}</span>
          </div>
        ))}
      </div>

      <p className="text-sm font-semibold text-[#2E4D36]">
        {lang === 'en' ? 'The kitchen is Glatt kosher.' : 'המטבח הוא גלאט כשר.'}
      </p>
    </div>
  );
}

export function PricesHoursPage({ lang }: { lang: 'en' | 'he' }) {
  return (
    <div className="space-y-8">
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
        {lang === 'en' ? 'Prices & Hours' : 'מחירים ושעות'}
      </h1>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold">
          {lang === 'en' ? 'Activity prices' : 'מחירי פעילויות'}
        </h2>
        <div className="rounded-[24px] overflow-hidden border border-[#5A3D28]/20 bg-[#EDE2CE]">
          {fullPriceTable.map((row, idx) => (
            <div
              key={idx}
              className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-5 py-4 ${
                idx > 0 ? 'border-t border-[#5A3D28]/15' : ''
              }`}
            >
              <span className="font-semibold text-[#1F1B17]">{row.activity[lang]}</span>
              <span className="font-display font-bold text-[#2E4D36]">{row.detail[lang]}</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-[#655548]">{peakNote[lang]}</p>
      </section>

      <BrushDivider />

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold">
          {lang === 'en' ? 'Opening hours' : 'שעות פתיחה'}
        </h2>
        <div className="rounded-[24px] overflow-hidden border border-[#5A3D28]/20 bg-[#EDE2CE]">
          {openingHours.map((row, idx) => (
            <div
              key={idx}
              className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-5 py-4 ${
                idx > 0 ? 'border-t border-[#5A3D28]/15' : ''
              }`}
            >
              <span className="font-semibold text-[#1F1B17]">{row.day[lang]}</span>
              <span className="text-sm sm:text-base text-[#2B231D]">{row.hours[lang]}</span>
            </div>
          ))}
        </div>
        <p className="text-sm font-semibold text-[#2E4D36]">{shabbatNote[lang]}</p>
      </section>
    </div>
  );
}

export function ContactPage({ lang }: { lang: 'en' | 'he' }) {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
          {lang === 'en' ? 'Contact' : 'צור קשר'}
        </h1>
        <p className="text-base text-[#2B231D] flex items-center gap-2">
          <MapPin className="h-4 w-4 text-[#C86D2D]" />
          <span>{siteConfig.contact.address[lang]}</span>
        </p>
      </div>

      {/* Tap-to-call / WhatsApp / Waze / Google Maps */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <a
          href={siteConfig.contact.phoneHref}
          className="pressable min-h-[52px] rounded-2xl bg-[#EDE2CE] border border-[#5A3D28]/20 px-4 py-3 flex items-center gap-3 font-bold text-sm text-[#1F1B17]"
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
          className="pressable min-h-[52px] rounded-2xl bg-[#EDE2CE] border border-[#5A3D28]/20 px-4 py-3 flex items-center gap-3 font-bold text-sm text-[#1F1B17]"
        >
          <Navigation className="h-5 w-5 text-[#0284C7]" />
          <span>{lang === 'en' ? 'Open in Waze' : 'ניווט ב-Waze'}</span>
        </a>
        <a
          href={siteConfig.contact.googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="pressable min-h-[52px] rounded-2xl bg-[#EDE2CE] border border-[#5A3D28]/20 px-4 py-3 flex items-center gap-3 font-bold text-sm text-[#1F1B17]"
        >
          <MapPin className="h-5 w-5 text-[#C86D2D]" />
          <span>Google Maps</span>
        </a>
      </div>

      {/* Map Embed Placeholder */}
      <div className="rounded-[24px] overflow-hidden border border-[#5A3D28]/20 bg-[#EDE2CE] aspect-[16/7] flex items-center justify-center p-6 text-center text-sm text-[#655548]">
        <div>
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
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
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
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
        {lang === 'en' ? 'Accessibility' : 'הצהרת נגישות'}
      </h1>
      <p className="text-base text-[#2B231D] leading-relaxed">
        {lang === 'en'
          ? 'GO.Land is committed to providing an accessible and welcoming experience for all visitors in Katzrin and online.'
          : 'GO.Land מחויב להעניק חוויה נגישה ומזמינה לכל המבקרים בקצרין ובאתר.'}
      </p>
      <div className="rounded-2xl bg-[#EDE2CE] border border-[#5A3D28]/20 p-5 text-sm font-semibold text-[#1F1B17]">
        {siteConfig.placeholders.accessibilityCoordinator}
      </div>
    </div>
  );
}
