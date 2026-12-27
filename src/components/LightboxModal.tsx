import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { VenuePhoto } from '../data/photos';

interface LightboxModalProps {
  photos: VenuePhoto[];
  activeId: string | null;
  onSelect: (id: string | null) => void;
  lang: 'en' | 'he';
}

export function LightboxModal({ photos, activeId, onSelect, lang }: LightboxModalProps) {
  const index = photos.findIndex((p) => p.id === activeId);
  const photo = index >= 0 ? photos[index] : null;

  useEffect(() => {
    if (!photo) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelect(null);
      if (e.key === 'ArrowRight') {
        const next = photos[(index + 1) % photos.length];
        if (next) onSelect(next.id);
      }
      if (e.key === 'ArrowLeft') {
        const prevPhoto = photos[(index - 1 + photos.length) % photos.length];
        if (prevPhoto) onSelect(prevPhoto.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [index, onSelect, photo, photos]);

  return (
    <AnimatePresence>
      {photo && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={photo.title[lang]}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => onSelect(null)}
            className="absolute inset-0 bg-[#120D09]/88 backdrop-blur-sm"
          />

          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-4xl overflow-hidden rounded-[24px] bg-[#1F1B17] border border-[#D9A441]/30 elev-3"
          >
            <div className="relative bg-[#120D09]">
              <img
                src={photo.src}
                alt={photo.alt[lang]}
                className="w-full max-h-[72vh] object-contain"
              />
              <button
                type="button"
                onClick={() => onSelect(null)}
                aria-label={lang === 'en' ? 'Close gallery image' : 'סגור תמונה'}
                className="pressable absolute top-3 end-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1F1B17]/85 text-[#F7F1E5] hover:bg-[#C86D2D]"
              >
                <X className="h-5 w-5" />
              </button>

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label={lang === 'en' ? 'Previous photo' : 'תמונה קודמת'}
                    onClick={() => onSelect(photos[(index - 1 + photos.length) % photos.length].id)}
                    className="pressable absolute start-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1F1B17]/75 text-[#F7F1E5] hover:bg-[#C86D2D]"
                  >
                    <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    aria-label={lang === 'en' ? 'Next photo' : 'תמונה הבאה'}
                    onClick={() => onSelect(photos[(index + 1) % photos.length].id)}
                    className="pressable absolute end-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1F1B17]/75 text-[#F7F1E5] hover:bg-[#C86D2D]"
                  >
                    <ChevronRight className="h-5 w-5 rtl:rotate-180" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[#F7F1E5]">
              <div>
                <h3 className="font-display text-lg font-bold text-[#F7F1E5]">
                  {photo.title[lang]}
                </h3>
                <p className="text-sm text-[#F7F1E5]/75">{photo.caption[lang]}</p>
              </div>
              <span className="text-xs font-bold text-[#D9A441] shrink-0">
                {index + 1} / {photos.length}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
