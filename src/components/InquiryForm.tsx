import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Send,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { packages } from '../data/prices';
import { EASE_OUT } from './MotionPrimitives';
import { useToast } from './ToastProvider';

interface InquiryFormProps {
  lang: 'en' | 'he';
  variant: 'party' | 'contact';
}

export function InquiryForm({ lang, variant }: InquiryFormProps) {
  const idPrefix = useId();
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  // Party progress stepper state
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [partyType, setPartyType] = useState<'birthday' | 'barMitzvah'>('birthday');
  const [addLaserTag, setAddLaserTag] = useState(false);
  const [childrenCount, setChildrenCount] = useState('20');
  const [date, setDate] = useState('');

  // Shared fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [planning, setPlanning] = useState('');
  const [notes, setNotes] = useState('');
  const [comboOpen, setComboOpen] = useState(false);
  const [showExtras, setShowExtras] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const planningOptions =
    lang === 'en'
      ? [
          'Birthday Party',
          'Bar / Bat Mitzvah',
          'Corporate Event',
          'IDF Unit Outing / Gibush',
          'School or Youth Group',
          'Bowling League / Power Play',
          'Camps',
          'General Question',
        ]
      : [
          'יום הולדת',
          'בר / בת מצווה',
          'אירוע חברה',
          'יום יחידה / גיבוש צה״ל',
          'בית ספר או תנועת נוער',
          'ליגת באולינג / פאוור פליי',
          'קייטנות',
          'שאלה כללית',
        ];

  const filteredOptions = planningOptions.filter((o) =>
    o.toLowerCase().includes(planning.trim().toLowerCase())
  );

  const errors = {
    name: !name.trim() ? (lang === 'en' ? 'Please enter your name.' : 'נא להזין שם מלא.') : '',
    phone:
      phone.replace(/\D/g, '').length < 7
        ? lang === 'en'
          ? 'Enter a valid phone number.'
          : 'נא להזין מספר טלפון תקין.'
        : '',
    email:
      variant === 'contact' && (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        ? lang === 'en'
          ? 'Enter a valid email address.'
          : 'נא להזין כתובת אימייל תקינה.'
        : '',
  };

  const basePrice = partyType === 'birthday' ? 2000 : 6000;
  const laserPrice = addLaserTag ? (partyType === 'birthday' ? 700 : 1750) : 0;
  const totalEstimate = basePrice + laserPrice;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, phone: true, email: true });
    if (errors.name) {
      document.getElementById(`${idPrefix}-name`)?.focus();
      return;
    }
    if (errors.phone) {
      document.getElementById(`${idPrefix}-phone`)?.focus();
      return;
    }
    if (errors.email) {
      document.getElementById(`${idPrefix}-email`)?.focus();
      return;
    }
    setSubmitted(true);
    showToast({
      message:
        lang === 'en'
          ? `Inquiry ready for ${siteConfig.contact.email}`
          : `הפנייה מוכנה לשליחה אל ${siteConfig.contact.email}`,
      tone: 'success',
    });
  };

  if (submitted) {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.24, ease: EASE_OUT }}
        className="surface-pine-band rounded-2xl p-6 text-ink-inverse flex flex-col sm:flex-row sm:items-start gap-4"
      >
        <CheckCircle2 className="h-6 w-6 text-gold shrink-0 mt-1" aria-hidden="true" />
        <div className="space-y-2">
          <h3 className="font-display text-xl font-bold text-ink-inverse">
            {lang === 'en' ? 'Request received!' : 'הפנייה התקבלה!'}
          </h3>
          <p className="text-base text-ink-inverse/90">
            {lang === 'en'
              ? `Thanks, ${name}. This demo form is configured for ${siteConfig.contact.email}.`
              : `תודה, ${name}. טופס הדגמה זה מוכן לחיבור אל ${siteConfig.contact.email}.`}
          </p>
          {variant === 'party' && (
            <p className="text-sm font-bold text-gold tabular">
              {lang === 'en'
                ? `Selected opening estimate: ₪${totalEstimate.toLocaleString()}`
                : `הערכת פתיחה שנבחרה: ₪${totalEstimate.toLocaleString()}`}
            </p>
          )}
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="pressable mt-2 inline-flex min-h-11 items-center rounded-full border border-hairline-inverse px-5 text-sm font-semibold text-ink-inverse hover:bg-pine-deep"
          >
            {lang === 'en' ? 'Send another message' : 'שליחת פנייה נוספת'}
          </button>
        </div>
      </motion.div>
    );
  }

  if (variant === 'party') {
    const steps: { id: 1 | 2 | 3; label: string }[] = [
      { id: 1, label: lang === 'en' ? 'Package' : 'חבילה' },
      { id: 2, label: lang === 'en' ? 'Date & Size' : 'תאריך וכמות' },
      { id: 3, label: lang === 'en' ? 'Details' : 'פרטים' },
    ];

    return (
      <form
        onSubmit={handleSubmit}
        noValidate
        aria-label={lang === 'en' ? 'Party booking inquiry' : 'טופס בדיקת תאריך למסיבה'}
        className="rounded-2xl bg-container p-6 space-y-6"
      >
        <nav aria-label={lang === 'en' ? 'Booking steps' : 'שלבי ההזמנה'}>
          <ol className="flex items-center justify-between gap-2">
            {steps.map((s, idx) => {
              const done = step > s.id;
              const current = step === s.id;
              return (
                <li key={s.id} className="flex items-center flex-1 last:flex-none gap-2 min-w-0">
                  <button
                    type="button"
                    aria-current={current ? 'step' : undefined}
                    onClick={() => setStep(s.id)}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-bold shrink-0"
                  >
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                        done
                          ? 'bg-pine text-ink-inverse'
                          : current
                            ? 'bg-ember text-white'
                            : 'bg-elevated text-muted border border-field'
                      }`}
                    >
                      {done ? <Check className="h-4 w-4" aria-hidden="true" /> : s.id}
                    </span>
                    <span className={`hidden sm:inline ${current ? 'text-ink' : 'text-muted'}`}>
                      {s.label}
                    </span>
                  </button>
                  {idx < steps.length - 1 && (
                    <div className="h-1 flex-1 rounded-full bg-hairline overflow-hidden">
                      <motion.div
                        initial={false}
                        animate={{ scaleX: step > s.id ? 1 : 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT }}
                        className="h-full scroll-rail bg-pine"
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="surface-dark flex flex-wrap items-center justify-between gap-2 rounded-xl px-5 py-4">
          <span className="text-sm font-medium text-ink-inverse-muted">
            {lang === 'en' ? 'Opening price estimate' : 'הערכת מחיר פתיחה'}
          </span>
          <motion.span
            key={totalEstimate}
            initial={{ opacity: 0.5, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="font-display text-2xl font-extrabold text-gold tabular"
          >
            ₪{totalEstimate.toLocaleString()}
          </motion.span>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.fieldset
              key="step1"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="space-y-4"
            >
              <legend className="font-display text-lg font-bold text-ink mb-3">
                {lang === 'en' ? 'Choose a celebration package' : 'בחרו חבילת חגיגה'}
              </legend>
              <div className="grid gap-4 sm:grid-cols-2">
                {(
                  [
                    {
                      id: 'birthday' as const,
                      title: lang === 'en' ? 'Birthday Party' : 'יום הולדת',
                      sub: `${packages.birthday.duration[lang]} · ${packages.birthday.capacity[lang]}`,
                      price: packages.birthday.price,
                    },
                    {
                      id: 'barMitzvah' as const,
                      title: lang === 'en' ? 'Bar Mitzvah Party' : 'בר / בת מצווה',
                      sub: `${packages.barMitzvah.duration[lang]} · ${packages.barMitzvah.capacity[lang]}`,
                      price: packages.barMitzvah.price,
                    },
                  ]
                ).map((pkg) => {
                  const selected = partyType === pkg.id;
                  return (
                    <label
                      key={pkg.id}
                      className={`pressable flex min-h-20 flex-col justify-between gap-2 rounded-xl p-5 cursor-pointer border transition-colors ${
                        selected
                          ? 'surface-pine-band border-pine text-ink-inverse'
                          : 'bg-elevated border-field text-ink hover:bg-container-high'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-3">
                          <input
                            type="radio"
                            name="partyType"
                            value={pkg.id}
                            checked={selected}
                            onChange={() => {
                              setPartyType(pkg.id);
                              setChildrenCount(pkg.id === 'birthday' ? '20' : '50');
                            }}
                            className="h-5 w-5 accent-gold"
                          />
                          <span className="font-display text-lg font-bold">{pkg.title}</span>
                        </span>
                        <span className={`font-display text-lg font-extrabold tabular ${selected ? 'text-gold' : 'text-ember-text'}`}>
                          {pkg.price}
                        </span>
                      </div>
                      <span className={`text-sm ${selected ? 'text-ink-inverse/85' : 'text-muted'}`}>
                        {pkg.sub}
                      </span>
                    </label>
                  );
                })}
              </div>

              <label
                htmlFor={`${idPrefix}-laser-addon`}
                className="flex min-h-14 items-center justify-between gap-4 rounded-xl bg-elevated border border-field px-5 py-3 cursor-pointer"
              >
                <span className="space-y-1">
                  <span className="block text-sm font-bold text-ink">
                    {lang === 'en'
                      ? 'Add a Laser Tag game for the group'
                      : 'הוספת משחק לייזר טאג לקבוצה'}
                  </span>
                  <span className="block text-xs font-semibold text-muted tabular">
                    {partyType === 'birthday' ? packages.birthday.addon : packages.barMitzvah.addon}
                  </span>
                </span>
                <input
                  id={`${idPrefix}-laser-addon`}
                  type="checkbox"
                  checked={addLaserTag}
                  onChange={(e) => setAddLaserTag(e.target.checked)}
                  className="h-5 w-5 accent-ember shrink-0"
                />
              </label>
            </motion.fieldset>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="grid gap-4 sm:grid-cols-2"
            >
              <div className="space-y-2">
                <label htmlFor={`${idPrefix}-date`} className="block text-sm font-semibold text-ink">
                  {lang === 'en' ? 'Preferred date' : 'תאריך מועדף'}
                </label>
                <input
                  id={`${idPrefix}-date`}
                  name="date"
                  type="date"
                  enterKeyHint="next"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full min-h-12 rounded-md bg-elevated border border-field px-4 text-ink"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor={`${idPrefix}-children`} className="block text-sm font-semibold text-ink">
                  {lang === 'en' ? 'Estimated number of children' : 'כמות ילדים משוערת'}
                </label>
                <input
                  id={`${idPrefix}-children`}
                  name="childrenCount"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  enterKeyHint="next"
                  value={childrenCount}
                  onChange={(e) => setChildrenCount(e.target.value.replace(/\D/g, ''))}
                  className="w-full min-h-12 rounded-md bg-elevated border border-field px-4 text-ink tabular"
                />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="grid gap-4 sm:grid-cols-2"
            >
              <div className="space-y-2">
                <label htmlFor={`${idPrefix}-name`} className="block text-sm font-semibold text-ink">
                  {lang === 'en' ? 'Full name *' : 'שם מלא *'}
                </label>
                <input
                  id={`${idPrefix}-name`}
                  name="name"
                  type="text"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                  value={name}
                  aria-invalid={touched.name && Boolean(errors.name)}
                  aria-describedby={touched.name && errors.name ? `${idPrefix}-name-err` : undefined}
                  onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-12 rounded-md bg-elevated border border-field px-4 text-ink"
                />
                {touched.name && errors.name && (
                  <p id={`${idPrefix}-name-err`} className="flex items-center gap-1 text-xs font-semibold text-error">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <label htmlFor={`${idPrefix}-phone`} className="block text-sm font-semibold text-ink">
                  {lang === 'en' ? 'Phone number *' : 'מספר טלפון *'}
                </label>
                <input
                  id={`${idPrefix}-phone`}
                  name="tel"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  enterKeyHint="done"
                  required
                  dir="ltr"
                  value={phone}
                  aria-invalid={touched.phone && Boolean(errors.phone)}
                  aria-describedby={touched.phone && errors.phone ? `${idPrefix}-phone-err` : undefined}
                  onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full min-h-12 rounded-md bg-elevated border border-field px-4 text-ink text-start"
                />
                {touched.phone && errors.phone && (
                  <p id={`${idPrefix}-phone-err`} className="flex items-center gap-1 text-xs font-semibold text-error">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
              className="pressable inline-flex min-h-12 items-center gap-2 rounded-full border border-field bg-elevated px-5 text-sm font-bold text-ink hover:bg-container-high"
            >
              <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              <span>{lang === 'en' ? 'Back' : 'חזרה'}</span>
            </button>
          ) : (
            <span dir="ltr" className="text-xs font-medium text-muted">
              {siteConfig.contact.email}
            </span>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
              className="pressable inline-flex min-h-12 items-center gap-2 rounded-full bg-ember px-6 text-sm font-bold text-white hover:bg-ember-hover"
            >
              <span>{lang === 'en' ? 'Next' : 'הבא'}</span>
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              className="pressable inline-flex min-h-12 items-center gap-2 rounded-full bg-ember px-6 text-sm font-bold text-white hover:bg-ember-hover"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'en' ? 'Check a Date' : 'בדיקת תאריך'}</span>
            </button>
          )}
        </div>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label={lang === 'en' ? 'Contact inquiry form' : 'טופס יצירת קשר'}
      className="rounded-2xl bg-container p-6 space-y-5"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor={`${idPrefix}-name`} className="block text-sm font-semibold text-ink">
            {lang === 'en' ? 'Full name *' : 'שם מלא *'}
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            autoComplete="name"
            enterKeyHint="next"
            required
            value={name}
            aria-invalid={touched.name && Boolean(errors.name)}
            aria-describedby={touched.name && errors.name ? `${idPrefix}-name-err` : undefined}
            onBlur={() => setTouched((t) => ({ ...t, name: true }))}
            onChange={(e) => setName(e.target.value)}
            className="w-full min-h-12 rounded-md bg-elevated border border-field px-4 text-ink"
          />
          {touched.name && errors.name && (
            <p id={`${idPrefix}-name-err`} className="flex items-center gap-1 text-xs font-semibold text-error">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor={`${idPrefix}-phone`} className="block text-sm font-semibold text-ink">
            {lang === 'en' ? 'Phone number *' : 'מספר טלפון *'}
          </label>
          <input
            id={`${idPrefix}-phone`}
            name="tel"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            required
            dir="ltr"
            value={phone}
            aria-invalid={touched.phone && Boolean(errors.phone)}
            aria-describedby={touched.phone && errors.phone ? `${idPrefix}-phone-err` : undefined}
            onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full min-h-12 rounded-md bg-elevated border border-field px-4 text-ink text-start"
          />
          {touched.phone && errors.phone && (
            <p id={`${idPrefix}-phone-err`} className="flex items-center gap-1 text-xs font-semibold text-error">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor={`${idPrefix}-email`} className="block text-sm font-semibold text-ink">
            {lang === 'en' ? 'Email address *' : 'כתובת אימייל *'}
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            required
            value={email}
            aria-invalid={touched.email && Boolean(errors.email)}
            aria-describedby={touched.email && errors.email ? `${idPrefix}-email-err` : undefined}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full min-h-12 rounded-md bg-elevated border border-field px-4 text-ink"
          />
          {touched.email && errors.email && (
            <p id={`${idPrefix}-email-err`} className="flex items-center gap-1 text-xs font-semibold text-error">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor={`${idPrefix}-date`} className="block text-sm font-semibold text-ink">
            {lang === 'en' ? 'Preferred date' : 'תאריך מועדף'}
          </label>
          <input
            id={`${idPrefix}-date`}
            name="date"
            type="date"
            enterKeyHint="next"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full min-h-12 rounded-md bg-elevated border border-field px-4 text-ink"
          />
        </div>
      </div>

      {/* Combobox for event type */}
      <div className="relative space-y-2">
        <label htmlFor={`${idPrefix}-planning`} className="block text-sm font-semibold text-ink">
          {lang === 'en' ? "What you're planning" : 'מה אתם מתכננים'}
        </label>
        <input
          id={`${idPrefix}-planning`}
          name="planning"
          type="text"
          role="combobox"
          aria-expanded={comboOpen && filteredOptions.length > 0}
          aria-controls={`${idPrefix}-planning-list`}
          aria-autocomplete="list"
          value={planning}
          onFocus={() => setComboOpen(true)}
          onBlur={() => window.setTimeout(() => setComboOpen(false), 160)}
          onChange={(e) => {
            setPlanning(e.target.value);
            setComboOpen(true);
          }}
          placeholder={lang === 'en' ? 'Type or pick an option...' : 'הקלידו או בחרו אפשרות...'}
          className="w-full min-h-12 rounded-md bg-elevated border border-field px-4 text-ink"
        />
        <AnimatePresence>
          {comboOpen && filteredOptions.length > 0 && (
            <motion.ul
              id={`${idPrefix}-planning-list`}
              role="listbox"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="absolute inset-x-0 top-full mt-1 z-(--z-overlay) max-h-56 overflow-y-auto rounded-xl bg-elevated border border-hairline p-2 shadow-elev-2"
            >
              {filteredOptions.map((opt) => (
                <li key={opt} role="option" aria-selected={planning === opt}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setPlanning(opt);
                      setComboOpen(false);
                    }}
                    className="w-full min-h-11 rounded-lg px-3 text-start text-sm font-semibold text-ink hover:bg-container"
                  >
                    {opt}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* Progressive disclosure for extra notes */}
      <div>
        <button
          type="button"
          aria-expanded={showExtras}
          onClick={() => setShowExtras((v) => !v)}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-pine hover:underline"
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-150 ${showExtras ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
          <span>
            {showExtras
              ? lang === 'en'
                ? 'Hide extra details'
                : 'הסתר פרטים נוספים'
              : lang === 'en'
                ? 'Add group size or special notes (optional)'
                : 'הוספת גודל קבוצה או הערות (אופציונלי)'}
          </span>
        </button>
        <AnimatePresence>
          {showExtras && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="mt-2 space-y-2"
            >
              <label htmlFor={`${idPrefix}-notes`} className="block text-sm font-semibold text-ink">
                {lang === 'en' ? 'Group details or questions' : 'פרטי הקבוצה או שאלות'}
              </label>
              <textarea
                id={`${idPrefix}-notes`}
                name="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={lang === 'en' ? 'Tell us about your group...' : 'ספרו לנו על הקבוצה שלכם...'}
                className="w-full rounded-md bg-elevated border border-field p-4 text-ink"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
        <button
          type="submit"
          className="pressable inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ember px-6 text-sm font-bold text-white hover:bg-ember-hover"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'en' ? 'Send Message' : 'שליחת הודעה'}</span>
        </button>
        <span className="text-xs font-medium text-muted">
          {lang === 'en' ? 'Target inbox: ' : 'תיבת יעד: '}
          <span dir="ltr">{siteConfig.contact.email}</span>
        </span>
      </div>
    </form>
  );
}
