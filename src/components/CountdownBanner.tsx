import { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Cake, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { EASE_OUT } from './MotionPrimitives';
import { useToast } from './ToastProvider';

interface CountdownBannerProps {
  lang: 'en' | 'he';
  compact?: boolean;
}

function getTimeLeft() {
  const target = new Date(siteConfig.openingBanner.targetDateISO).getTime();
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  return { days, hours, minutes };
}

export function CountdownBanner({ lang, compact = false }: CountdownBannerProps) {
  const idPrefix = useId();
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [open, setOpen] = useState(false);
  const [birthdayClub, setBirthdayClub] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [month, setMonth] = useState('');
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean; phone?: boolean }>({});
  const { showToast } = useToast();

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(getTimeLeft()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (!siteConfig.openingBanner.enabled) return null;

  const errors = {
    name: !name.trim() ? (lang === 'en' ? 'Please enter your name.' : 'נא להזין שם מלא.') : '',
    email:
      !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? lang === 'en'
          ? 'Enter a valid email address.'
          : 'נא להזין כתובת אימייל תקינה.'
        : '',
    phone:
      phone.replace(/\D/g, '').length < 7
        ? lang === 'en'
          ? 'Enter a valid phone number.'
          : 'נא להזין מספר טלפון תקין.'
        : '',
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true });
    if (errors.name) {
      document.getElementById(`${idPrefix}-name`)?.focus();
      return;
    }
    if (errors.email) {
      document.getElementById(`${idPrefix}-email`)?.focus();
      return;
    }
    if (errors.phone) {
      document.getElementById(`${idPrefix}-phone`)?.focus();
      return;
    }
    setSubmitted(true);
    showToast({
      message:
        lang === 'en'
          ? `Welcome to the list, ${name}!`
          : `ברוכים הבאים לרשימה, ${name}!`,
      tone: 'success',
    });
  };

  const months =
    lang === 'en'
      ? [
          'January', 'February', 'March', 'April', 'May', 'June',
          'July', 'August', 'September', 'October', 'November', 'December',
        ]
      : [
          'ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני',
          'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר',
        ];

  return (
    <section
      aria-labelledby={`${idPrefix}-heading`}
      className={`surface-dark scoreboard-dot-grid relative overflow-hidden rounded-2xl border border-hairline-inverse text-ink-inverse ${
        compact ? 'p-5' : 'p-6 sm:p-8'
      }`}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl space-y-2">
          <h2
            id={`${idPrefix}-heading`}
            className={`font-display font-extrabold text-gold ${
              compact ? 'text-2xl' : 'text-3xl'
            }`}
          >
            {siteConfig.openingBanner.headline[lang]}
          </h2>
          <p className="text-base text-ink-inverse-muted">
            {siteConfig.openingBanner.subtext[lang]}
          </p>
        </div>

        {/* Bowling scoreboard-style countdown */}
        <div
          className="flex flex-wrap items-center gap-3"
          dir="ltr"
          aria-label={lang === 'en' ? 'Countdown to Summer 2028 opening' : 'ספירה לאחור לפתיחה בקיץ 2028'}
        >
          {[
            { label: lang === 'en' ? 'Days' : 'ימים', value: timeLeft.days },
            { label: lang === 'en' ? 'Hours' : 'שעות', value: timeLeft.hours },
            { label: lang === 'en' ? 'Min' : 'דקות', value: timeLeft.minutes },
          ].map((u) => (
            <div
              key={u.label}
              className="min-w-20 rounded-md bg-inverse-elev border border-hairline-inverse px-4 py-3 text-center"
            >
              <div className="font-display text-2xl font-extrabold leading-none text-gold tabular">
                {String(u.value).padStart(2, '0')}
              </div>
              <div className="mt-1 text-xs font-semibold text-ink-inverse-muted">
                {u.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {!open && !submitted && (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="pressable inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-ember px-6 text-sm font-bold text-white hover:bg-ember-hover"
          >
            <Cake className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'en'
                ? 'Join our list & Birthday Club'
                : 'הצטרפו לרשימה ולמועדון ימי ההולדת'}
            </span>
          </button>
        </div>
      )}

      <AnimatePresence>
        {open && !submitted && (
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="mt-6 grid gap-4 sm:grid-cols-2 border-t border-hairline-inverse pt-6"
          >
            <div className="space-y-2">
              <label htmlFor={`${idPrefix}-name`} className="block text-sm font-semibold text-ink-inverse">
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
                className="w-full min-h-12 rounded-md bg-elevated px-4 text-ink border border-field"
              />
              {touched.name && errors.name && (
                <p id={`${idPrefix}-name-err`} className="flex items-center gap-1 text-xs font-semibold text-(--state-error-on-dark)">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor={`${idPrefix}-email`} className="block text-sm font-semibold text-ink-inverse">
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
                className="w-full min-h-12 rounded-md bg-elevated px-4 text-ink border border-field"
              />
              {touched.email && errors.email && (
                <p id={`${idPrefix}-email-err`} className="flex items-center gap-1 text-xs font-semibold text-(--state-error-on-dark)">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor={`${idPrefix}-phone`} className="block text-sm font-semibold text-ink-inverse">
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
                className="w-full min-h-12 rounded-md bg-elevated px-4 text-ink border border-field text-start"
              />
              {touched.phone && errors.phone && (
                <p id={`${idPrefix}-phone-err`} className="flex items-center gap-1 text-xs font-semibold text-(--state-error-on-dark)">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>

            <div className="flex items-end">
              <label
                htmlFor={`${idPrefix}-club`}
                className="inline-flex min-h-12 w-full items-center gap-3 rounded-md bg-inverse-elev border border-hairline-inverse px-4 text-sm font-semibold text-ink-inverse cursor-pointer"
              >
                <input
                  id={`${idPrefix}-club`}
                  name="birthdayClub"
                  type="checkbox"
                  checked={birthdayClub}
                  onChange={(e) => setBirthdayClub(e.target.checked)}
                  className="h-5 w-5 accent-gold"
                />
                <span>
                  {lang === 'en'
                    ? 'Join the Birthday Club (optional)'
                    : 'הצטרפו למועדון ימי ההולדת (אופציונלי)'}
                </span>
              </label>
            </div>

            <AnimatePresence>
              {birthdayClub && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="space-y-2 sm:col-span-2"
                >
                  <label htmlFor={`${idPrefix}-month`} className="block text-sm font-semibold text-ink-inverse">
                    {lang === 'en' ? "Child's birthday month" : 'חודש יום ההולדת של הילד/ה'}
                  </label>
                  <select
                    id={`${idPrefix}-month`}
                    name="birthdayMonth"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full min-h-12 rounded-md bg-elevated px-4 text-ink border border-field"
                  >
                    <option value="">
                      {lang === 'en' ? 'Choose a month...' : 'בחרו חודש...'}
                    </option>
                    {months.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="sm:col-span-2 flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="pressable min-h-12 rounded-full bg-ember px-6 text-sm font-bold text-white hover:bg-ember-hover"
              >
                {lang === 'en' ? 'Join the list' : 'שליחה והצטרפות'}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="pressable min-h-12 rounded-full border border-hairline-inverse px-6 text-sm font-semibold text-ink-inverse hover:bg-inverse-elev"
              >
                {lang === 'en' ? 'Cancel' : 'ביטול'}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {submitted && (
        <motion.div
          role="status"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
          className="mt-6 flex items-center gap-3 rounded-xl surface-pine-band px-5 py-4 text-sm font-medium text-ink-inverse"
        >
          <CheckCircle2 className="h-5 w-5 text-gold shrink-0" aria-hidden="true" />
          <span>
            {lang === 'en'
              ? `Thanks, ${name}! This demo signup is ready to connect to ${siteConfig.contact.email}.`
              : `תודה, ${name}! טופס ההרשמה מוכן לחיבור אל ${siteConfig.contact.email}.`}
          </span>
        </motion.div>
      )}
    </section>
  );
}
