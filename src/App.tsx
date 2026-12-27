import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { ToastProvider } from './components/ToastProvider';
import { pageTitles, type PageId } from './data/nav';
import { HomePage } from './pages/HomePage';
import { BowlingPage, LaserTagPage, VRArenaPage } from './pages/AttractionsPages';
import { CampsPage, GroupsEventsPage, PartiesPage, SoldiersPage } from './pages/EventsPages';
import {
  AboutPage,
  AccessibilityPage,
  ContactPage,
  FoodBarPage,
  PricesHoursPage,
} from './pages/InfoPages';

const VALID_PAGES: PageId[] = [
  'home',
  'bowling',
  'vr-arena',
  'laser-tag',
  'parties',
  'groups-events',
  'food-bar',
  'prices-hours',
  'contact',
  'about',
  'soldiers',
  'camps',
  'accessibility',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function getInitialMotionPaused(): boolean {
  try {
    return window.localStorage.getItem('goland-motion-paused') === 'true';
  } catch {
    return false;
  }
}

export default function App() {
  const [page, setPage] = useState<PageId>(getInitialPage);
  // Hebrew (RTL) is the primary language per the GO.Land brief
  const [lang, setLang] = useState<'he' | 'en'>('he');
  const [motionPaused, setMotionPaused] = useState<boolean>(getInitialMotionPaused);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
    document.title = pageTitles[page][lang];
  }, [lang, page]);

  useEffect(() => {
    const onHash = () => setPage(getInitialPage());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const toggleMotion = () => {
    setMotionPaused((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('goland-motion-paused', String(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const navigate = (next: PageId) => {
    const apply = () => {
      setPage(next);
      window.location.hash = next === 'home' ? '' : next;
      window.scrollTo({ top: 0, behavior: motionPaused ? 'instant' : 'smooth' });
      window.requestAnimationFrame(() => {
        document.getElementById('page-heading')?.focus({ preventScroll: true });
      });
    };

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    if (
      !motionPaused &&
      docWithVT.startViewTransition &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      docWithVT.startViewTransition(apply);
    } else {
      apply();
    }
  };

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage lang={lang} motionPaused={motionPaused} onNavigate={navigate} />;
      case 'bowling':
        return <BowlingPage lang={lang} motionPaused={motionPaused} onNavigate={navigate} />;
      case 'vr-arena':
        return <VRArenaPage lang={lang} motionPaused={motionPaused} onNavigate={navigate} />;
      case 'laser-tag':
        return <LaserTagPage lang={lang} motionPaused={motionPaused} onNavigate={navigate} />;
      case 'parties':
        return <PartiesPage lang={lang} motionPaused={motionPaused} onNavigate={navigate} />;
      case 'groups-events':
        return <GroupsEventsPage lang={lang} motionPaused={motionPaused} onNavigate={navigate} />;
      case 'food-bar':
        return <FoodBarPage lang={lang} onNavigate={navigate} />;
      case 'prices-hours':
        return <PricesHoursPage lang={lang} onNavigate={navigate} />;
      case 'contact':
        return <ContactPage lang={lang} onNavigate={navigate} />;
      case 'about':
        return <AboutPage lang={lang} onNavigate={navigate} />;
      case 'soldiers':
        return <SoldiersPage lang={lang} motionPaused={motionPaused} onNavigate={navigate} />;
      case 'camps':
        return <CampsPage lang={lang} motionPaused={motionPaused} onNavigate={navigate} />;
      case 'accessibility':
        return <AccessibilityPage lang={lang} onNavigate={navigate} />;
    }
  };

  return (
    <ToastProvider lang={lang}>
      <Layout
        page={page}
        lang={lang}
        motionPaused={motionPaused}
        onToggleMotion={toggleMotion}
        onNavigate={navigate}
        onToggleLang={() => setLang((l) => (l === 'he' ? 'en' : 'he'))}
      >
        {renderPage()}
      </Layout>
    </ToastProvider>
  );
}
