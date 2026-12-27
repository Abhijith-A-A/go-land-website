import bowlingLodge from '../assets/photos/bowling-lodge.jpg';
import vrArena from '../assets/photos/vr-arena.jpg';
import laserTagSaloon from '../assets/photos/laser-tag-saloon.jpg';
import laserTagEntrance from '../assets/photos/laser-tag-entrance.jpg';
import laserTagBalcony from '../assets/photos/laser-tag-balcony.jpg';
import birthdayMezzanine from '../assets/photos/birthday-mezzanine.jpg';
import type { BilingualText } from './prices';

export type PhotoCategory = 'all' | 'bowling' | 'vr' | 'laser-tag' | 'parties';

export interface VenuePhoto {
  id: string;
  src: string;
  category: Exclude<PhotoCategory, 'all'>;
  title: BilingualText;
  caption: BilingualText;
  alt: BilingualText;
  accent: 'warm' | 'vr' | 'laser' | 'olive';
  aspectHint: 'landscape' | 'wide';
}

export const venuePhotos = {
  bowlingLodge,
  vrArena,
  laserTagSaloon,
  laserTagEntrance,
  laserTagBalcony,
  birthdayMezzanine,
} as const;

export const galleryPhotos: VenuePhoto[] = [
  {
    id: 'bowling-lodge',
    src: bowlingLodge,
    category: 'bowling',
    title: { en: '10 Modern Bowling Lanes', he: 'עשרה מסלולי באולינג מודרניים' },
    caption: {
      en: 'Warm timber columns, stone walls, leather seating, and views of the Golan hills.',
      he: 'עמודי עץ חמים, קירות אבן, ישיבה נוחה ונוף להרי הגולן.',
    },
    alt: {
      en: 'GO.Land bowling lanes inside the warm timber and stone lodge with Golan hills outside the window',
      he: 'מסלולי הבאולינג של GO.Land בתוך מבנה עץ ואבן חם עם נוף להרי הגולן',
    },
    accent: 'warm',
    aspectHint: 'landscape',
  },
  {
    id: 'laser-tag-saloon',
    src: laserTagSaloon,
    category: 'laser-tag',
    title: { en: 'Old West Laser Tag Street', he: 'רחוב המערב הפרוע בלייזר טאג' },
    caption: {
      en: 'Themed cover across saloon, bank, general store, and sheriff office.',
      he: 'מחסות מעוצבים לאורך סלון, בנק, חנות כלבו ומשרד שריף.',
    },
    alt: {
      en: 'Two-level Old West themed laser tag arena with wooden facades, warm lanterns, and players in glowing vests',
      he: 'זירת לייזר טאג דו-קומתית בסגנון המערב הפרוע עם פנסים חמים ושחקנים באפודים מוארים',
    },
    accent: 'laser',
    aspectHint: 'wide',
  },
  {
    id: 'birthday-mezzanine',
    src: birthdayMezzanine,
    category: 'parties',
    title: { en: 'Reserved Party Mezzanine', he: 'מרפסת אירועים שמורה' },
    caption: {
      en: 'Overlooking the lanes and bar so everyone stays part of the fun.',
      he: 'משקיפה על המסלולים והבר כדי שכולם יישארו חלק מהחגיגה.',
    },
    alt: {
      en: 'Families and kids celebrating a birthday on the warm wooden mezzanine overlooking the bowling lanes',
      he: 'משפחות וילדים חוגגים יום הולדת במרפסת העץ המשקיפה על מסלולי הבאולינג',
    },
    accent: 'olive',
    aspectHint: 'landscape',
  },
  {
    id: 'vr-arena',
    src: vrArena,
    category: 'vr',
    title: { en: 'GO.Land VR Experience', he: 'חוויית GO.Land VR' },
    caption: {
      en: 'Shared virtual-reality missions, head-to-head battles, and team adventures.',
      he: 'משימות מציאות מדומה משותפות, קרבות ראש בראש והרפתקאות צוות.',
    },
    alt: {
      en: 'GO.Land VR lounge area inside the timber mountain lodge with dining tables and bowling lanes behind',
      he: 'מתחם GO.Land VR בתוך מבנה העץ עם מסעדה ומסלולי באולינג ברקע',
    },
    accent: 'vr',
    aspectHint: 'landscape',
  },
  {
    id: 'laser-tag-balcony',
    src: laserTagBalcony,
    category: 'laser-tag',
    title: { en: 'Two-Level Tactical Arena', he: 'זירה טקטית דו-קומתית' },
    caption: {
      en: 'High ground balcony lanes overlooking stone cover and glowing targets.',
      he: 'מרפסת עליונה המשקיפה על מחסות אבן ומטרות מוארות.',
    },
    alt: {
      en: 'Upper balcony view of the two-level stone and timber laser tag arena with bowling lanes visible beyond',
      he: 'מבט מהמרפסת העליונה על זירת הלייזר טאג הדו-קומתית מאבן ועץ',
    },
    accent: 'laser',
    aspectHint: 'wide',
  },
  {
    id: 'laser-tag-entrance',
    src: laserTagEntrance,
    category: 'laser-tag',
    title: { en: 'Timber & Stone Entrance', he: 'כניסת עץ ואבן' },
    caption: {
      en: 'Steps from the bowling lanes, bar, and Glatt kosher kitchen.',
      he: 'צעדים ספורים ממסלולי הבאולינג, הבר והמטבח הכשר.',
    },
    alt: {
      en: 'Wooden Laser Tag entrance sign framed in basalt stone and timber beams next to the bowling lanes',
      he: 'שלט הכניסה ללייזר טאג מעץ ואבן בזלת לצד מסלולי הבאולינג',
    },
    accent: 'warm',
    aspectHint: 'landscape',
  },
];
