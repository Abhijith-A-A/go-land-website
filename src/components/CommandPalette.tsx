import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  Globe,
  MessageCircle,
  Navigation,
  Pause,
  Phone,
  Play,
  Search,
  X,
} from 'lucide-react';
import { allNav, type PageId } from '../data/nav';
import { siteConfig } from '../data/siteConfig';
import { Brand } from './Brand';
import { useToast } from './ToastProvider';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: 'en' | 'he';
  onNavigate: (page: PageId) => void;
  onToggleLang: () => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
}

interface ActionRow {
  id: string;
  label: string;
  hint: string;
  group: 'pages' | 'actions';
  icon: typeof Search;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  lang,
  onNavigate,
  onToggleLang,
  motionPaused,
  onToggleMotion,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const { showToast } = useToast();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setQuery('');
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const actions = useMemo<ActionRow[]>(() => {
    const pageRows: ActionRow[] = allNav.map((item) => ({
      id: `page-${item.id}`,
      label: item.label[lang],
      hint: lang === 'en' ? 'Page' : 'עמוד',
      group: 'pages',
      icon: ArrowRight,
      run: () => {
        onNavigate(item.id);
        onClose();
      },
    }));

    const quickRows: ActionRow[] = [
      {
        id: 'act-call',
        label: lang === 'en' ? 'Call GO.Land' : 'חייגו אל GO.Land',
        hint: siteConfig.contact.phoneDisplay,
        group: 'actions',
        icon: Phone,
        run: () => {
          window.location.href = siteConfig.contact.phoneHref;
          onClose();
        },
      },
      {
        id: 'act-wa',
        label: 'WhatsApp',
        hint: lang === 'en' ? 'Chat now' : 'שלחו הודעה',
        group: 'actions',
        icon: MessageCircle,
        run: () => {
          window.open(siteConfig.contact.whatsappHref, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'act-waze',
        label: lang === 'en' ? 'Navigate with Waze' : 'ניווט ב-Waze',
        hint: lang === 'en' ? 'Delek Mall, Katzrin' : 'קניון דלק, קצרין',
        group: 'actions',
        icon: Navigation,
        run: () => {
          window.open(siteConfig.contact.wazeUrl, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'act-copy',
        label: lang === 'en' ? 'Copy address' : 'העתק כתובת',
        hint: siteConfig.contact.address[lang],
        group: 'actions',
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(siteConfig.contact.address[lang]).catch(() => {});
          showToast({
            message: lang === 'en' ? 'Address copied!' : 'הכתובת הועתקה!',
            tone: 'success',
          });
          onClose();
        },
      },
      {
        id: 'act-lang',
        label: lang === 'en' ? 'Switch to Hebrew (עברית)' : 'Switch to English (LTR)',
        hint: lang === 'en' ? 'RTL' : 'LTR',
        group: 'actions',
        icon: Globe,
        run: () => {
          onToggleLang();
          onClose();
        },
      },
      {
        id: 'act-motion',
        label: motionPaused
          ? lang === 'en'
            ? 'Resume motion'
            : 'הפעל תנועה'
          : lang === 'en'
            ? 'Pause motion'
            : 'השהה תנועה',
        hint: 'WCAG 2.2.2',
        group: 'actions',
        icon: motionPaused ? Play : Pause,
        run: () => {
          onToggleMotion();
          onClose();
        },
      },
    ];

    const all = [...pageRows, ...quickRows];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (r) => r.label.toLowerCase().includes(q) || r.hint.toLowerCase().includes(q)
    );
  }, [lang, motionPaused, onClose, onNavigate, onToggleLang, onToggleMotion, query, showToast]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={lang === 'en' ? 'Quick navigation palette' : 'חיפוש מהיר באתר'}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="gl-dialog fixed inset-0 w-full h-full m-0 p-4 pt-16 sm:pt-24"
    >
      {open && (
        <div className="mx-auto w-full max-w-xl rounded-2xl bg-elevated text-ink shadow-elev-2 overflow-hidden">
          <div className="flex items-center gap-3 border-b border-hairline px-4 py-3">
            <Search className="h-5 w-5 text-muted shrink-0" aria-hidden="true" />
            <label htmlFor="cmd-palette-input" className="visually-hidden">
              {lang === 'en' ? 'Search pages and actions' : 'חיפוש עמודים ופעולות'}
            </label>
            <input
              ref={inputRef}
              id="cmd-palette-input"
              type="search"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'Jump to a page or quick action...'
                  : 'חיפוש עמוד או פעולה מהירה...'
              }
              className="flex-1 min-w-0 min-h-11 bg-transparent text-ink focus-visible:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'en' ? 'Close search' : 'סגור חיפוש'}
              className="pressable inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-container text-ink hover:bg-container-high"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto p-2">
            {actions.length === 0 ? (
              <p className="p-6 text-center text-sm text-muted">
                {lang === 'en'
                  ? 'No matching pages or actions.'
                  : 'לא נמצאו עמודים או פעולות מתאימים.'}
              </p>
            ) : (
              <ul className="space-y-1">
                {actions.map((row) => {
                  const Icon = row.icon;
                  return (
                    <li key={row.id}>
                      <button
                        type="button"
                        onClick={row.run}
                        className="flex w-full min-h-12 items-center justify-between gap-3 rounded-xl px-4 py-2 text-start text-sm font-semibold text-ink hover:bg-container"
                      >
                        <span className="inline-flex items-center gap-3 min-w-0">
                          <Icon
                            className={`h-4 w-4 shrink-0 text-ember-text ${
                              row.icon === ArrowRight ? 'rtl:-scale-x-100' : ''
                            }`}
                            aria-hidden="true"
                          />
                          <span className="truncate">{row.label}</span>
                        </span>
                        <span dir="ltr" className="text-xs font-medium text-muted shrink-0">
                          {row.hint}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-hairline bg-container px-4 py-3 text-xs text-muted">
            <Brand />
            <span>{lang === 'en' ? 'Esc to close' : 'Esc לסגירה'}</span>
          </div>
        </div>
      )}
    </dialog>
  );
}
