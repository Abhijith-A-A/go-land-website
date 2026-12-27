import { ArrowRight, X } from 'lucide-react';
import type { PageId } from '../data/nav';
import { renderWithBrand } from './Brand';
import { DialogShell } from './ui/Dialog';
import { Button } from './ui/Button';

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
  const toneBadge = {
    ember: 'bg-ember text-white',
    pine: 'bg-pine text-ink-inverse',
    clay: 'bg-laser text-ink-inverse',
    gold: 'bg-gold text-inverse',
  };

  return (
    <DialogShell
      open={Boolean(item)}
      onClose={onClose}
      ariaLabelledBy="detail-drawer-title"
      layoutClassName="flex items-end sm:items-stretch sm:justify-end"
      panelClassName="flex max-h-[90svh] sm:max-h-none w-full sm:max-w-lg flex-col"
    >
      {item && (
        <div className="flex max-h-[90svh] sm:max-h-full w-full flex-col overflow-y-auto rounded-t-2xl sm:rounded-none sm:rounded-s-2xl bg-elevated text-ink shadow-elev-2">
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

            <ul className="space-y-3 border-t border-hairline pt-4">
              {item.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm font-medium text-ink">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-ember" aria-hidden="true" />
                  <span className="tabular">{renderWithBrand(h)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-3 pt-4">
              <Button
                variant="ember"
                className="flex-1"
                onClick={() => {
                  const dest = item.ctaPage;
                  onClose();
                  onNavigate(dest);
                }}
              >
                <span>{item.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </Button>
              <Button variant="secondary" onClick={onClose}>
                {lang === 'en' ? 'Close' : 'סגור'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </DialogShell>
  );
}
