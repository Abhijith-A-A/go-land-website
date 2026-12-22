// Editable opening hours for GO.Land.

import type { BilingualText } from './prices';

export interface HoursRow {
  day: BilingualText;
  hours: BilingualText;
}

export const openingHours: HoursRow[] = [
  {
    day: { en: 'Sunday to Wednesday', he: 'ראשון עד רביעי' },
    hours: { en: '1:00 PM to 11:00 PM', he: '13:00 עד 23:00' },
  },
  {
    day: { en: 'Thursday', he: 'חמישי' },
    hours: { en: '1:00 PM to 1:00 AM', he: '13:00 עד 01:00' },
  },
  {
    day: { en: 'Friday', he: 'שישי' },
    hours: {
      en: 'Summer: 10:00 AM to 2:00 PM | Winter: closed',
      he: 'קיץ: 10:00 עד 14:00 | חורף: סגור',
    },
  },
  {
    day: { en: 'Saturday', he: 'שבת' },
    hours: {
      en: 'Summer: closed | Winter: from 2 hours after sunset to 1:00 AM',
      he: 'קיץ: סגור | חורף: משעתיים אחרי השקיעה עד 01:00',
    },
  },
];

export const peakNote: BilingualText = {
  en: 'Peak hours: Sunday to Thursday from 4:00 PM to close, summer Friday mornings, and winter Saturday nights. Off-peak: Sunday to Thursday, 1:00 to 4:00 PM.',
  he: 'שעות שיא: א׳–ה׳ מ-16:00 עד הסגירה, בקרי שישי בקיץ ומוצאי שבת בחורף. שעות שפל: א׳–ה׳, 13:00 עד 16:00.',
};

export const shabbatNote: BilingualText = {
  en: 'We are closed on Shabbat and the chagim.',
  he: 'אנחנו סגורים בשבתות ובחגים.',
};
