import { motion, useReducedMotion } from 'framer-motion';
import { CountUpNumber, EASE_OUT } from './ui/Motion';

interface StatsStripProps {
  lang: 'en' | 'he';
  paused?: boolean;
}

/**
 * Animated lodge scoreboard metrics strip with timber ruler dividers
 * and scroll-triggered spring count-up numbers.
 */
export function StatsStrip({ lang, paused = false }: StatsStripProps) {
  const reduce = useReducedMotion();
  const disable = Boolean(reduce || paused);

  const stats = [
    {
      value: 10,
      suffix: '',
      label: lang === 'en' ? 'Bowling lanes' : 'מסלולי באולינג',
      sub: lang === 'en' ? 'Shoes included' : 'כולל נעליים',
      accent: 'text-ember-text',
    },
    {
      value: 24,
      suffix: '',
      label: lang === 'en' ? 'Laser Tag players' : 'שחקני לייזר טאג',
      sub: lang === 'en' ? 'Two-level Old West' : 'מערב פרוע דו-קומתי',
      accent: 'text-laser',
    },
    {
      value: 6,
      suffix: '',
      label: lang === 'en' ? 'VR Arena players' : 'שחקנים בזירת VR',
      sub: lang === 'en' ? 'Shared 15-min missions' : 'משימות של 15 דקות',
      accent: 'text-vr',
    },
    {
      value: 17,
      suffix: '+',
      label: lang === 'en' ? 'Laser game modes' : 'מצבי משחק בלייזר',
      sub: lang === 'en' ? 'Solo, Teams, Zombies' : 'סולו, קבוצות, זומבים',
      accent: 'text-timber',
    },
    {
      value: 30,
      suffix: '%',
      label: lang === 'en' ? 'Off for IDF' : 'הנחה לחיילים',
      sub: lang === 'en' ? 'With valid ID' : 'בהצגת חוגר',
      accent: 'text-pine',
    },
  ];

  return (
    <div
      aria-label={lang === 'en' ? 'GO.Land venue at a glance' : 'GO.Land במבט מהיר'}
      className="rounded-2xl bg-container border border-hairline p-4 sm:p-6"
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={disable ? false : { opacity: 0.01, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.42, delay: idx * 0.05, ease: EASE_OUT }}
            className="hover-lift rounded-xl bg-elevated p-4 border border-hairline flex flex-col justify-between gap-2 last:col-span-2 sm:last:col-span-1"
          >
            <div className="flex items-start justify-between gap-2">
              <span
                className={`font-display text-3xl sm:text-4xl font-extrabold leading-none ${stat.accent}`}
              >
                <CountUpNumber target={stat.value} suffix={stat.suffix} paused={paused} />
              </span>
              <span className="inline-flex items-center gap-1 pt-1" aria-hidden="true">
                <span className="h-3 w-0.5 rounded-full bg-hairline" />
                <span className="h-2 w-0.5 rounded-full bg-hairline" />
              </span>
            </div>
            <div className="space-y-1">
              <p className="font-display text-sm font-bold text-ink leading-snug">{stat.label}</p>
              <p className="text-xs font-medium text-muted leading-snug">{stat.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
