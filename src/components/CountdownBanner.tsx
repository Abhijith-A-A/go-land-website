import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cake, CheckCircle2, Sparkles } from 'lucide-react';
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
    name: !name.trim() ? (lang === 'en' ? 'Please enter your name.' : 'נא להזין שם.') : '',
    email:
      !email.trim() || !email.includes('@')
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true });
    if (errors.name || errors.email || errors.phone) return;
    setSubmitted(true);
    showToast({
      message:
        lang === 'en'
          ? `Welcome to the list, ${name}!`
          : `ברוכים הבאים לרשימה, ${name}!`,
      tone: 'success',
    });
  };

  return (
    <section
      className={`wood-surface relative overflow-hidden rounded-[24px] border border-[#D9A441]/30 text-[#F7F1E5] ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
      <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D9A441]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{siteConfig.openingBanner.headline[lang]}</span>
          </div>
          <p className="mt-1 text-sm sm:text-base text-[#F7F1E5]/90">
            {siteConfig.openingBanner.subtext[lang]}
          </p>
        </div>

        {/* Bowling scoreboard style countdown */}
        <div className="flex items-center gap-2" dir="ltr" aria-label="Countdown to opening">
          {[
            { label: lang === 'en' ? 'DAYS' : 'ימים', value: timeLeft.days },
            { label: lang === 'en' ? 'HRS' : 'שעות', value: timeLeft.hours },
            { label: lang === 'en' ? 'MIN' : 'דקות', value: timeLeft.minutes },
          ].map((u) => (
            <div
              key={u.label}
              className="min-w-[58px] rounded-xl bg-[#120F0C] border border-[#D9A441]/35 px-2.5 py-2 text-center"
            >
              <div className="font-display text-lg sm:text-xl font-extrabold leading-none text-[#D9A441] tabular-nums">
                {String(u.value).padStart(2, '0')}
              </div>
              <div className="mt-1 text-[10px] tracking-wider text-[#F7F1E5]/70">{u.label}</div>
            </div>
          ))}
        </div>
      </div>

      {!open && !submitted && (
        <div className="relative z-10">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="pressable mt-4 inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#C86D2D] px-5 py-2.5 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
          >
            <Cake className="h-4 w-4" />
            {lang === 'en' ? 'Join our list & Birthday Club' : 'הצטרפו לרשימה ולמועדון ימי ההולדת'}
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
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="relative z-10 mt-4 grid gap-3 sm:grid-cols-2"
          >
            <label className="block text-xs font-semibold text-[#F7F1E5]/90">
              {lang === 'en' ? 'Name' : 'שם'}
              <input
                required
                type="text"
                value={name}
                onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] px-3 text-sm text-[#1F1B17]"
              />
              {touched.name && errors.name && (
                <span className="mt-1 block text-xs text-[#FCD34D]">{errors.name}</span>
              )}
            </label>
            <label className="block text-xs font-semibold text-[#F7F1E5]/90">
              {lang === 'en' ? 'Email' : 'אימייל'}
              <input
                required
                type="email"
                value={email}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] px-3 text-sm text-[#1F1B17]"
              />
              {touched.email && errors.email && (
                <span className="mt-1 block text-xs text-[#FCD34D]">{errors.email}</span>
              )}
            </label>
            <label className="block text-xs font-semibold text-[#F7F1E5]/90">
              {lang === 'en' ? 'Phone' : 'טלפון'}
              <input
                required
                type="tel"
                value={phone}
                onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] px-3 text-sm text-[#1F1B17]"
              />
              {touched.phone && errors.phone && (
                <span className="mt-1 block text-xs text-[#FCD34D]">{errors.phone}</span>
              )}
            </label>
            <div className="flex flex-col justify-end">
              <label className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[#F7F1E5] cursor-pointer">
                <input
                  type="checkbox"
                  checked={birthdayClub}
                  onChange={(e) => setBirthdayClub(e.target.checked)}
                  className="h-4 w-4 accent-[#D9A441]"
                />
                {lang === 'en' ? 'Join the Birthday Club' : 'הצטרפו למועדון ימי ההולדת'}
              </label>
            </div>
            <AnimatePresence>
              {birthdayClub && (
                <motion.label
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="block text-xs font-semibold text-[#F7F1E5]/90 sm:col-span-2"
                >
                  {lang === 'en' ? "Child's birthday month" : 'חודש יום ההולדת של הילד/ה'}
                  <input
                    type="text"
                    placeholder={lang === 'en' ? 'e.g. March' : 'למשל מרץ'}
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="mt-1 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] px-3 text-sm text-[#1F1B17]"
                  />
                </motion.label>
              )}
            </AnimatePresence>
            <div className="sm:col-span-2 flex flex-wrap gap-2 pt-1">
              <button
                type="submit"
                className="pressable min-h-[44px] rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
              >
                {lang === 'en' ? 'Join the list' : 'הצטרפות'}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="pressable min-h-[44px] rounded-full border border-[#F7F1E5]/30 px-5 text-sm text-[#F7F1E5]/85"
              >
                {lang === 'en' ? 'Close' : 'סגור'}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {submitted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 mt-4 flex items-center gap-2 rounded-xl bg-[#2E4D36] px-4 py-3 text-sm text-[#F7F1E5]"
        >
          <CheckCircle2 className="h-5 w-5 text-[#D9A441] shrink-0" />
          <span>
            {lang === 'en'
              ? `Thanks, ${name}! (Demo form — connects to ${siteConfig.contact.email})`
              : `תודה, ${name}! (טופס הדגמה — מתחבר אל ${siteConfig.contact.email})`}
          </span>
        </motion.div>
      )}
    </section>
  );
}
