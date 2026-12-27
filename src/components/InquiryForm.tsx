import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronDown, Send } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { EASE_OUT, SPRING_UI } from './MotionPrimitives';
import { useToast } from './ToastProvider';

interface InquiryFormProps {
  lang: 'en' | 'he';
  variant: 'party' | 'contact';
}

export function InquiryForm({ lang, variant }: InquiryFormProps) {
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  // Party progress stepper state
  const [step, setStep] = useState(1);
  const [partyType, setPartyType] = useState<'birthday' | 'barMitzvah'>('birthday');
  const [addLaserTag, setAddLaserTag] = useState(false);
  const [childrenCount, setChildrenCount] = useState(20);
  const [date, setDate] = useState('');

  // Shared contact fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [planning, setPlanning] = useState('');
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
          'General Question',
        ]
      : [
          'יום הולדת',
          'בר / בת מצווה',
          'אירוע חברה',
          'יום יחידה / גיבוש צה״ל',
          'בית ספר או תנועת נוער',
          'ליגת באולינג / פאוור פליי',
          'שאלה כללית',
        ];

  const filteredOptions = planningOptions.filter((o) =>
    o.toLowerCase().includes(planning.trim().toLowerCase())
  );

  const errors = {
    name: !name.trim() ? (lang === 'en' ? 'Name is required.' : 'יש להזין שם.') : '',
    phone:
      phone.replace(/\D/g, '').length < 7
        ? lang === 'en'
          ? 'Enter a valid phone number.'
          : 'יש להזין טלפון תקין.'
        : '',
    email:
      variant === 'contact' && (!email.trim() || !email.includes('@'))
        ? lang === 'en'
          ? 'Enter a valid email address.'
          : 'יש להזין אימייל תקין.'
        : '',
  };

  const basePrice = partyType === 'birthday' ? 2000 : 6000;
  const laserPrice = addLaserTag ? (partyType === 'birthday' ? 700 : 1750) : 0;
  const totalEstimate = basePrice + laserPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, phone: true, email: true });
    if (errors.name || errors.phone || errors.email) return;
    setSubmitted(true);
    showToast({
      message:
        lang === 'en'
          ? `Inquiry ready for ${siteConfig.contact.email}`
          : `הפנייה נשמרה ושולחת אל ${siteConfig.contact.email}`,
      tone: 'success',
    });
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={SPRING_UI}
        className="rounded-[24px] bg-[#2E4D36] p-6 text-[#F7F1E5] flex items-start gap-3 elev-2"
      >
        <CheckCircle2 className="h-6 w-6 text-[#D9A441] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="font-display text-lg font-bold text-[#F7F1E5]">
            {lang === 'en' ? 'Request received!' : 'הפנייה התקבלה!'}
          </h3>
          <p className="text-sm text-[#F7F1E5]/90">
            {lang === 'en'
              ? `Thanks, ${name}. This demo form is ready to connect to ${siteConfig.contact.email}.`
              : `תודה, ${name}. טופס הדגמה זה מוכן לחיבור אל ${siteConfig.contact.email}.`}
          </p>
          {variant === 'party' && (
            <p className="text-xs text-[#D9A441] font-bold pt-1">
              {lang === 'en'
                ? `Selected opening estimate: ₪${totalEstimate.toLocaleString()}`
                : `הערכת פתיחה שנבחרה: ₪${totalEstimate.toLocaleString()}`}
            </p>
          )}
        </div>
      </motion.div>
    );
  }

  // Party variant uses a 3-step Progress Stepper
  if (variant === 'party') {
    const steps = [
      { id: 1, label: lang === 'en' ? 'Package' : 'חבילה' },
      { id: 2, label: lang === 'en' ? 'Date & Size' : 'תאריך וכמות' },
      { id: 3, label: lang === 'en' ? 'Details' : 'פרטים' },
    ];

    return (
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-[26px] bg-[#EDE2CE] hairline-card p-5 sm:p-6 space-y-6"
      >
        {/* Progress Stepper */}
        <div className="flex items-center justify-between gap-2" aria-label="Booking progress">
          {steps.map((s, idx) => {
            const done = step > s.id;
            const current = step === s.id;
            return (
              <div key={s.id} className="flex items-center flex-1 last:flex-none gap-2">
                <button
                  type="button"
                  onClick={() => setStep(s.id)}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold shrink-0"
                >
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                      done
                        ? 'bg-[#2E4D36] text-[#F7F1E5]'
                        : current
                          ? 'bg-[#C86D2D] text-[#F7F1E5]'
                          : 'bg-[#F7F1E5] text-[#655548] border border-[#5A3D28]/20'
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : s.id}
                  </span>
                  <span className={current ? 'text-[#1F1B17]' : 'text-[#655548]'}>{s.label}</span>
                </button>
                {idx < steps.length - 1 && (
                  <div className="h-[2px] flex-1 bg-[#5A3D28]/15 overflow-hidden rounded-full">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: step > s.id ? 1 : 0 }}
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                      className="h-full origin-start bg-[#2E4D36]"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Live Opening Estimate Bar */}
        <div className="rounded-2xl bg-[#1F1B17] text-[#F7F1E5] px-4 py-3 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#F7F1E5]/80">
            {lang === 'en' ? 'Opening price estimate' : 'הערכת מחיר פתיחה'}
          </span>
          <motion.span
            key={totalEstimate}
            initial={{ opacity: 0.4, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-lg font-extrabold text-[#D9A441] tabular-nums"
          >
            ₪{totalEstimate.toLocaleString()}
          </motion.span>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="space-y-4"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {(
                  [
                    {
                      id: 'birthday',
                      title: lang === 'en' ? 'Birthday Party' : 'יום הולדת',
                      sub: lang === 'en' ? '2 hours • Up to 20 children' : 'שעתיים • עד 20 ילדים',
                      price: '₪2,000',
                    },
                    {
                      id: 'barMitzvah',
                      title: lang === 'en' ? 'Bar Mitzvah Party' : 'בר / בת מצווה',
                      sub: lang === 'en' ? '5 hours • Up to 50 children' : '5 שעות • עד 50 ילדים',
                      price: '₪6,000',
                    },
                  ] as const
                ).map((pkg) => {
                  const selected = partyType === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => {
                        setPartyType(pkg.id);
                        setChildrenCount(pkg.id === 'birthday' ? 20 : 50);
                      }}
                      className={`pressable rounded-2xl p-4 text-start border transition-colors ${
                        selected
                          ? 'bg-[#2E4D36] text-[#F7F1E5] border-[#2E4D36]'
                          : 'bg-[#F7F1E5] text-[#1F1B17] border-[#5A3D28]/15 hover:bg-[#F3E9D8]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-lg font-bold">{pkg.title}</span>
                        <span className={`font-display font-extrabold ${selected ? 'text-[#D9A441]' : 'text-[#C86D2D]'}`}>
                          {pkg.price}
                        </span>
                      </div>
                      <p className={`mt-1 text-xs ${selected ? 'text-[#F7F1E5]/85' : 'text-[#655548]'}`}>
                        {pkg.sub}
                      </p>
                    </button>
                  );
                })}
              </div>

              <label className="flex items-center justify-between gap-3 rounded-2xl bg-[#F7F1E5] border border-[#5A3D28]/15 px-4 py-3 cursor-pointer">
                <div>
                  <span className="block text-sm font-bold text-[#1F1B17]">
                    {lang === 'en' ? 'Add a Laser Tag game for the group' : 'הוספת משחק לייזר טאג לקבוצה'}
                  </span>
                  <span className="text-xs text-[#655548]">
                    {partyType === 'birthday' ? '+ ₪700' : '+ ₪1,750'}
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={addLaserTag}
                  onChange={(e) => setAddLaserTag(e.target.checked)}
                  className="h-5 w-5 accent-[#C86D2D]"
                />
              </label>
            </motion.div>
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
              <label className="block text-sm font-semibold text-[#1F1B17]">
                {lang === 'en' ? 'Preferred date' : 'תאריך מועדף'}
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1.5 w-full min-h-[46px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
                />
              </label>
              <label className="block text-sm font-semibold text-[#1F1B17]">
                {lang === 'en' ? 'Number of children' : 'מספר ילדים'}
                <input
                  type="number"
                  min={5}
                  max={100}
                  value={childrenCount}
                  onChange={(e) => setChildrenCount(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full min-h-[46px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
                />
              </label>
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
              <label className="block text-sm font-semibold text-[#1F1B17]">
                {lang === 'en' ? 'Name' : 'שם'}
                <input
                  required
                  type="text"
                  value={name}
                  onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full min-h-[46px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
                />
                {touched.name && errors.name && (
                  <span className="mt-1 block text-xs text-[#B91C1C]">{errors.name}</span>
                )}
              </label>
              <label className="block text-sm font-semibold text-[#1F1B17]">
                {lang === 'en' ? 'Phone' : 'טלפון'}
                <input
                  required
                  type="tel"
                  value={phone}
                  onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5 w-full min-h-[46px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
                />
                {touched.phone && errors.phone && (
                  <span className="mt-1 block text-xs text-[#B91C1C]">{errors.phone}</span>
                )}
              </label>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between gap-3 pt-1">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="pressable inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[#5A3D28]/25 bg-[#F7F1E5] px-5 text-sm font-bold text-[#1F1B17]"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              <span>{lang === 'en' ? 'Back' : 'חזרה'}</span>
            </button>
          ) : (
            <span className="text-xs text-[#655548]">
              {lang === 'en' ? `Sends to ${siteConfig.contact.email}` : `נשלח אל ${siteConfig.contact.email}`}
            </span>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="pressable inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-[#C86D2D] px-6 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
            >
              <span>{lang === 'en' ? 'Next' : 'הבא'}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          ) : (
            <button
              type="submit"
              className="pressable inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#C86D2D] px-7 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
            >
              <Send className="h-4 w-4" />
              <span>{lang === 'en' ? 'Check a Date' : 'בדיקת תאריך'}</span>
            </button>
          )}
        </div>
      </form>
    );
  }

  // Contact variant with Combobox + Inline validation + Progressive Disclosure
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[26px] bg-[#EDE2CE] hairline-card p-5 sm:p-6 space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-[#1F1B17]">
          {lang === 'en' ? 'Name' : 'שם'}
          <input
            required
            type="text"
            value={name}
            onBlur={() => setTouched((t) => ({ ...t, name: true }))}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full min-h-[46px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
          />
          {touched.name && errors.name && (
            <span className="mt-1 block text-xs text-[#B91C1C]">{errors.name}</span>
          )}
        </label>
        <label className="block text-sm font-semibold text-[#1F1B17]">
          {lang === 'en' ? 'Phone' : 'טלפון'}
          <input
            required
            type="tel"
            value={phone}
            onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 w-full min-h-[46px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
          />
          {touched.phone && errors.phone && (
            <span className="mt-1 block text-xs text-[#B91C1C]">{errors.phone}</span>
          )}
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-[#1F1B17]">
          {lang === 'en' ? 'Email' : 'אימייל'}
          <input
            required
            type="email"
            value={email}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full min-h-[46px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
          />
          {touched.email && errors.email && (
            <span className="mt-1 block text-xs text-[#B91C1C]">{errors.email}</span>
          )}
        </label>
        <label className="block text-sm font-semibold text-[#1F1B17]">
          {lang === 'en' ? 'Preferred date' : 'תאריך מועדף'}
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1.5 w-full min-h-[46px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
          />
        </label>
      </div>

      {/* Combobox: searchable event type */}
      <div className="relative">
        <label className="block text-sm font-semibold text-[#1F1B17]">
          {lang === 'en' ? "What you're planning" : 'מה אתם מתכננים'}
          <input
            type="text"
            value={planning}
            onFocus={() => setComboOpen(true)}
            onBlur={() => window.setTimeout(() => setComboOpen(false), 160)}
            onChange={(e) => {
              setPlanning(e.target.value);
              setComboOpen(true);
            }}
            placeholder={lang === 'en' ? 'Type or pick an option...' : 'הקלידו או בחרו אפשרות...'}
            className="mt-1.5 w-full min-h-[46px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
          />
        </label>
        <AnimatePresence>
          {comboOpen && filteredOptions.length > 0 && (
            <motion.ul
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.14 }}
              className="absolute start-0 end-0 top-full mt-1 z-30 max-h-52 overflow-y-auto rounded-2xl bg-[#F7F1E5] border border-[#5A3D28]/18 p-1 elev-2"
            >
              {filteredOptions.map((opt) => (
                <li key={opt}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setPlanning(opt);
                      setComboOpen(false);
                    }}
                    className="w-full rounded-xl px-3.5 py-2.5 text-start text-sm font-semibold text-[#1F1B17] hover:bg-[#EDE2CE]"
                  >
                    {opt}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* Progressive Disclosure for extra notes */}
      <div>
        <button
          type="button"
          onClick={() => setShowExtras((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2E4D36] hover:underline"
        >
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showExtras ? 'rotate-180' : ''}`} />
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
            <motion.textarea
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              rows={3}
              placeholder={lang === 'en' ? 'Tell us about your group...' : 'ספרו לנו על הקבוצה שלכם...'}
              className="mt-2 w-full rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 p-3.5 text-base text-[#1F1B17]"
            />
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
        <button
          type="submit"
          className="pressable inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C86D2D] px-7 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
        >
          <Send className="h-4 w-4" />
          {lang === 'en' ? 'Send Message' : 'שליחת הודעה'}
        </button>
        <span className="text-xs text-[#655548]">
          {lang === 'en'
            ? `Sends to ${siteConfig.contact.email}`
            : `נשלח אל ${siteConfig.contact.email}`}
        </span>
      </div>
    </form>
  );
}
