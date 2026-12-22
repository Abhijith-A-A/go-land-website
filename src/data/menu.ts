// Editable Glatt kosher meat kitchen & bar menu.

import type { BilingualText } from './prices';

export interface MenuItem {
  name: BilingualText;
  price: string;
}

export const mainItems: MenuItem[] = [
  {
    name: { en: 'Hot dog with fries or onion rings', he: 'נקניקייה עם צ׳יפס או טבעות בצל' },
    price: '₪35',
  },
  {
    name: { en: 'Hamburger, 200g', he: 'המבורגר, 200 גרם' },
    price: '₪55',
  },
  {
    name: { en: 'Hamburger with fries or onion rings', he: 'המבורגר עם צ׳יפס או טבעות בצל' },
    price: '₪60',
  },
  {
    name: { en: 'Shnitzelonim with fries or onion rings', he: 'שניצלונים עם צ׳יפס או טבעות בצל' },
    price: '₪45',
  },
];

export const sidesAndDrinks: MenuItem[] = [
  {
    name: { en: 'French fries or onion rings', he: 'צ׳יפס או טבעות בצל' },
    price: '₪15',
  },
  {
    name: { en: 'Popcorn', he: 'פופקורן' },
    price: '₪10',
  },
  {
    name: { en: 'Smoothies', he: 'שייקים' },
    price: '₪30',
  },
  {
    name: { en: 'Icees', he: 'ברד' },
    price: '₪10',
  },
  {
    name: { en: 'Soft drinks', he: 'שתייה קלה' },
    price: '₪7–15',
  },
  {
    name: { en: 'Beer and wine', he: 'בירה ויין' },
    price: '₪28–33',
  },
];
