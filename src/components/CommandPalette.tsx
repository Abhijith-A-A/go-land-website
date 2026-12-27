import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Globe,
  MapPin,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Search,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { mainNav, secondaryNav, type PageId } from '../data/nav';
import { mainItems, sidesAndDrinks } from '../data/menu';
import { siteConfig } from '../data/siteConfig';
import { EASE_OUT } from './MotionPrimitives';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: 'en' | 'he';
  onNavigate: (page: PageId) => void;
  onToggleLang: () => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
}

interface CommandItem {
  id: string;
  group: 'page' | 'menu' | 'action';
  label: string;
  sublabel?: string;
  keywords: string;
  onSelect: () => void;
  icon: 'page' | 'menu' | 'phone' | 'whatsapp' | 'map' | 'lang' | 'motion';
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
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo<CommandItem[]>(() => {
    const pages: CommandItem[] = [...mainNav, ...secondaryNav].map((item) => ({
      id: `page-${item.id}`,
      group: 'page',
      label: item.label[lang],
      sublabel: lang === 'en' ? 'Go to page' : 'מעבר לעמוד',
      keywords: `${item.label.en} ${item.label.he} ${item.id}`,
      icon: 'page',
      onSelect: () => {
        onNavigate(item.id);
        onClose();
      },
    }));

    const food: CommandItem[] = [...mainItems, ...sidesAndDrinks].map((m, i) => ({
      id: `menu-${i}`,
      group: 'menu',
      label: m.name[lang],
      sublabel: `${m.price} • ${lang === 'en' ? 'Glatt Kosher' : 'גלאט כשר'}`,
      keywords: `${m.name.en} ${m.name.he} food menu kosher ${m.price}`,
      icon: 'menu',
      onSelect: () => {
        onNavigate('food-bar');
        onClose();
      },
    }));

    const actions: CommandItem[] = [
      {
        id: 'act-wa',
        group: 'action',
        label: lang === 'en' ? 'Message on WhatsApp' : 'הודעה בוואטסאפ',
        sublabel: siteConfig.contact.phoneDisplay,
        keywords: 'whatsapp chat message book',
        icon: 'whatsapp',
        onSelect: () => {
          window.open(siteConfig.contact.whatsappHref, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'act-call',
        group: 'action',
        label: lang === 'en' ? 'Call GO.Land' : 'חייגו אל GO.Land',
        sublabel: siteConfig.contact.phoneDisplay,
        keywords: 'phone call tel number',
        icon: 'phone',
        onSelect: () => {
          window.location.href = siteConfig.contact.phoneHref;
          onClose();
        },
      },
      {
        id: 'act-waze',
        group: 'action',
        label: lang === 'en' ? 'Open in Waze' : 'ניווט ב-Waze',
        sublabel: siteConfig.contact.address[lang],
        keywords: 'waze directions map katzrin delek mall',
        icon: 'map',
        onSelect: () => {
          window.open(siteConfig.contact.wazeUrl, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'act-lang',
        group: 'action',
        label: lang === 'en' ? 'Switch to Hebrew (עברית RTL)' : 'Switch to English (LTR)',
        keywords: 'language hebrew english rtl ltr',
        icon: 'lang',
        onSelect: () => {
          onToggleLang();
          onClose();
        },
      },
      {
        id: 'act-motion',
        group: 'action',
        label: motionPaused
          ? lang === 'en'
            ? 'Resume ambient motion'
            : 'הפעל אנימציות רקע'
          : lang === 'en'
            ? 'Pause ambient motion'
            : 'השהה אנימציות רקע',
        keywords: 'motion animation pause play reduce',
        icon: 'motion',
        onSelect: () => {
          onToggleMotion();
          onClose();
        },
      },
    ];

    return [...pages, ...actions, ...food];
  }, [lang, motionPaused, onClose, onNavigate, onToggleLang, onToggleMotion]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 11);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.sublabel?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, filtered, onClose, open]);

  const renderIcon = (icon: CommandItem['icon']) => {
    switch (icon) {
      case 'menu':
        return <UtensilsCrossed className="h-4 w-4 text-[#C86D2D]" />;
      case 'phone':
        return <Phone className="h-4 w-4 text-[#C86D2D]" />;
      case 'whatsapp':
        return <MessageCircle className="h-4 w-4 text-[#2E4D36]" />;
      case 'map':
        return <MapPin className="h-4 w-4 text-[#0284C7]" />;
      case 'lang':
        return <Globe className="h-4 w-4 text-[#2E4D36]" />;
      case 'motion':
        return motionPaused ? (
          <Play className="h-4 w-4 text-[#C86D2D]" />
        ) : (
          <Pause className="h-4 w-4 text-[#655548]" />
        );
      default:
        return <Sparkles className="h-4 w-4 text-[#D9A441]" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'en' ? 'Quick jump search' : 'חיפוש מהיר'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#140F0B]/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-[24px] bg-[#F7F1E5] border border-[#5A3D28]/20 elev-3"
          >
            <div className="flex items-center gap-3 border-b border-[#5A3D28]/12 px-4 py-3.5">
              <Search className="h-5 w-5 text-[#655548] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Jump to a page, menu item, or action...'
                    : 'חפשו עמוד, מנה בתפריט או פעולה...'
                }
                className="w-full bg-transparent text-base text-[#1F1B17] placeholder:text-[#655548]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={lang === 'en' ? 'Close search' : 'סגור חיפוש'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EDE2CE] text-[#2B231D] hover:bg-[#E2D2B5] shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[56vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 px-4 text-center space-y-3">
                  <p className="font-display font-bold text-[#1F1B17]">
                    {lang === 'en' ? 'No matches found' : 'לא נמצאו תוצאות'}
                  </p>
                  <p className="text-sm text-[#655548]">
                    {lang === 'en'
                      ? 'Try searching for Bowling, Laser Tag, Burger, or WhatsApp.'
                      : 'נסו לחפש באולינג, לייזר טאג, המבורגר או וואטסאפ.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="pressable inline-flex min-h-[38px] items-center rounded-full bg-[#2E4D36] px-4 text-xs font-bold text-[#F7F1E5]"
                  >
                    {lang === 'en' ? 'Clear search' : 'נקה חיפוש'}
                  </button>
                </div>
              ) : (
                <ul role="listbox" className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={active}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.onSelect}
                          className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-start transition-colors ${
                            active ? 'bg-[#EDE2CE] text-[#1F1B17]' : 'text-[#2B231D]'
                          }`}
                        >
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F7F1E5] border border-[#5A3D28]/12 shrink-0">
                            {renderIcon(item.icon)}
                          </span>
                          <span className="flex-1 min-w-0">
                            <span className="block truncate text-sm font-bold">{item.label}</span>
                            {item.sublabel && (
                              <span className="block truncate text-xs text-[#655548]">
                                {item.sublabel}
                              </span>
                            )}
                          </span>
                          <ArrowRight className="h-4 w-4 text-[#655548]/60 rtl:rotate-180 shrink-0" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#5A3D28]/12 bg-[#EDE2CE]/60 px-4 py-2 text-[11px] font-semibold text-[#655548]">
              <span>
                {lang === 'en' ? '↑↓ navigate • Enter select • Esc close' : '↑↓ ניווט • Enter בחירה • Esc סגירה'}
              </span>
              <span className="brand-lock text-[11px] text-[#2B231D]">GO.Land</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
