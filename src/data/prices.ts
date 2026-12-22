// Editable prices for GO.Land. Update any ₪ value here.

export type BilingualText = { en: string; he: string };

export interface PriceRow {
  activity: BilingualText;
  detail: BilingualText;
}

export const homePriceHighlights: PriceRow[] = [
  {
    activity: { en: 'Bowling, per game per person', he: 'באולינג, למשחק לאדם' },
    detail: {
      en: 'Shoes included — ₪40 peak / ₪35 off-peak',
      he: 'כולל נעליים — ₪40 שיא / ₪35 שפל',
    },
  },
  {
    activity: { en: 'VR Arena, one 15-minute game', he: 'זירת VR, משחק של 15 דקות' },
    detail: {
      en: 'Up to 6 players — ₪45 per person',
      he: 'עד 6 שחקנים — ₪45 לאדם',
    },
  },
  {
    activity: { en: 'Laser Tag, one 30-minute game', he: 'לייזר טאג, משחק של 30 דקות' },
    detail: {
      en: 'Up to 24 players — ₪45 per person',
      he: 'עד 24 שחקנים — ₪45 לאדם',
    },
  },
  {
    activity: { en: 'Laser Tag, 3 games', he: 'לייזר טאג, 3 משחקים' },
    detail: { en: '₪110 per person', he: '₪110 לאדם' },
  },
];

export const fullPriceTable: PriceRow[] = [
  {
    activity: { en: 'Bowling, per game per person (shoes included)', he: 'באולינג, למשחק לאדם (כולל נעליים)' },
    detail: { en: '₪40 peak / ₪35 off-peak', he: '₪40 שיא / ₪35 שפל' },
  },
  {
    activity: { en: '3-Hour Power Play! (Sun–Thu 1:00–4:00 PM)', he: 'פאוור פליי 3 שעות! (א׳–ה׳ 13:00–16:00)' },
    detail: { en: '₪80 per person', he: '₪80 לאדם' },
  },
  {
    activity: { en: 'VR Arena, one 15-minute game', he: 'זירת VR, משחק של 15 דקות' },
    detail: { en: '₪45 per person', he: '₪45 לאדם' },
  },
  {
    activity: { en: 'VR Arena, 3 games', he: 'זירת VR, 3 משחקים' },
    detail: { en: '₪110 per person', he: '₪110 לאדם' },
  },
  {
    activity: { en: 'Laser Tag, one 30-minute game', he: 'לייזר טאג, משחק של 30 דקות' },
    detail: { en: '₪45 per person', he: '₪45 לאדם' },
  },
  {
    activity: { en: 'Laser Tag, 3 games', he: 'לייזר טאג, 3 משחקים' },
    detail: { en: '₪110 per person', he: '₪110 לאדם' },
  },
];

export const packages = {
  birthday: {
    price: '₪2,000',
    addon: '+ ₪700',
    duration: { en: '2 hours', he: 'שעתיים' },
    capacity: { en: 'Up to 20 children', he: 'עד 20 ילדים' },
  },
  barMitzvah: {
    price: '₪6,000',
    addon: '+ ₪1,750',
    duration: { en: '5 hours', he: '5 שעות' },
    capacity: { en: 'Up to 50 children', he: 'עד 50 ילדים' },
  },
  corporate: {
    price: '₪1,300',
    addon: '+ ₪375',
    duration: { en: '2 hours', he: 'שעתיים' },
    capacity: { en: 'Up to 10 adults', he: 'עד 10 מבוגרים' },
  },
  camp: {
    price: '₪400',
  },
  soldiersDiscount: '30%',
} as const;
