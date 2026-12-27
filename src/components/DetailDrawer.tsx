import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { PageId } from '../data/nav';
import { renderWithBrand } from './Brand';

export interface DrawerPayload {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  ctaLabel: string;
  ctaPage: PageId;
  tone: 'ember' | 'pine' | 'clay' | 'gold';
}

interface DetailDrawerProps {
  item: DrawerPayload | null;
  lang: 'en' | 'he';
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export function DetailDrawer({ item, lang, onClose, onNavigate }: DetailDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (item && !dialog.open) {
      dialog.showModal();
    } else if (!item && dialog.open) {
      dialog.close();
    }
  }, [item]);

  const toneBadge = {
    ember: 'bg-ember text-white',
    pine: 'bg-pine text-ink-inverse',
    clay: 'bg-laser text-ink-inverse',
    gold: 'bg-gold text-inverse',
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="detail-drawer-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="gl-dialog fixed inset-0 w-full h-full m-0"
    >
      {item && (
        <div className="pointer-events-none flex h-full w-full items-end sm:items-stretch sm:justify-end">
          <div className="pointer-events-auto flex max-h-[90svh] sm:max-h-none w-full sm:w-full sm:max-w-lg flex-col overflow-y-auto rounded-t-2xl sm:rounded-none sm:rounded-s-2xl bg-elevated text-ink shadow-elev-2">
            <div className="relative aspect-[2000/1116] w-full shrink-0 overflow-hidden bg-inverse">
              <img
                src={item.image}
                alt={item.imageAlt}
                width={2000}
                height={1116}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label={lang === 'en' ? 'Close details' : 'סגור פרטים'}
                className="pressable absolute top-4 end-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-inverse/85 text-ink-inverse shadow-elev-1 hover:bg-inverse"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-5 p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]">
              <div className="space-y-2">
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${toneBadge[item.tone]}`}>
                  {renderWithBrand(item.subtitle, item.tone !== 'gold')}
                </span>
                <h2 id="detail-drawer-title" className="font-display text-2xl font-extrabold text-ink">
                  {renderWithBrand(item.title)}
                </h2>
                <p className="text-base text-muted leading-relaxed">
                  {renderWithBrand(item.description)}
                </p>
              </div>

              <ul className="space-y-2 border-t border-hairline pt-4">
                {item.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-3 text-sm font-medium text-ink"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-ember" aria-hidden="true" />
                    <span>{renderWithBrand(h)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    const dest = item.ctaPage;
                    onClose();
                    onNavigate(dest);
                  }}
                  className="pressable inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ember px-6 text-sm font-bold text-white hover:bg-ember-hover"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="pressable min-h-12 rounded-full bg-container px-5 text-sm font-bold text-ink hover:bg-container-high"
                >
                  {lang === 'en' ? 'Close' : 'סגור'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
