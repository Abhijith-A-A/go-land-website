import { useEffect } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import type { PageId } from '../data/nav';

export interface DrawerPayload {
  id: string;
  pageId: PageId;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  priceTag?: string;
  image: string;
  imageAlt: string;
  accent: 'warm' | 'vr' | 'laser' | 'olive';
  ctaLabel: string;
}

interface DetailDrawerProps {
  item: DrawerPayload | null;
  onClose: () => void;
  lang: 'en' | 'he';
  onNavigate: (page: PageId) => void;
}

export function DetailDrawer({ item, onClose, lang, onNavigate }: DetailDrawerProps) {
  const dragControls = useDragControls();
  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  const accentBorder =
    item?.accent === 'vr'
      ? 'border-[#38BDF8]/50'
      : item?.accent === 'laser'
        ? 'border-[#A855F7]/50'
        : item?.accent === 'olive'
          ? 'border-[#2E4D36]/40'
          : 'border-[#D9A441]/40';

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-[75] flex items-end lg:items-stretch justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#140F0B]/68 backdrop-blur-xs"
          />

          {/* Panel: bottom sheet on mobile, side drawer on desktop */}
          <motion.div
            initial={{ y: 40, x: 0, opacity: 0.85 }}
            animate={{ y: 0, x: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            drag="y"
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 260 }}
            dragElastic={{ top: 0.04, bottom: 0.55 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110 || info.velocity.y > 480) onClose();
            }}
            className={`relative z-10 w-full max-h-[88svh] lg:max-h-none lg:h-full lg:max-w-[460px] overflow-y-auto rounded-t-[28px] lg:rounded-t-none lg:rounded-s-[28px] bg-[#F7F1E5] border-t lg:border-t-0 lg:border-s border-[#5A3D28]/20 elev-3 flex flex-col`}
          >
            {/* Mobile drag handle */}
            <div
              onPointerDown={(e) => dragControls.start(e)}
              className="lg:hidden flex justify-center pt-3 pb-2 touch-none cursor-grab active:cursor-grabbing"
            >
              <span className="h-1.5 w-12 rounded-full bg-[#5A3D28]/25" />
            </div>

            <div className={`relative aspect-[16/10] w-full overflow-hidden border-b-2 ${accentBorder} shrink-0`}>
              <img src={item.image} alt={item.imageAlt} className="h-full w-full object-cover" />
              <div className="card-scrim absolute inset-0" />
              <button
                type="button"
                onClick={onClose}
                aria-label={lang === 'en' ? 'Close details' : 'סגור פרטים'}
                className="pressable absolute top-3 end-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1F1B17]/80 text-[#F7F1E5] backdrop-blur-xs hover:bg-[#1F1B17]"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-3 start-4 end-4 text-[#F7F1E5]">
                <span className="inline-flex rounded-full bg-[#1F1B17]/75 px-3 py-1 text-[11px] font-bold tracking-wide text-[#D9A441] backdrop-blur-xs">
                  {item.badge}
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-[#F7F1E5]">
                  {item.title}
                </h2>
              </div>
            </div>

            <div className="flex-1 p-5 sm:p-6 space-y-5">
              <div>
                <p className="font-script text-2xl text-[#C86D2D]">{item.subtitle}</p>
                <p className="mt-2 text-base text-[#2B231D] leading-relaxed">{item.description}</p>
              </div>

              {item.priceTag && (
                <div className="rounded-2xl bg-[#EDE2CE] hairline-card px-4 py-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#655548]">
                    {lang === 'en' ? 'Pricing' : 'מחיר'}
                  </span>
                  <span className="font-display text-base font-extrabold text-[#2E4D36]">
                    {item.priceTag}
                  </span>
                </div>
              )}

              <ul className="space-y-2.5">
                {item.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#2B231D]">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-[#C86D2D] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#5A3D28]/12 bg-[#EDE2CE]/65 p-4 sm:p-5 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const target = item.pageId;
                  onClose();
                  onNavigate(target);
                }}
                className="pressable flex-1 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C86D2D] px-5 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
              >
                <span>{item.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="pressable inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#5A3D28]/25 bg-[#F7F1E5] px-5 text-sm font-bold text-[#1F1B17]"
              >
                {lang === 'en' ? 'Keep browsing' : 'המשך לגלוש'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
