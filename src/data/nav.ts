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
  { id: 'parties', label: { en: 'Parties', he: 'ימי הולדת ואירועים' } },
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
