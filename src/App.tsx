import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { ToastProvider } from './components/ToastProvider';
import type { PageId } from './data/nav';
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

export default function App() {
  const [page, setPage] = useState<PageId>(getInitialPage);
  const [lang, setLang] = useState<'en' | 'he'>('en');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const onHash = () => setPage(getInitialPage());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (next: PageId) => {
    setPage(next);
    window.location.hash = next === 'home' ? '' : next;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage lang={lang} onNavigate={navigate} />;
      case 'bowling':
        return <BowlingPage lang={lang} onNavigate={navigate} />;
      case 'vr-arena':
        return <VRArenaPage lang={lang} onNavigate={navigate} />;
      case 'laser-tag':
        return <LaserTagPage lang={lang} onNavigate={navigate} />;
      case 'parties':
        return <PartiesPage lang={lang} onNavigate={navigate} />;
      case 'groups-events':
        return <GroupsEventsPage lang={lang} onNavigate={navigate} />;
      case 'food-bar':
        return <FoodBarPage lang={lang} />;
      case 'prices-hours':
        return <PricesHoursPage lang={lang} />;
      case 'contact':
        return <ContactPage lang={lang} />;
      case 'about':
        return <AboutPage lang={lang} />;
      case 'soldiers':
        return <SoldiersPage lang={lang} onNavigate={navigate} />;
      case 'camps':
        return <CampsPage lang={lang} onNavigate={navigate} />;
      case 'accessibility':
        return <AccessibilityPage lang={lang} />;
    }
  };

  return (
    <ToastProvider>
      <Layout
        page={page}
        lang={lang}
        onNavigate={navigate}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'he' : 'en'))}
      >
        {renderPage()}
      </Layout>
    </ToastProvider>
  );
}
