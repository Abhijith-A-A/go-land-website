import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { VenuePhoto } from '../data/photos';
import { renderWithBrand } from './Brand';

interface LightboxModalProps {
  photos: VenuePhoto[];
  activeId: string | null;
  lang: 'en' | 'he';
  onClose: () => void;
  onSelect: (id: string) => void;
}

export function LightboxModal({ photos, activeId, lang, onClose, onSelect }: LightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const currentIdx = activeId ? photos.findIndex((p) => p.id === activeId) : -1;
  const active = currentIdx >= 0 ? photos[currentIdx] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
    else if (!active && dialog.open) dialog.close();
  }, [active]);

  const goPrev = () => {
    if (currentIdx < 0) return;
    const prev = (currentIdx - 1 + photos.length) % photos.length;
    onSelect(photos[prev].id);
  };

  const goNext = () => {
    if (currentIdx < 0) return;
    const next = (currentIdx + 1) % photos.length;
    onSelect(photos[next].id);
  };

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      const isRtl = document.documentElement.dir === 'rtl';
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (isRtl) goPrev();
        else goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isRtl) goNext();
        else goPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lightbox-caption-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="gl-dialog surface-dark fixed inset-0 w-full h-full m-0 bg-transparent"
    >
      {active && (
        <div className="flex h-full w-full flex-col items-center justify-center p-4 sm:p-8">
          <div className="surface-dark w-full max-w-5xl rounded-2xl border border-hairline-inverse overflow-hidden shadow-elev-2">
            <div className="relative aspect-[2000/1116] w-full bg-inverse">
              <img
                src={active.src}
                alt={active.alt[lang]}
                width={active.width}
                height={active.height}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label={lang === 'en' ? 'Close gallery' : 'סגור גלריה'}
                className="pressable absolute top-4 end-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-inverse/90 text-ink-inverse hover:bg-ember"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={lang === 'en' ? 'Previous photo' : 'תמונה קודמת'}
                  className="pressable inline-flex h-11 w-11 items-center justify-center rounded-full bg-inverse/90 text-ink-inverse hover:bg-ember"
                >
                  <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
                </button>
                <span className="rounded-full bg-inverse/90 px-4 py-1 text-xs font-bold text-gold tabular">
                  {currentIdx + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={lang === 'en' ? 'Next photo' : 'תמונה הבאה'}
                  className="pressable inline-flex h-11 w-11 items-center justify-center rounded-full bg-inverse/90 text-ink-inverse hover:bg-ember"
                >
                  <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1 p-5 sm:p-6">
              <h2 id="lightbox-caption-title" className="font-display text-xl font-bold text-ink-inverse">
                {renderWithBrand(active.title[lang], true)}
              </h2>
              <p className="text-sm text-ink-inverse-muted">
                {renderWithBrand(active.caption[lang], true)}
              </p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
