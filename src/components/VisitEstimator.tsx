import { useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, ShieldCheck } from 'lucide-react';
import { EASE_OUT, SegmentedControl } from './MotionPrimitives';
import type { PageId } from '../data/nav';

interface VisitEstimatorProps {
  lang: 'en' | 'he';
  onNavigate?: (page: PageId) => void;
}

/**
 * Interactive "Plan Your Evening" estimator using ONLY exact GO.Land brief prices.
 */
export function VisitEstimator({ lang, onNavigate }: VisitEstimatorProps) {
  const [players, setPlayers] = useState(4);
  const [windowMode, setWindowMode] = useState<'peak' | 'offpeak'>('peak');
  const [bowling, setBowling] = useState<'none' | '1game' | 'powerplay'>('1game');
  const [vr, setVr] = useState<'none' | '1' | '3'>('none');
  const [laser, setLaser] = useState<'none' | '1' | '3'>('none');
  const [idf, setIdf] = useState(false);

  const bowlingPerPerson =
    bowling === 'none'
      ? 0
      : bowling === 'powerplay'
        ? 80
        : windowMode === 'peak'
          ? 40
          : 35;

  const vrPerPerson = vr === 'none' ? 0 : vr === '1' ? 45 : 110;
  const laserPerPerson = laser === 'none' ? 0 : laser === '1' ? 45 : 110;

  const rawPerPerson = bowlingPerPerson + vrPerPerson + laserPerPerson;
  const totalRaw = rawPerPerson * players;
  const totalFinal = idf ? Math.round(totalRaw * 0.7) : totalRaw;
  const savings = totalRaw - totalFinal;

  const canPowerPlay = windowMode === 'offpeak';

  return (
    <div className="rounded-2xl bg-elevated p-6 sm:p-8 shadow-elev-1 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h3 className="font-display text-2xl font-extrabold text-ink">
            {lang === 'en' ? 'Estimate your visit' : 'חשבו את הביקור שלכם'}
          </h3>
          <p className="text-sm text-muted">
            {lang === 'en'
              ? 'Built from our exact activity prices — no hidden fees.'
              : 'מבוסס על המחירים המדויקים שלנו — ללא הפתעות.'}
          </p>
        </div>

        <SegmentedControl
          layoutId="estimatorWindowMode"
          label={lang === 'en' ? 'Time of visit' : 'זמן הביקור'}
          value={windowMode}
          onChange={(next) => {
            setWindowMode(next);
            if (next === 'peak' && bowling === 'powerplay') setBowling('1game');
          }}
          options={[
            { value: 'peak', label: lang === 'en' ? 'Peak' : 'שיא' },
            { value: 'offpeak', label: lang === 'en' ? 'Off-peak (Sun–Thu 1–4 PM)' : 'שפל (א׳–ה׳ 13–16)' },
          ]}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-5">
          {/* Group size stepper */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-container p-4">
            <span className="text-sm font-bold text-ink">
              {lang === 'en' ? 'How many players?' : 'כמה שחקנים?'}
            </span>
            <div className="inline-flex items-center gap-3">
              <button
                type="button"
                aria-label={lang === 'en' ? 'Remove one player' : 'הפחיתו שחקן'}
                onClick={() => setPlayers((p) => Math.max(1, p - 1))}
                className="pressable inline-flex h-11 w-11 items-center justify-center rounded-full bg-elevated border border-field text-ink hover:bg-container-high"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-8 text-center font-display text-xl font-extrabold text-ink tabular">
                {players}
              </span>
              <button
                type="button"
                aria-label={lang === 'en' ? 'Add one player' : 'הוסיפו שחקן'}
                onClick={() => setPlayers((p) => Math.min(24, p + 1))}
                className="pressable inline-flex h-11 w-11 items-center justify-center rounded-full bg-elevated border border-field text-ink hover:bg-container-high"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Activities choice chips */}
          <div className="grid gap-4 sm:grid-cols-3">
            <fieldset className="space-y-2">
              <legend className="text-sm font-bold text-ink mb-2">
                {lang === 'en' ? 'Bowling (shoes incl.)' : 'באולינג (כולל נעליים)'}
              </legend>
              <div className="flex flex-col gap-2">
                {[
                  { id: 'none' as const, label: lang === 'en' ? 'Skip' : 'ללא', price: '₪0' },
                  {
                    id: '1game' as const,
                    label: lang === 'en' ? '1 game' : 'משחק אחד',
                    price: windowMode === 'peak' ? '₪40' : '₪35',
                  },
                  {
                    id: 'powerplay' as const,
                    label: lang === 'en' ? '3-Hr Power Play' : 'פאוור פליי 3 שעות',
                    price: '₪80',
                    disabled: !canPowerPlay,
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={opt.disabled}
                    aria-pressed={bowling === opt.id}
                    onClick={() => setBowling(opt.id)}
                    className={`pressable flex min-h-11 items-center justify-between gap-2 rounded-md px-3 text-sm font-semibold border ${
                      bowling === opt.id
                        ? 'bg-pine text-ink-inverse border-pine'
                        : opt.disabled
                          ? 'bg-container/60 text-muted border-hairline opacity-60 cursor-not-allowed'
                          : 'bg-elevated text-ink border-field hover:bg-container'
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    <span className="tabular font-bold shrink-0">{opt.price}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="space-y-2">
              <legend className="text-sm font-bold text-ink mb-2">
                {lang === 'en' ? 'VR Arena (15 min)' : 'זירת VR (15 דקות)'}
              </legend>
              <div className="flex flex-col gap-2">
                {[
                  { id: 'none' as const, label: lang === 'en' ? 'Skip' : 'ללא', price: '₪0' },
                  { id: '1' as const, label: lang === 'en' ? '1 game' : 'משחק אחד', price: '₪45' },
                  { id: '3' as const, label: lang === 'en' ? '3 games' : '3 משחקים', price: '₪110' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={vr === opt.id}
                    onClick={() => setVr(opt.id)}
                    className={`pressable flex min-h-11 items-center justify-between gap-2 rounded-md px-3 text-sm font-semibold border ${
                      vr === opt.id
                        ? 'bg-pine text-ink-inverse border-pine'
                        : 'bg-elevated text-ink border-field hover:bg-container'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="tabular font-bold shrink-0">{opt.price}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="space-y-2">
              <legend className="text-sm font-bold text-ink mb-2">
                {lang === 'en' ? 'Laser Tag (30 min)' : 'לייזר טאג (30 דקות)'}
              </legend>
              <div className="flex flex-col gap-2">
                {[
                  { id: 'none' as const, label: lang === 'en' ? 'Skip' : 'ללא', price: '₪0' },
                  { id: '1' as const, label: lang === 'en' ? '1 game' : 'משחק אחד', price: '₪45' },
                  { id: '3' as const, label: lang === 'en' ? '3 games' : '3 משחקים', price: '₪110' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={laser === opt.id}
                    onClick={() => setLaser(opt.id)}
                    className={`pressable flex min-h-11 items-center justify-between gap-2 rounded-md px-3 text-sm font-semibold border ${
                      laser === opt.id
                        ? 'bg-pine text-ink-inverse border-pine'
                        : 'bg-elevated text-ink border-field hover:bg-container'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="tabular font-bold shrink-0">{opt.price}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <label className="flex min-h-12 items-center justify-between gap-3 rounded-xl bg-container px-4 py-3 cursor-pointer">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-ink">
              <ShieldCheck className="h-5 w-5 text-pine shrink-0" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? 'Apply 30% Soldiers & IDF discount (valid IDF ID)'
                  : 'החל 30% הנחה לחיילים וצה״ל (בהצגת חוגר בתוקף)'}
              </span>
            </span>
            <input
              type="checkbox"
              checked={idf}
              onChange={(e) => setIdf(e.target.checked)}
              className="h-5 w-5 accent-pine shrink-0"
            />
          </label>
        </div>

        {/* Summary readout */}
        <div className="lg:col-span-4 surface-dark scoreboard-dot-grid rounded-2xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-ink-inverse-muted">
              {lang === 'en' ? 'Estimated total' : 'סה״כ משוער'}
            </p>
            <motion.p
              key={totalFinal}
              initial={{ opacity: 0.45, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="font-display text-5xl font-extrabold text-gold tabular leading-none"
            >
              ₪{totalFinal.toLocaleString()}
            </motion.p>
            <p className="text-sm text-ink-inverse-muted tabular">
              {lang === 'en'
                ? `${players} × ₪${idf ? Math.round(rawPerPerson * 0.7) : rawPerPerson} / person`
                : `${players} × ₪${idf ? Math.round(rawPerPerson * 0.7) : rawPerPerson} לאדם`}
            </p>
            {savings > 0 && (
              <p className="text-xs font-bold text-vr-light tabular">
                {lang === 'en'
                  ? `Includes ₪${savings.toLocaleString()} IDF discount`
                  : `כולל ₪${savings.toLocaleString()} הנחת חיילים`}
              </p>
            )}
          </div>

          <div className="space-y-3">
            <p className="text-xs text-ink-inverse-muted">
              {lang === 'en'
                ? 'Food & drinks from our Glatt kosher kitchen are ordered separately.'
                : 'אוכל ושתייה מהמטבח הבשרי הגלאט כשר מוזמנים בנפרד.'}
            </p>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="pressable min-h-12 w-full rounded-full bg-ember px-5 text-sm font-bold text-white hover:bg-ember-hover"
              >
                {lang === 'en' ? 'Ask about booking' : 'בדיקת זמינות והזמנה'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
