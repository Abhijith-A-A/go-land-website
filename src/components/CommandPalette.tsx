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
import { DialogShell } from './ui/Dialog';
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
  icon: typeof Search;
  run: () => void;
}

/**
 * Keyboard-initiated Command Palette (⌘K).
 * Opens and closes INSTANTLY (no entrance/exit animation per Emil Kowalski's frequency gate).
 * Supports ArrowUp, ArrowDown, Enter, and Escape.
 */
export function CommandPalette({
  open,
  onClose,
  lang,
  onNavigate,
  onToggleLang,
  motionPaused,
  onToggleMotion,
}: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const { showToast } = useToast();

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const actions = useMemo<ActionRow[]>(() => {
    const pageRows: ActionRow[] = allNav.map((item) => ({
      id: `page-${item.id}`,
      label: item.label[lang],
      hint: lang === 'en' ? 'Page' : 'עמוד',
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

  const safeIdx = actions.length > 0 ? Math.min(activeIdx, actions.length - 1) : -1;

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (actions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % actions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + actions.length) % actions.length);
    } else if (e.key === 'Enter' && safeIdx >= 0) {
      e.preventDefault();
      actions[safeIdx].run();
    }
  };

  return (
    <DialogShell
      open={open}
      onClose={onClose}
      ariaLabel={lang === 'en' ? 'Quick navigation palette' : 'חיפוש מהיר באתר'}
      layoutClassName="flex justify-center items-start p-4 pt-16 sm:pt-24"
      panelClassName="w-full max-w-xl"
    >
      <div className="w-full rounded-2xl bg-elevated text-ink shadow-elev-2 overflow-hidden">
        <div className="compound-focus flex items-center gap-3 border-b border-hairline px-4 py-3">
          <Search className="h-5 w-5 text-muted shrink-0" aria-hidden="true" />
          <label htmlFor="cmd-palette-input" className="visually-hidden">
            {lang === 'en' ? 'Search pages and actions' : 'חיפוש עמודים ופעולות'}
          </label>
          <input
            ref={inputRef}
            id="cmd-palette-input"
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-palette-list"
            aria-activedescendant={safeIdx >= 0 ? `cmd-opt-${actions[safeIdx].id}` : undefined}
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={query}
            onKeyDown={onInputKeyDown}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder={
              lang === 'en'
                ? 'Jump to a page or quick action…'
                : 'חיפוש עמוד או פעולה מהירה…'
            }
            className="flex-1 min-w-0 min-h-11 bg-transparent text-ink outline-none"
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
            <ul id="cmd-palette-list" role="listbox" className="space-y-1">
              {actions.map((row, idx) => {
                const Icon = row.icon;
                const isActive = idx === safeIdx;
                return (
                  <li
                    key={row.id}
                    id={`cmd-opt-${row.id}`}
                    role="option"
                    aria-selected={isActive}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={row.run}
                      className={`flex w-full min-h-12 items-center justify-between gap-3 rounded-xl px-4 py-2 text-start text-sm font-semibold ${
                        isActive ? 'bg-pine text-ink-inverse' : 'text-ink hover:bg-container'
                      }`}
                    >
                      <span className="inline-flex items-center gap-3 min-w-0">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? 'text-gold' : 'text-ember-text'
                          } ${row.icon === ArrowRight ? 'rtl:-scale-x-100' : ''}`}
                          aria-hidden="true"
                        />
                        <span className="truncate">{row.label}</span>
                      </span>
                      <span
                        dir="ltr"
                        className={`text-xs font-medium shrink-0 tabular ${
                          isActive ? 'text-ink-inverse/85' : 'text-muted'
                        }`}
                      >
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
          <span className="tabular">
            {lang === 'en' ? '↑↓ navigate · Enter open · Esc close' : '↑↓ ניווט · Enter פתיחה · Esc סגירה'}
          </span>
        </div>
      </div>
    </DialogShell>
  );
}
