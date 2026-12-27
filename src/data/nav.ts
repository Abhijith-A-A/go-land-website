import type { BilingualText } from './prices';

export type PageId =
  | 'home'
  | 'bowling'
  | 'vr-arena'
  | 'laser-tag'
  | 'parties'
  | 'groups-events'
  | 'food-bar'
  | 'prices-hours'
  | 'contact'
  | 'about'
  | 'soldiers'
  | 'camps'
  | 'accessibility';

export interface NavItem {
  id: PageId;
  label: BilingualText;
}

export const mainNav: NavItem[] = [
  { id: 'home', label: { en: 'Home', he: 'בית' } },
  { id: 'bowling', label: { en: 'Bowling', he: 'באולינג' } },
  { id: 'vr-arena', label: { en: 'VR Arena', he: 'זירת VR' } },
  { id: 'laser-tag', label: { en: 'Laser Tag', he: 'לייזר טאג' } },
  { id: 'parties', label: { en: 'Parties', he: 'מסיבות ואירועים' } },
  { id: 'groups-events', label: { en: 'Groups & Events', he: 'קבוצות ואירועים' } },
  { id: 'food-bar', label: { en: 'Food & Bar', he: 'אוכל ובר' } },
  { id: 'prices-hours', label: { en: 'Prices & Hours', he: 'מחירים ושעות' } },
  { id: 'contact', label: { en: 'Contact', he: 'צור קשר' } },
];

export const secondaryNav: NavItem[] = [
  { id: 'about', label: { en: 'About Us', he: 'אודות' } },
  { id: 'soldiers', label: { en: 'Soldiers & IDF', he: 'חיילים וצה״ל' } },
  { id: 'camps', label: { en: 'Camps', he: 'קייטנות' } },
  { id: 'accessibility', label: { en: 'Accessibility', he: 'נגישות' } },
];

export const allNav: NavItem[] = [...mainNav, ...secondaryNav];

export const pageTitles: Record<PageId, BilingualText> = {
  home: { en: 'GO.Land — Where Golanis Get Together', he: 'GO.Land — איפה הגולנים נפגשים' },
  bowling: { en: 'Bowling | GO.Land', he: 'באולינג | GO.Land' },
  'vr-arena': { en: 'VR Arena | GO.Land', he: 'זירת VR | GO.Land' },
  'laser-tag': { en: 'Laser Tag | GO.Land', he: 'לייזר טאג | GO.Land' },
  parties: { en: 'Parties | GO.Land', he: 'מסיבות ובר/בת מצווה | GO.Land' },
  'groups-events': { en: 'Groups & Events | GO.Land', he: 'קבוצות ואירועים | GO.Land' },
  'food-bar': { en: 'Food & Bar | GO.Land', he: 'אוכל ובר | GO.Land' },
  'prices-hours': { en: 'Prices & Hours | GO.Land', he: 'מחירים ושעות | GO.Land' },
  contact: { en: 'Contact | GO.Land', he: 'צור קשר | GO.Land' },
  about: { en: 'About Us | GO.Land', he: 'אודות | GO.Land' },
  soldiers: { en: 'Soldiers & IDF | GO.Land', he: 'חיילים וצה״ל | GO.Land' },
  camps: { en: 'Camps | GO.Land', he: 'קייטנות | GO.Land' },
  accessibility: { en: 'Accessibility | GO.Land', he: 'הצהרת נגישות | GO.Land' },
};
