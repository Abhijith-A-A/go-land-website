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
  width: number;
  height: number;
  category: Exclude<PhotoCategory, 'all'>;
  title: BilingualText;
  caption: BilingualText;
  alt: BilingualText;
  tone: 'ember' | 'pine' | 'clay' | 'gold';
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
    width: 2000,
    height: 1116,
    category: 'bowling',
    title: { en: '10 Modern Bowling Lanes', he: 'עשרה מסלולי באולינג מודרניים' },
    caption: {
      en: 'Warm timber columns, natural stone, leather seating, and views of the Golan hills.',
      he: 'עמודי עץ חמים, אבן טבעית, ישיבה נוחה ונוף להרי הגולן.',
    },
    alt: {
      en: 'GO.Land bowling lanes inside the warm timber and stone lodge with Golan hills visible through the windows',
      he: 'מסלולי הבאולינג של GO.Land בתוך מבנה עץ ואבן חם עם נוף להרי הגולן מהחלונות',
    },
    tone: 'ember',
  },
  {
    id: 'laser-tag-saloon',
    src: laserTagSaloon,
    width: 2000,
    height: 1116,
    category: 'laser-tag',
    title: { en: 'Old West Laser Tag Street', he: 'רחוב המערב הפרוע בלייזר טאג' },
    caption: {
      en: 'Themed wooden facades across saloon, bank, general store, and sheriff office.',
      he: 'תפאורת עץ מלאה עם סלון, בנק, חנות כלבו ומשרד שריף.',
    },
    alt: {
      en: 'Two-level Old West themed laser tag arena with wooden facades, warm lanterns, and players in glowing vests',
      he: 'זירת לייזר טאג דו-קומתית בסגנון המערב הפרוע עם פנסים חמים ושחקנים באפודים מוארים',
    },
    tone: 'clay',
  },
  {
    id: 'birthday-mezzanine',
    src: birthdayMezzanine,
    width: 2000,
    height: 1116,
    category: 'parties',
    title: { en: 'Reserved Party Mezzanine', he: 'מרפסת אירועים שמורה' },
    caption: {
      en: 'Overlooking the lanes and bar so everyone stays part of the celebration.',
      he: 'משקיפה על המסלולים והבר כדי שכולם יישארו חלק מהחגיגה.',
    },
    alt: {
      en: 'Families and children celebrating a birthday on the warm wooden mezzanine overlooking the bowling lanes',
      he: 'משפחות וילדים חוגגים יום הולדת במרפסת העץ המשקיפה על מסלולי הבאולינג',
    },
    tone: 'gold',
  },
  {
    id: 'vr-arena',
    src: vrArena,
    width: 2000,
    height: 1116,
    category: 'vr',
    title: { en: 'GO.Land VR Arena', he: 'זירת GO.Land VR' },
    caption: {
      en: 'Shared virtual-reality missions, head-to-head battles, and team adventures for up to 6 players.',
      he: 'משימות מציאות מדומה משותפות, קרבות ראש בראש והרפתקאות צוות עד 6 שחקנים.',
    },
    alt: {
      en: 'GO.Land VR area inside the timber mountain lodge with sage-green geometric backdrop and bowling lanes behind',
      he: 'מתחם GO.Land VR בתוך מבנה העץ עם קיר גאומטרי ירוק ומסלולי באולינג ברקע',
    },
    tone: 'pine',
  },
  {
    id: 'laser-tag-balcony',
    src: laserTagBalcony,
    width: 2000,
    height: 1116,
    category: 'laser-tag',
    title: { en: 'Two-Level Tactical Balcony', he: 'מרפסת טקטית דו-קומתית' },
    caption: {
      en: 'Upper balcony overlooking basalt stone cover and glowing targets below.',
      he: 'מרפסת עליונה המשקיפה על מחסות אבן ומטרות מוארות למטה.',
    },
    alt: {
      en: 'Upper balcony view inside the two-level stone and timber laser tag arena with bowling lanes visible beyond',
      he: 'מבט מהמרפסת העליונה בזירת הלייזר טאג הדו-קומתית מאבן ועץ עם באולינג ברקע',
    },
    tone: 'clay',
  },
  {
    id: 'laser-tag-entrance',
    src: laserTagEntrance,
    width: 2000,
    height: 1116,
    category: 'laser-tag',
    title: { en: 'Timber & Basalt Entrance', he: 'כניסת עץ ובזלת' },
    caption: {
      en: 'Steps from the bowling lanes, bar, and Glatt kosher meat kitchen.',
      he: 'צעדים ספורים ממסלולי הבאולינג, הבר והמטבח הבשרי הגלאט כשר.',
    },
    alt: {
      en: 'Hand-carved wooden Laser Tag entrance sign framed in basalt stone and timber beams next to the bowling lanes',
      he: 'שלט הכניסה ללייזר טאג מעץ ואבן בזלת לצד מסלולי הבאולינג',
    },
    tone: 'ember',
  },
];
