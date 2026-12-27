import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import {
  CalendarCheck,
  Copy,
  Globe,
  Menu,
  MessageCircle,
  MoreVertical,
  Pause,
  Phone,
  Play,
  Search,
  X,
} from 'lucide-react';
import { mainNav, secondaryNav, type PageId } from '../data/nav';
import { siteConfig } from '../data/siteConfig';
import { BrandOnDark, Logo } from './Brand';
import { CountdownBanner } from './CountdownBanner';
import { CommandPalette } from './CommandPalette';
import { EASE_OUT, SPRING_UI, Tooltip } from './MotionPrimitives';
import { useToast } from './ToastProvider';

interface LayoutProps {
  page: PageId;
  lang: 'en' | 'he';
  motionPaused: boolean;
  onToggleMotion: () => void;
  onNavigate: (page: PageId) => void;
  onToggleLang: () => void;
  children: ReactNode;
}

export function Layout({
  page,
  lang,
  motionPaused,
  onToggleMotion,
  onNavigate,
  onToggleLang,
  children,
}: LayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [kebabOpen, setKebabOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const kebabRef = useRef<HTMLDivElement | null>(null);
  const drawerDialogRef = useRef<HTMLDialogElement | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? Math.min(1, Math.max(0, y / h)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [page]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const dialog = drawerDialogRef.current;
    if (!dialog) return;
    if (drawerOpen && !dialog.open) dialog.showModal();
    else if (!drawerOpen && dialog.open) dialog.close();
  }, [drawerOpen]);

  useEffect(() => {
    if (!kebabOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (!kebabRef.current?.contains(e.target as Node)) setKebabOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setKebabOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onEsc);
    };
  }, [kebabOpen]);

  const go = (next: PageId) => {
    setDrawerOpen(false);
    setKebabOpen(false);
    onNavigate(next);
  };

  const handleToggleMotion = () => {
    onToggleMotion();
    showToast({
      message: !motionPaused
        ? lang === 'en'
          ? 'Motion paused'
          : 'התנועה הושהתה'
        : lang === 'en'
          ? 'Motion resumed'
          : 'התנועה הופעלה',
      tone: 'info',
    });
  };

  const copyAddress = () => {
    navigator.clipboard?.writeText(siteConfig.contact.address[lang]).catch(() => {});
    showToast({
      message: lang === 'en' ? 'Address copied!' : 'הכתובת הועתקה!',
      tone: 'success',
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={`min-h-[100svh] flex flex-col bg-canvas text-ink ${motionPaused ? 'motion-paused' : ''}`}>
        {/* Skip link (WCAG 2.4.1) */}
        <a href="#page-heading" className="skip-link visually-hidden">
          {lang === 'en' ? 'Skip to main content' : 'דלג לתוכן הראשי'}
        </a>

        {/* State-aware sticky floating detached pill header */}
        <header className="sticky top-0 z-(--z-header) px-3 sm:px-6 pt-3 pointer-events-none">
          <div
            className={`pointer-events-auto mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 rounded-full px-3 sm:px-4 transition-colors duration-200 ${
              scrolled
                ? 'bg-elevated/95 backdrop-blur-md shadow-elev-1'
                : 'bg-elevated/88 backdrop-blur-md shadow-elev-1'
            }`}
          >
            <button
              type="button"
              onClick={() => go('home')}
              className="pressable inline-flex min-h-11 items-center ps-1 shrink-0"
              aria-label={lang === 'en' ? 'GO.Land home' : 'GO.Land דף הבית'}
            >
              <Logo compact />
            </button>

            {/* Primary desktop navigation — single row, 9 brief-mandated pages */}
            <nav
              aria-label={lang === 'en' ? 'Primary' : 'תפריט ראשי'}
              className="hidden xl:flex items-center gap-0"
            >
              {mainNav.map((item) => {
                const active = page === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? 'page' : undefined}
                    onClick={() => go(item.id)}
                    className={`relative z-10 min-h-11 rounded-full px-3 text-sm font-bold whitespace-nowrap transition-colors ${
                      active ? 'text-ink-inverse' : 'text-ink hover:bg-container'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="headerActivePill"
                        transition={SPRING_UI}
                        className="absolute inset-0 -z-10 rounded-full bg-pine"
                      />
                    )}
                    {item.label[lang]}
                  </button>
                );
              })}
            </nav>

            {/* Right controls — all ≥44px touch targets */}
            <div className="flex items-center gap-1 shrink-0">
              <Tooltip label={lang === 'en' ? 'Quick search (⌘K)' : 'חיפוש מהיר (⌘K)'}>
                <button
                  type="button"
                  onClick={() => setPaletteOpen(true)}
                  aria-label={lang === 'en' ? 'Open quick search' : 'פתח חיפוש מהיר'}
                  className="pressable inline-flex h-11 w-11 items-center justify-center rounded-full bg-container text-ink hover:bg-container-high"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                </button>
              </Tooltip>

              {/* WCAG 2.2.2 Pause Motion toggle — visible on BOTH mobile & desktop */}
              <Tooltip
                label={
                  motionPaused
                    ? lang === 'en'
                      ? 'Play motion'
                      : 'הפעל תנועה'
                    : lang === 'en'
                      ? 'Pause motion'
                      : 'השהה תנועה'
                }
              >
                <button
                  type="button"
                  onClick={handleToggleMotion}
                  aria-label={
                    motionPaused
                      ? lang === 'en'
                        ? 'Resume animations'
                        : 'הפעל אנימציות'
                      : lang === 'en'
                        ? 'Pause animations'
                        : 'השהה אנימציות'
                  }
                  className={`pressable inline-flex h-11 w-11 items-center justify-center rounded-full ${
                    motionPaused
                      ? 'bg-ember text-white hover:bg-ember-hover'
                      : 'bg-container text-ink hover:bg-container-high'
                  }`}
                >
                  {motionPaused ? (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </Tooltip>

              {/* Language Switcher */}
              <button
                type="button"
                onClick={onToggleLang}
                aria-label={lang === 'he' ? 'Switch to English (LTR)' : 'החלף לעברית (RTL)'}
                className="pressable inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-full bg-container px-3 text-sm font-bold text-ink hover:bg-container-high"
              >
                <Globe className="h-4 w-4 text-pine" aria-hidden="true" />
                <span>{lang === 'he' ? 'EN' : 'עב'}</span>
              </button>

              {/* Desktop Kebab menu for secondary pages + copy address */}
              <div ref={kebabRef} className="relative hidden xl:block">
                <Tooltip align="end" label={lang === 'en' ? 'More pages' : 'עוד עמודים'}>
                  <button
                    type="button"
                    aria-expanded={kebabOpen}
                    aria-haspopup="menu"
                    aria-label={lang === 'en' ? 'More pages and actions' : 'עוד עמודים ופעולות'}
                    onClick={() => setKebabOpen((v) => !v)}
                    className="pressable inline-flex h-11 w-11 items-center justify-center rounded-full bg-container text-ink hover:bg-container-high"
                  >
                    <MoreVertical className="h-4 w-4" aria-hidden="true" />
                  </button>
                </Tooltip>
                <AnimatePresence>
                  {kebabOpen && (
                    <motion.div
                      role="menu"
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.96 }}
                      transition={{ duration: 0.16, ease: EASE_OUT }}
                      className="absolute end-0 top-full mt-2 z-(--z-overlay) w-56 rounded-xl bg-elevated border border-hairline p-2 shadow-elev-2"
                    >
                      {secondaryNav.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitem"
                          onClick={() => go(item.id)}
                          className={`flex w-full min-h-11 items-center rounded-lg px-3 text-start text-sm font-semibold ${
                            page === item.id
                              ? 'bg-pine text-ink-inverse'
                              : 'text-ink hover:bg-container'
                          }`}
                        >
                          {item.label[lang]}
                        </button>
                      ))}
                      <div className="my-1 border-t border-hairline" />
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setKebabOpen(false);
                          copyAddress();
                        }}
                        className="flex w-full min-h-11 items-center gap-2 rounded-lg px-3 text-start text-sm font-semibold text-ink hover:bg-container"
                      >
                        <Copy className="h-4 w-4 text-ember-text" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Copy address' : 'העתק כתובת'}</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile / Tablet menu button */}
              <button
                type="button"
                aria-expanded={drawerOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setDrawerOpen(true)}
                aria-label={lang === 'en' ? 'Open menu' : 'פתח תפריט'}
                className="pressable xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-inverse text-ink-inverse"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scroll Progress Rail (logical origin RTL/LTR) */}
          <div className="mx-auto mt-1 max-w-7xl h-1 overflow-hidden rounded-full bg-inverse/10">
            <div
              className="scroll-rail h-full w-full rounded-full bg-ember"
              style={{ transform: `scaleX(${scrollPct})` }}
            />
          </div>
        </header>

        {/* Full-bleed Main — zero card-inside-a-card chrome */}
        <main id="main-content" className="flex-1 w-full pb-24 xl:pb-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${page}-${lang}`}
              initial={{ opacity: 0, y: motionPaused ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Basalt Lodge Footer */}
        <footer className="surface-dark pt-12 pb-28 xl:pb-12 px-4 sm:px-8 border-t border-hairline-inverse">
          <div className="mx-auto max-w-7xl space-y-10">
            {page !== 'home' && <CountdownBanner lang={lang} compact />}

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-3">
                <Logo light />
                <p className="accent-script text-2xl text-gold">
                  {siteConfig.tagline[lang]}
                </p>
                <p className="text-sm text-ink-inverse-muted">
                  {lang === 'en' ? (
                    siteConfig.contact.address.en
                  ) : (
                    <>
                      <BrandOnDark />, קניון דלק, קצרין
                    </>
                  )}
                </p>
              </div>

              <nav aria-label={lang === 'en' ? 'Main pages' : 'עמודים ראשיים'}>
                <h3 className="font-display text-sm font-bold text-gold mb-3">
                  {lang === 'en' ? 'Explore' : 'גלו עוד'}
                </h3>
                <ul className="space-y-1 text-sm">
                  {mainNav.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => go(item.id)}
                        className="min-h-11 inline-flex items-center text-ink-inverse/90 hover:text-gold transition-colors"
                      >
                        {item.label[lang]}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label={lang === 'en' ? 'Community pages' : 'קהילה ומידע'}>
                <h3 className="font-display text-sm font-bold text-gold mb-3">
                  {lang === 'en' ? 'Community' : 'קהילה'}
                </h3>
                <ul className="space-y-1 text-sm">
                  {secondaryNav.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => go(item.id)}
                        className="min-h-11 inline-flex items-center text-ink-inverse/90 hover:text-gold transition-colors"
                      >
                        {item.label[lang]}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="space-y-3 text-sm">
                <h3 className="font-display text-sm font-bold text-gold">
                  {lang === 'en' ? 'Talk to us' : 'דברו איתנו'}
                </h3>
                <p>
                  <a
                    href={siteConfig.contact.phoneHref}
                    dir="ltr"
                    className="inline-flex min-h-11 items-center text-ink-inverse hover:text-gold tabular"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    dir="ltr"
                    className="inline-flex min-h-11 items-center text-ink-inverse hover:text-gold"
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p dir="ltr" className="text-ink-inverse-muted rtl:text-end">
                  Facebook · Instagram · TikTok: <BrandOnDark />
                </p>
              </div>
            </div>

            <div className="border-t border-hairline-inverse pt-6 text-sm text-ink-inverse-muted flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span>
                © 2026 <BrandOnDark /> —{' '}
                {lang === 'en' ? 'Katzrin, Golan Heights.' : 'קצרין, רמת הגולן.'}
              </span>
              <span>
                {lang === 'en'
                  ? 'Glatt kosher meat kitchen · Closed Shabbat & chagim'
                  : 'מטבח בשרי גלאט כשר · סגור בשבתות ובחגים'}
              </span>
            </div>
          </div>
        </footer>

        {/* Persistent floating WhatsApp button (desktop) */}
        <Tooltip align="end" label="WhatsApp">
          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noreferrer"
            aria-label={lang === 'en' ? 'Message GO.Land on WhatsApp' : 'שלחו הודעת WhatsApp אל GO.Land'}
            className="pressable hidden xl:inline-flex fixed bottom-6 end-6 z-(--z-header) h-14 w-14 items-center justify-center rounded-full bg-pine text-ink-inverse shadow-elev-2 ring-2 ring-gold hover:bg-pine-deep"
          >
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </a>
        </Tooltip>

        {/* Sticky Mobile Bottom Thumb-Zone Bar (≥48px targets, safe-area padded) */}
        <nav
          aria-label={lang === 'en' ? 'Quick actions' : 'פעולות מהירות'}
          className="xl:hidden surface-dark fixed bottom-0 inset-x-0 z-(--z-header) border-t border-hairline-inverse px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]"
        >
          <div className="grid grid-cols-4 gap-1">
            <a
              href={siteConfig.contact.phoneHref}
              className="pressable flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold text-ink-inverse"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>{lang === 'en' ? 'Call' : 'חייגו'}</span>
            </a>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="pressable flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold text-ink-inverse"
            >
              <MessageCircle className="h-4 w-4 text-vr-light" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => go('parties')}
              className="pressable flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl bg-ember text-xs font-bold text-white"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'en' ? 'Book' : 'הזמנה'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="pressable flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold text-ink-inverse"
            >
              <Menu className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>{lang === 'en' ? 'Menu' : 'תפריט'}</span>
            </button>
          </div>
        </nav>

        {/* Native <dialog> Mobile Bottom Sheet Drawer */}
        <dialog
          id="mobile-nav-drawer"
          ref={drawerDialogRef}
          aria-label={lang === 'en' ? 'Site navigation' : 'ניווט באתר'}
          onCancel={(e) => {
            e.preventDefault();
            setDrawerOpen(false);
          }}
          onClick={(e) => {
            if (e.target === drawerDialogRef.current) setDrawerOpen(false);
          }}
          className="gl-dialog fixed inset-0 w-full h-full m-0 xl:hidden"
        >
          {drawerOpen && (
            <div className="flex h-full w-full flex-col justify-end">
              <div className="max-h-[85svh] w-full overflow-y-auto rounded-t-2xl bg-elevated p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] shadow-elev-2">
                <div className="flex items-center justify-between mb-5">
                  <Logo compact />
                  <button
                    type="button"
                    autoFocus
                    onClick={() => setDrawerOpen(false)}
                    aria-label={lang === 'en' ? 'Close menu' : 'סגור תפריט'}
                    className="pressable inline-flex h-11 w-11 items-center justify-center rounded-full bg-container text-ink hover:bg-container-high"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {mainNav.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-current={page === item.id ? 'page' : undefined}
                      onClick={() => go(item.id)}
                      className={`pressable min-h-12 rounded-xl px-4 text-start text-sm font-bold last:odd:col-span-2 ${
                        page === item.id
                          ? 'bg-pine text-ink-inverse'
                          : 'bg-container text-ink hover:bg-container-high'
                      }`}
                    >
                      {item.label[lang]}
                    </button>
                  ))}
                </div>

                <p className="mt-6 mb-2 text-xs font-bold text-muted">
                  {lang === 'en' ? 'Community & info' : 'קהילה ומידע'}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {secondaryNav.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-current={page === item.id ? 'page' : undefined}
                      onClick={() => go(item.id)}
                      className={`pressable min-h-11 rounded-xl px-4 text-start text-sm font-semibold border ${
                        page === item.id
                          ? 'bg-ember text-white border-ember'
                          : 'bg-elevated text-ink border-hairline hover:bg-container'
                      }`}
                    >
                      {item.label[lang]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </dialog>

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          lang={lang}
          onNavigate={go}
          onToggleLang={onToggleLang}
          motionPaused={motionPaused}
          onToggleMotion={handleToggleMotion}
        />
      </div>
    </MotionConfig>
  );
}
