import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, MotionConfig, useDragControls } from 'framer-motion';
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
import { Logo } from './Logo';
import { CountdownBanner } from './CountdownBanner';
import { ScrollScene3D } from './ScrollScene3D';
import { CommandPalette } from './CommandPalette';
import { EASE_OUT, SPRING_UI, Tooltip } from './MotionPrimitives';
import { useToast } from './ToastProvider';

interface LayoutProps {
  page: PageId;
  lang: 'en' | 'he';
  onNavigate: (page: PageId) => void;
  onToggleLang: () => void;
  children: ReactNode;
}

export function Layout({ page, lang, onNavigate, onToggleLang, children }: LayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [kebabOpen, setKebabOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const kebabRef = useRef<HTMLDivElement | null>(null);
  const sheetDragControls = useDragControls();
  const { showToast } = useToast();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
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

  const copyAddress = () => {
    navigator.clipboard?.writeText(siteConfig.contact.address[lang]).catch(() => {});
    showToast({
      message: lang === 'en' ? 'Address copied to clipboard!' : 'הכתובת הועתקה!',
      tone: 'success',
    });
  };

  // Keep desktop pill compact and uncluttered
  const desktopNavIds: PageId[] = [
    'home',
    'bowling',
    'vr-arena',
    'laser-tag',
    'parties',
    'groups-events',
    'food-bar',
    'prices-hours',
    'contact',
  ];
  const desktopNav = mainNav.filter((item) => desktopNavIds.includes(item.id));

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-[100svh] flex flex-col lodge-mesh ${
          motionPaused ? 'motion-paused' : ''
        }`}
      >
        {/* Warm atmospheric mesh orbs */}
        <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
          <div className="live-orb-a absolute -top-24 -start-24 h-[420px] w-[420px] rounded-full bg-[#C86D2D]/20 blur-[90px]" />
          <div className="live-orb-b absolute top-[38%] -end-28 h-[460px] w-[460px] rounded-full bg-[#2E4D36]/26 blur-[100px]" />
          <div className="live-orb-c absolute -bottom-24 start-[25%] h-[380px] w-[380px] rounded-full bg-[#D9A441]/18 blur-[95px]" />
        </div>

        {/* Subtle tactile grain */}
        <div className="pointer-events-none fixed inset-0 -z-10 lodge-grain" aria-hidden="true" />

        {/* Live 3D WebGL bowling flythrough behind content (hidden/static when paused) */}
        {!motionPaused && <ScrollScene3D />}

        {/* Floating Detached Pill Header */}
        <header className="sticky top-2.5 sm:top-3.5 z-40 px-3 sm:px-4 pointer-events-none">
          <div
            className={`pointer-events-auto mx-auto flex h-14 sm:h-[60px] max-w-[1220px] items-center justify-between gap-2 rounded-full border px-2.5 sm:px-4 transition-all duration-300 ${
              scrolled
                ? 'bg-[#F7F1E5]/94 backdrop-blur-lg border-[#5A3D28]/20 elev-2'
                : 'bg-[#F7F1E5]/86 backdrop-blur-md border-[#5A3D28]/14 elev-2'
            }`}
          >
            <button
              type="button"
              onClick={() => go('home')}
              className="pressable inline-flex items-center min-h-[44px] ps-1.5 shrink-0"
              aria-label="GO.Land Home"
            >
              <Logo compact />
            </button>

            {/* Desktop Nav with spring shared-element active pill */}
            <nav className="hidden xl:flex items-center gap-0.5" aria-label="Main navigation">
              {desktopNav.map((item) => {
                const active = page === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id)}
                    className={`relative z-10 rounded-full px-3 py-2 text-[13px] font-bold transition-colors whitespace-nowrap ${
                      active ? 'text-[#F7F1E5]' : 'text-[#2B231D] hover:text-[#1F1B17]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeFloatingNav"
                        transition={SPRING_UI}
                        className="absolute inset-0 -z-10 rounded-full bg-[#2E4D36]"
                      />
                    )}
                    {item.label[lang]}
                  </button>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-1.5 shrink-0">
              {/* Command Palette trigger */}
              <Tooltip label={lang === 'en' ? 'Quick search (⌘K)' : 'חיפוש מהיר (⌘K)'}>
                <button
                  type="button"
                  onClick={() => setPaletteOpen(true)}
                  aria-label={lang === 'en' ? 'Open quick search' : 'פתח חיפוש מהיר'}
                  className="pressable inline-flex h-[40px] items-center gap-1.5 rounded-full border border-[#5A3D28]/15 bg-[#EDE2CE]/90 px-3 text-xs font-bold text-[#2B231D] hover:bg-[#E2D2B5]"
                >
                  <Search className="h-3.5 w-3.5 text-[#5A3D28]" />
                  <span className="hidden sm:inline text-[#655548]">⌘K</span>
                </button>
              </Tooltip>

              {/* Ambient motion pause/play toggle (WCAG 2.2.2) */}
              <Tooltip
                label={
                  motionPaused
                    ? lang === 'en'
                      ? 'Resume motion'
                      : 'הפעל תנועה'
                    : lang === 'en'
                      ? 'Pause motion'
                      : 'השהה תנועה'
                }
              >
                <button
                  type="button"
                  onClick={() => {
                    setMotionPaused((p) => !p);
                    showToast({
                      message: !motionPaused
                        ? lang === 'en'
                          ? 'Background motion paused'
                          : 'אנימציות רקע הושהו'
                        : lang === 'en'
                          ? 'Background motion resumed'
                          : 'אנימציות רקע הופעלו',
                      tone: 'info',
                    });
                  }}
                  aria-label={motionPaused ? 'Resume background motion' : 'Pause background motion'}
                  className="pressable hidden sm:inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#5A3D28]/15 bg-[#EDE2CE]/90 text-[#2B231D] hover:bg-[#E2D2B5]"
                >
                  {motionPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                </button>
              </Tooltip>

              {/* Language switcher */}
              <button
                type="button"
                onClick={onToggleLang}
                className="pressable inline-flex h-[40px] min-w-[44px] items-center justify-center gap-1 rounded-full border border-[#5A3D28]/20 bg-[#EDE2CE] px-3 text-xs font-bold text-[#1F1B17] hover:bg-[#E2D2B5]"
                aria-label={lang === 'en' ? 'Switch to Hebrew (RTL)' : 'החלף לאנגלית (LTR)'}
              >
                <Globe className="h-3.5 w-3.5 text-[#2E4D36]" />
                <span>{lang === 'en' ? 'עב' : 'EN'}</span>
              </button>

              {/* Desktop Kebab menu for secondary pages & quick actions */}
              <div ref={kebabRef} className="relative hidden xl:block">
                <Tooltip label={lang === 'en' ? 'More pages' : 'עוד עמודים'}>
                  <button
                    type="button"
                    aria-expanded={kebabOpen}
                    aria-haspopup="menu"
                    aria-label={lang === 'en' ? 'More pages and actions' : 'עוד עמודים ופעולות'}
                    onClick={() => setKebabOpen((v) => !v)}
                    className="pressable inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#5A3D28]/15 bg-[#EDE2CE] text-[#1F1B17] hover:bg-[#E2D2B5]"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </Tooltip>
                <AnimatePresence>
                  {kebabOpen && (
                    <motion.div
                      role="menu"
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 5, scale: 0.97 }}
                      transition={{ duration: 0.16, ease: EASE_OUT }}
                      className="absolute end-0 top-full mt-2 z-50 w-56 rounded-2xl bg-[#F7F1E5] border border-[#5A3D28]/16 p-1.5 elev-2"
                    >
                      {secondaryNav.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitem"
                          onClick={() => go(item.id)}
                          className={`flex w-full min-h-[40px] items-center rounded-xl px-3.5 text-start text-sm font-semibold transition-colors ${
                            page === item.id
                              ? 'bg-[#2E4D36] text-[#F7F1E5]'
                              : 'text-[#1F1B17] hover:bg-[#EDE2CE]'
                          }`}
                        >
                          {item.label[lang]}
                        </button>
                      ))}
                      <div className="my-1 border-t border-[#5A3D28]/12" />
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setKebabOpen(false);
                          copyAddress();
                        }}
                        className="flex w-full min-h-[40px] items-center gap-2 rounded-xl px-3.5 text-start text-sm font-semibold text-[#1F1B17] hover:bg-[#EDE2CE]"
                      >
                        <Copy className="h-3.5 w-3.5 text-[#C86D2D]" />
                        <span>{lang === 'en' ? 'Copy address' : 'העתק כתובת'}</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile/Tablet Menu Trigger */}
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="pressable xl:hidden inline-flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#1F1B17] text-[#F7F1E5]"
                aria-label={lang === 'en' ? 'Open menu' : 'פתח תפריט'}
              >
                <Menu className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Scroll Progress Rail tucked cleanly beneath floating pill */}
          <div className="mx-auto mt-1.5 max-w-[1160px] h-[3px] overflow-hidden rounded-full bg-[#F7F1E5]/12">
            <div
              className="scroll-rail h-full rounded-full bg-gradient-to-r from-[#C86D2D] via-[#D9A441] to-[#6EE7B7]"
              style={{ transform: `scaleX(${scrollPct})` }}
            />
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full max-w-[1220px] mx-auto px-3 sm:px-5 pt-4 sm:pt-6 pb-28 xl:pb-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${page}-${lang}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="rounded-[28px] sm:rounded-[34px] bg-[#F7F1E5]/94 backdrop-blur-md border border-[#D9A441]/25 p-4 sm:p-8 lg:p-10 elev-3"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="wood-surface text-[#F7F1E5] pt-10 pb-28 xl:pb-12 px-4 border-t border-[#D9A441]/20">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <CountdownBanner lang={lang} compact />

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-3">
                <Logo light />
                <p className="font-script text-2xl text-[#D9A441]">
                  {siteConfig.tagline[lang]}
                </p>
                <p className="text-sm text-[#F7F1E5]/75">{siteConfig.contact.address[lang]}</p>
              </div>

              <div>
                <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#D9A441] mb-3">
                  {lang === 'en' ? 'Explore' : 'גלו עוד'}
                </h3>
                <ul className="space-y-1.5 text-sm">
                  {mainNav.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => go(item.id)}
                        className="text-[#F7F1E5]/85 hover:text-[#D9A441] py-0.5 transition-colors"
                      >
                        {item.label[lang]}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#D9A441] mb-3">
                  {lang === 'en' ? 'Community' : 'קהילה'}
                </h3>
                <ul className="space-y-1.5 text-sm">
                  {secondaryNav.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => go(item.id)}
                        className="text-[#F7F1E5]/85 hover:text-[#D9A441] py-0.5 transition-colors"
                      >
                        {item.label[lang]}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 text-sm">
                <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#D9A441] mb-3">
                  {lang === 'en' ? 'Talk to us' : 'דברו איתנו'}
                </h3>
                <p>
                  <a href={siteConfig.contact.phoneHref} className="hover:text-[#D9A441]" dir="ltr">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#D9A441]">
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p className="text-[#F7F1E5]/70 pt-2">
                  Facebook · Instagram · TikTok:{' '}
                  <span className="brand-lock text-xs text-[#F7F1E5]">GO.Land</span>
                </p>
              </div>
            </div>

            <div className="border-t border-[#F7F1E5]/12 pt-4 text-xs text-[#F7F1E5]/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span>
                © 2026 <span className="brand-lock text-[#F7F1E5]/85">GO.Land</span> — Katzrin, Golan Heights.
              </span>
              <span>
                {lang === 'en'
                  ? 'Glatt kosher meat kitchen • Closed Shabbat & chagim'
                  : 'מטבח בשרי גלאט כשר • סגור בשבתות ובחגים'}
              </span>
            </div>
          </div>
        </footer>

        {/* Persistent Floating WhatsApp Button (desktop) */}
        <Tooltip label="WhatsApp">
          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp GO.Land"
            className="pressable hidden xl:inline-flex fixed bottom-6 end-6 z-40 h-14 w-14 items-center justify-center rounded-full bg-[#2E4D36] text-[#F7F1E5] elev-3 ring-2 ring-[#D9A441]/60 hover:bg-[#233c2a]"
          >
            <MessageCircle className="h-6 w-6" />
          </a>
        </Tooltip>

        {/* Mobile Sticky Bottom Thumb-Zone Bar */}
        <nav
          aria-label={lang === 'en' ? 'Quick mobile actions' : 'פעולות מהירות'}
          className="xl:hidden fixed bottom-0 inset-x-0 z-40 bg-[#1F1B17]/95 backdrop-blur-md border-t border-[#D9A441]/25 px-2 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
        >
          <div className="grid grid-cols-4 gap-1">
            <a
              href={siteConfig.contact.phoneHref}
              className="pressable flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-[#F7F1E5]"
            >
              <Phone className="h-4 w-4 text-[#D9A441]" />
              <span>{lang === 'en' ? 'Call' : 'חייגו'}</span>
            </a>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="pressable flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-[#F7F1E5]"
            >
              <MessageCircle className="h-4 w-4 text-[#6EE7B7]" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => go('parties')}
              className="pressable flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#C86D2D] text-[11px] font-bold text-[#F7F1E5]"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>{lang === 'en' ? 'Book' : 'הזמנה'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="pressable flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold text-[#F7F1E5]"
            >
              <Menu className="h-4 w-4 text-[#D9A441]" />
              <span>{lang === 'en' ? 'Pages' : 'תפריט'}</span>
            </button>
          </div>
        </nav>

        {/* Drag-to-dismiss Mobile Bottom Sheet Drawer */}
        <AnimatePresence>
          {drawerOpen && (
            <div className="fixed inset-0 z-50 xl:hidden flex flex-col justify-end">
              <motion.button
                type="button"
                aria-label="Close menu backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setDrawerOpen(false)}
                className="absolute inset-0 bg-[#140F0B]/68 backdrop-blur-xs"
              />
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                drag="y"
                dragControls={sheetDragControls}
                dragListener={false}
                dragConstraints={{ top: 0, bottom: 320 }}
                dragElastic={{ top: 0.04, bottom: 0.6 }}
                onDragEnd={(_, info) => {
                  if (info.offset.y > 100 || info.velocity.y > 460) setDrawerOpen(false);
                }}
                className="relative z-10 max-h-[85svh] overflow-y-auto rounded-t-[28px] bg-[#F7F1E5] p-5 pb-8 elev-3 border-t border-[#5A3D28]/20"
              >
                <div
                  onPointerDown={(e) => sheetDragControls.start(e)}
                  className="flex justify-center pb-3 pt-1 touch-none cursor-grab active:cursor-grabbing"
                >
                  <span className="h-1.5 w-12 rounded-full bg-[#5A3D28]/25" />
                </div>
                <div className="flex items-center justify-between mb-4">
                  <Logo compact />
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="pressable inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#EDE2CE] text-[#1F1B17]"
                    aria-label={lang === 'en' ? 'Close menu' : 'סגור תפריט'}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {mainNav.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => go(item.id)}
                      className={`pressable min-h-[48px] rounded-2xl px-3.5 text-start text-sm font-bold ${
                        page === item.id
                          ? 'bg-[#2E4D36] text-[#F7F1E5]'
                          : 'bg-[#EDE2CE] text-[#1F1B17]'
                      }`}
                    >
                      {item.label[lang]}
                    </button>
                  ))}
                </div>

                <p className="mt-5 mb-2 text-xs font-bold uppercase tracking-wider text-[#655548]">
                  {lang === 'en' ? 'More' : 'עוד'}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {secondaryNav.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => go(item.id)}
                      className={`pressable min-h-[44px] rounded-2xl px-3.5 text-start text-sm font-semibold hairline-card ${
                        page === item.id
                          ? 'bg-[#C86D2D] text-[#F7F1E5]'
                          : 'bg-[#F7F1E5] text-[#2B231D]'
                      }`}
                    >
                      {item.label[lang]}
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Global Command Palette (Cmd+K / Ctrl+K) */}
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          lang={lang}
          onNavigate={go}
          onToggleLang={onToggleLang}
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((p) => !p)}
        />
      </div>
    </MotionConfig>
  );
}
