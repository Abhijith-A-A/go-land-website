import { useEffect, useState, type ReactNode } from 'react';
import { CalendarCheck, Globe, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { mainNav, secondaryNav, type PageId } from '../data/nav';
import { siteConfig } from '../data/siteConfig';
import { Logo } from './Logo';
import { CountdownBanner } from './CountdownBanner';
import { ScrollScene3D } from './ScrollScene3D';

interface LayoutProps {
  page: PageId;
  lang: 'en' | 'he';
  onNavigate: (page: PageId) => void;
  onToggleLang: () => void;
  children: ReactNode;
}

export function Layout({ page, lang, onNavigate, onToggleLang, children }: LayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [page]);

  const go = (next: PageId) => {
    setDrawerOpen(false);
    onNavigate(next);
  };

  return (
    <div className="relative min-h-[100svh] flex flex-col bg-[#1F1711]/75">
      <ScrollScene3D />
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-[#F7F1E5]/92 backdrop-blur-md border-b border-[#5A3D28]/15">
        <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between px-4 gap-3">
          <button
            type="button"
            onClick={() => go('home')}
            className="pressable inline-flex items-center min-h-[44px]"
            aria-label="GO.Land Home"
          >
            <Logo compact />
          </button>

          {/* Desktop Main Menu */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {mainNav.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`pressable rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[#2E4D36] text-[#F7F1E5]'
                      : 'text-[#2B231D] hover:bg-[#EDE2CE]'
                  }`}
                >
                  {item.label[lang]}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher + Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              className="pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-[#5A3D28]/25 bg-[#EDE2CE] px-3 text-xs font-bold text-[#1F1B17] hover:bg-[#E2D2B5]"
              aria-label={lang === 'en' ? 'Switch to Hebrew (RTL)' : 'החלף לאנגלית (LTR)'}
            >
              <Globe className="h-4 w-4 text-[#2E4D36]" />
              <span>{lang === 'en' ? 'עב' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="pressable lg:hidden inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#1F1B17] text-[#F7F1E5]"
              aria-label={lang === 'en' ? 'Open menu' : 'פתח תפריט'}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Bowling-rail scroll progress bar */}
        <div className="h-[3px] w-full bg-transparent overflow-hidden">
          <div
            className="scroll-rail h-full bg-[#C86D2D]"
            style={{ transform: `scaleX(${scrollPct})` }}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 pt-5 pb-28 lg:pb-14">
        <div
          key={page}
          className="page-enter rounded-[32px] bg-[#F7F1E5]/88 backdrop-blur-md border border-[#D9A441]/25 p-5 sm:p-8 shadow-2xl"
        >
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="wood-surface text-[#F7F1E5] pt-10 pb-28 lg:pb-12 px-4">
        <div className="mx-auto max-w-6xl space-y-8">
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
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#D9A441] mb-3">
                {lang === 'en' ? 'Explore' : 'גלו עוד'}
              </h3>
              <ul className="space-y-1.5 text-sm">
                {mainNav.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => go(item.id)}
                      className="text-[#F7F1E5]/85 hover:text-[#D9A441] py-0.5"
                    >
                      {item.label[lang]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#D9A441] mb-3">
                {lang === 'en' ? 'Community' : 'קהילה'}
              </h3>
              <ul className="space-y-1.5 text-sm">
                {secondaryNav.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => go(item.id)}
                      className="text-[#F7F1E5]/85 hover:text-[#D9A441] py-0.5"
                    >
                      {item.label[lang]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 text-sm">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#D9A441] mb-3">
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
              © 2026 <span className="brand-lock text-[#F7F1E5]/80">GO.Land</span> — Katzrin, Golan Heights.
            </span>
            <span>
              {lang === 'en'
                ? 'Glatt kosher meat kitchen • Closed Shabbat & chagim'
                : 'מטבח בשרי גלאט כשר • סגור בשבתות ובחגים'}
            </span>
          </div>
        </div>
      </footer>

      {/* Persistent Floating WhatsApp Button (desktop & tablet; mobile has it in bottom bar too) */}
      <a
        href={siteConfig.contact.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp GO.Land"
        className="pressable hidden lg:inline-flex fixed bottom-6 end-6 z-40 h-14 w-14 items-center justify-center rounded-full bg-[#2E4D36] text-[#F7F1E5] shadow-lg ring-2 ring-[#D9A441]/60 hover:bg-[#233c2a]"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      {/* Mobile Sticky Bottom Thumb-Zone Bar (4 items, <=5 rule) */}
      <nav
        aria-label={lang === 'en' ? 'Quick mobile actions' : 'פעולות מהירות'}
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#1F1B17]/95 backdrop-blur-md border-t border-[#D9A441]/30 px-2 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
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

      {/* Bottom Sheet Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end">
          <button
            type="button"
            aria-label="Close menu backdrop"
            onClick={() => setDrawerOpen(false)}
            className="backdrop-enter absolute inset-0 bg-[#1F1B17]/65 backdrop-blur-xs"
          />
          <div className="sheet-enter relative z-10 max-h-[84svh] overflow-y-auto rounded-t-[28px] bg-[#F7F1E5] p-5 pb-8 shadow-2xl border-t border-[#5A3D28]/20">
            <div className="flex items-center justify-between mb-4">
              <Logo compact />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="pressable inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#EDE2CE] text-[#1F1B17]"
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
                  className={`pressable min-h-[44px] rounded-2xl px-3.5 text-start text-sm font-semibold border border-[#5A3D28]/20 ${
                    page === item.id
                      ? 'bg-[#C86D2D] text-[#F7F1E5]'
                      : 'bg-[#F7F1E5] text-[#2B231D]'
                  }`}
                >
                  {item.label[lang]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
