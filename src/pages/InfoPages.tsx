import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Info, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { mainItems, sidesAndDrinks } from '../data/menu';
import { fullPriceTable } from '../data/prices';
import { openingHours, peakNote, shabbatNote } from '../data/hours';
import { siteConfig } from '../data/siteConfig';
import type { PageId } from '../data/nav';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { InquiryForm } from '../components/InquiryForm';
import { VisitEstimator } from '../components/VisitEstimator';
import { Brand, renderWithBrand } from '../components/Brand';
import { Button } from '../components/ui/Button';
import { EASE_OUT } from '../components/ui/Motion';
import { SubpageShell } from '../components/ui/Surface';
import { Tabs } from '../components/ui/Tabs';
import { useToast } from '../components/ToastProvider';

interface NavProps {
  lang: 'en' | 'he';
  onNavigate: (page: PageId) => void;
}

export function FoodBarPage({ lang, onNavigate }: NavProps) {
  const [tab, setTab] = useState<'mains' | 'sides'>('mains');
  const [kosherOpen, setKosherOpen] = useState(false);
  const items = tab === 'mains' ? mainItems : sidesAndDrinks;

  return (
    <SubpageShell maxWidth="max-w-5xl">
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Food & Bar' : 'אוכל ובר'}
        onNavigate={onNavigate}
      />

      <div className="max-w-2xl space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1
            id="page-heading"
            tabIndex={-1}
            className="font-display font-extrabold text-ink"
            style={{ fontSize: 'var(--text-hero)' }}
          >
            {lang === 'en' ? 'Food & Bar' : 'אוכל ובר'}
          </h1>
          <div className="relative">
            <button
              type="button"
              aria-expanded={kosherOpen}
              onClick={() => setKosherOpen((v) => !v)}
              className="pressable inline-flex min-h-11 items-center gap-2 rounded-full bg-pine px-4 text-xs font-bold text-ink-inverse hover:bg-pine-deep"
            >
              <Info className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>{lang === 'en' ? 'Glatt Kosher' : 'גלאט כשר'}</span>
            </button>
            <AnimatePresence>
              {kosherOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.16, ease: EASE_OUT }}
                  className="surface-dark absolute start-0 top-full mt-2 z-(--z-overlay) w-72 rounded-xl p-4 text-sm text-ink-inverse shadow-elev-2 border border-hairline-inverse"
                >
                  {lang === 'en'
                    ? 'Glatt kosher meat kitchen certified by Moatza Datit Golan.'
                    : 'מטבח בשרי גלאט כשר בהשגחת המועצה הדתית גולן.'}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <p className="accent-script text-2xl text-ember-text">
          {lang === 'en' ? 'Kosher food made for sharing.' : 'אוכל כשר לחלוק ביחד.'}
        </p>
        <p className="text-lg text-muted leading-relaxed">
          {lang === 'en'
            ? 'Our Glatt kosher meat kitchen (certified by Moatza Datit Golan) serves the food you actually want on a night out, in our dining area or delivered right to your lane. Adults can enjoy beer and wine at the bar.'
            : 'המטבח הבשרי הגלאט כשר שלנו (בהשגחת המועצה הדתית גולן) מגיש את האוכל שאתם באמת רוצים בערב בחוץ, במתחם הישיבה או ישירות למסלול. מבוגרים יכולים ליהנות מבירה ויין בבר.'}
        </p>
      </div>

      <Tabs
        layoutId="foodMenuTabSwitch"
        label={lang === 'en' ? 'Menu category' : 'קטגוריית תפריט'}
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
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className="overflow-hidden rounded-2xl bg-container"
        >
          <table className="w-full text-start border-collapse">
            <caption className="visually-hidden">
              {lang === 'en' ? 'GO.Land Glatt kosher menu' : 'תפריט גלאט כשר ב-GO.Land'}
            </caption>
            <tbody>
              {items.map((item) => (
                <tr key={item.name.en} className="border-b border-hairline last:border-b-0">
                  <th scope="row" className="px-6 py-4 text-start font-semibold text-ink">
                    {item.name[lang]}
                  </th>
                  <td className="px-6 py-4 text-end font-display font-bold text-ember-text tabular">
                    {item.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </AnimatePresence>

      <p className="text-sm font-bold text-pine">
        {lang === 'en'
          ? 'Certified Glatt kosher meat kitchen — Moatza Datit Golan.'
          : 'מטבח בשרי גלאט כשר בהשגחת המועצה הדתית גולן.'}
      </p>
    </SubpageShell>
  );
}

export function PricesHoursPage({ lang, onNavigate }: NavProps) {
  const [view, setView] = useState<'both' | 'prices' | 'hours'>('both');

  return (
    <SubpageShell>
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Prices & Hours' : 'מחירים ושעות'}
        onNavigate={onNavigate}
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h1
          id="page-heading"
          tabIndex={-1}
          className="font-display font-extrabold text-ink"
          style={{ fontSize: 'var(--text-hero)' }}
        >
          {lang === 'en' ? 'Prices & Hours' : 'מחירים ושעות'}
        </h1>
        <Tabs
          layoutId="pricesHoursView"
          label={lang === 'en' ? 'View filter' : 'סינון תצוגה'}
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
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-ink">
            {lang === 'en' ? 'Activity prices' : 'מחירי פעילויות'}
          </h2>
          <div
            className="overflow-x-auto rounded-2xl bg-container"
            role="region"
            aria-label={lang === 'en' ? 'Full price list' : 'מחירון מלא'}
            tabIndex={0}
          >
            <table className="w-full text-start border-collapse">
              <caption className="visually-hidden">
                {lang === 'en' ? 'GO.Land full opening price list' : 'מחירון פתיחה מלא ב-GO.Land'}
              </caption>
              <thead>
                <tr className="border-b border-hairline">
                  <th scope="col" className="px-6 py-4 text-start font-display text-sm font-bold text-ink">
                    {lang === 'en' ? 'Activity' : 'פעילות'}
                  </th>
                  <th scope="col" className="px-6 py-4 text-end font-display text-sm font-bold text-ink">
                    {lang === 'en' ? 'Price' : 'מחיר'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {fullPriceTable.map((row) => (
                  <tr key={row.activity.en} className="border-b border-hairline last:border-b-0">
                    <th scope="row" className="px-6 py-4 text-start font-semibold text-ink">
                      {row.activity[lang]}
                    </th>
                    <td className="px-6 py-4 text-end font-display font-bold text-pine tabular">
                      {row.detail[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted max-w-[65ch]">{peakNote[lang]}</p>
        </section>
      )}

      {(view === 'both' || view === 'hours') && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-ink">
            {lang === 'en' ? 'Opening hours' : 'שעות פתיחה'}
          </h2>
          <div
            className="overflow-x-auto rounded-2xl bg-container"
            role="region"
            aria-label={lang === 'en' ? 'Opening hours' : 'שעות פתיחה'}
            tabIndex={0}
          >
            <table className="w-full text-start border-collapse">
              <caption className="visually-hidden">
                {lang === 'en' ? 'GO.Land weekly opening hours' : 'שעות פתיחה שבועיות ב-GO.Land'}
              </caption>
              <tbody>
                {openingHours.map((row) => (
                  <tr key={row.day.en} className="border-b border-hairline last:border-b-0">
                    <th scope="row" className="px-6 py-4 text-start font-semibold text-ink">
                      {row.day[lang]}
                    </th>
                    <td className="px-6 py-4 sm:text-end text-ink tabular">{row.hours[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm font-bold text-pine">{shabbatNote[lang]}</p>
        </section>
      )}

      {view !== 'hours' && (
        <section className="pt-4">
          <VisitEstimator lang={lang} onNavigate={onNavigate} />
        </section>
      )}
    </SubpageShell>
  );
}

export function ContactPage({ lang, onNavigate }: NavProps) {
  const { showToast } = useToast();

  const copyAddress = () => {
    navigator.clipboard?.writeText(siteConfig.contact.address[lang]).catch(() => {});
    showToast({
      message: lang === 'en' ? 'Address copied!' : 'הכתובת הועתקה!',
      tone: 'success',
    });
  };

  return (
    <SubpageShell>
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Contact' : 'צור קשר'}
        onNavigate={onNavigate}
      />

      <div className="space-y-3">
        <h1
          id="page-heading"
          tabIndex={-1}
          className="font-display font-extrabold text-ink"
          style={{ fontSize: 'var(--text-hero)' }}
        >
          {lang === 'en' ? 'Contact' : 'צור קשר'}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-base text-ink">
          <MapPin className="h-5 w-5 text-ember-text shrink-0" aria-hidden="true" />
          <span>{renderWithBrand(siteConfig.contact.address[lang])}</span>
          <Button variant="secondary" size="sm" onClick={copyAddress}>
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'en' ? 'Copy' : 'העתק'}</span>
          </Button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <a
          href={siteConfig.contact.phoneHref}
          className="pressable min-h-14 rounded-xl bg-container px-4 py-3 flex items-center gap-3 font-bold text-sm text-ink hover:bg-container-high"
        >
          <Phone className="h-5 w-5 text-ember-text shrink-0" aria-hidden="true" />
          <span dir="ltr" className="tabular">{siteConfig.contact.phoneDisplay}</span>
        </a>
        <a
          href={siteConfig.contact.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="pressable surface-pine-band min-h-14 rounded-xl px-4 py-3 flex items-center gap-3 font-bold text-sm text-ink-inverse hover:bg-pine-deep"
        >
          <MessageCircle className="h-5 w-5 text-gold shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href={siteConfig.contact.wazeUrl}
          target="_blank"
          rel="noreferrer"
          className="pressable min-h-14 rounded-xl bg-container px-4 py-3 flex items-center gap-3 font-bold text-sm text-ink hover:bg-container-high"
        >
          <Navigation className="h-5 w-5 text-pine shrink-0" aria-hidden="true" />
          <span>{lang === 'en' ? 'Open in Waze' : 'ניווט ב-Waze'}</span>
        </a>
        <a
          href={siteConfig.contact.googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="pressable min-h-14 rounded-xl bg-container px-4 py-3 flex items-center gap-3 font-bold text-sm text-ink hover:bg-container-high"
        >
          <MapPin className="h-5 w-5 text-ember-text shrink-0" aria-hidden="true" />
          <span>Google Maps</span>
        </a>
      </div>

      <div className="map-dot-grid rounded-2xl bg-container p-8 flex items-center justify-center min-h-56 text-center">
        <div className="rounded-xl bg-elevated px-6 py-5 shadow-elev-1 space-y-1">
          <MapPin className="h-7 w-7 text-ember-text mx-auto" aria-hidden="true" />
          <p className="font-display font-bold text-ink">
            {renderWithBrand(siteConfig.contact.address[lang])}
          </p>
          <p className="text-xs text-muted">
            {lang === 'en'
              ? '[Map embed placeholder — Delek Mall, Katzrin]'
              : '[מקום להטמעת מפה — קניון דלק, קצרין]'}
          </p>
        </div>
      </div>

      <InquiryForm lang={lang} variant="contact" />
    </SubpageShell>
  );
}

export function AboutPage({ lang, onNavigate }: NavProps) {
  return (
    <SubpageShell maxWidth="max-w-3xl">
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'About Us' : 'אודות'}
        onNavigate={onNavigate}
      />

      <div className="space-y-6">
        <h1
          id="page-heading"
          tabIndex={-1}
          className="font-display font-extrabold text-ink"
          style={{ fontSize: 'var(--text-hero)' }}
        >
          {lang === 'en' ? 'About Us' : 'אודות'}
        </h1>
        <p className="accent-script text-2xl text-ember-text">
          {lang === 'en' ? 'Built by neighbors, for neighbors.' : 'נבנה על ידי שכנים, למען שכנים.'}
        </p>
        <p className="text-lg text-ink leading-relaxed">
          {lang === 'en' ? (
            <>
              <Brand /> was founded by Alan and Chana Frazin, longtime Golan residents who wanted
              somewhere close to home where their own family, and yours, could get together. Every
              choice we make starts with one question: would we bring our own kids here?
            </>
          ) : (
            <>
              <Brand /> נוסד על ידי אלן וחנה פרזין, תושבי הגולן ותיקים שרצו מקום קרוב לבית שבו
              המשפחה שלהם ושלכם יוכלו להיפגש. כל החלטה שלנו מתחילה בשאלה אחת: האם היינו מביאים לכאן
              את הילדים שלנו?
            </>
          )}
        </p>
        <p className="text-lg text-muted leading-relaxed">
          {lang === 'en'
            ? 'We hire locally, buy locally, keep a Glatt kosher kitchen and Shabbat-observant hours, and give 10% of our positive cash flow to charity. We are building for the residents, not for transient tourism.'
            : 'אנחנו מעסיקים מקומית, קונים מקומית, שומרים על מטבח גלאט כשר ושעות שומרות שבת, ותורמים 10% מתזרים המזומנים החיובי לצדקה.'}
        </p>
      </div>
    </SubpageShell>
  );
}

export function AccessibilityPage({ lang, onNavigate }: NavProps) {
  return (
    <SubpageShell maxWidth="max-w-3xl">
      <Breadcrumbs
        lang={lang}
        currentLabel={lang === 'en' ? 'Accessibility' : 'נגישות'}
        onNavigate={onNavigate}
      />

      <div className="space-y-6">
        <h1
          id="page-heading"
          tabIndex={-1}
          className="font-display font-extrabold text-ink"
          style={{ fontSize: 'var(--text-hero)' }}
        >
          {lang === 'en' ? 'Accessibility' : 'הצהרת נגישות'}
        </h1>
        <p className="text-lg text-ink leading-relaxed">
          {lang === 'en' ? (
            <>
              <Brand /> is committed to providing an accessible and welcoming experience for all
              visitors in Katzrin and online.
            </>
          ) : (
            <>
              <Brand /> מחויב להעניק חוויה נגישה ומזמינה לכל המבקרים בקצרין ובאתר.
            </>
          )}
        </p>
        <div className="rounded-2xl bg-container p-6 text-base font-bold text-ink">
          <span dir="ltr" className="inline-block">
            {siteConfig.placeholders.accessibilityCoordinator}
          </span>
        </div>
      </div>
    </SubpageShell>
  );
}
