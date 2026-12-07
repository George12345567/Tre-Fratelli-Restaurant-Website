import type { LocalizedText } from './types';

export interface ScheduleRow {
  id: string;
  days: LocalizedText;
  shifts: {
    label: LocalizedText;
    time?: string;
    isClosed?: boolean;
    highlight?: boolean;
  }[];
}

export const restaurantSchedule = {
  mondayNotice: {
    it: 'Lunedì aperti solo a pranzo, 12:00–15:00 (nel mese di dicembre aperti anche tutti i lunedì sera, 18:30–00:00).',
    en: 'Monday: lunch only, 12:00–15:00 (throughout December open every Monday evening too, 18:30–00:00).',
  } satisfies LocalizedText,
  decemberHolidayNotice: {
    badge: {
      it: 'Dicembre · Apertura Straordinaria',
      en: 'December · Special Holiday Hours',
    } satisfies LocalizedText,
    greeting: {
      it: 'Auguriamo a tutti i nostri clienti buone feste',
      en: 'Wishing all our guests happy holidays',
    } satisfies LocalizedText,
    highlight: {
      it: 'Aperti per tutto il mese di dicembre, anche tutti i lunedì sera',
      en: 'Open throughout the entire month of December, including every Monday evening',
    } satisfies LocalizedText,
    description: {
      it: 'Vi comunichiamo che per tutto dicembre siamo aperti anche tutti i lunedì sera dalle 18:30 alle 00:00, oltre al consueto servizio del pranzo.',
      en: 'We are pleased to welcome you every Monday evening throughout December (6:30 PM – 12:00 AM), in addition to regular lunch service.',
    } satisfies LocalizedText,
    cta: {
      it: 'Prenota il lunedì sera',
      en: 'Book Monday Evening',
    } satisfies LocalizedText,
    originalNoticeLabel: {
      it: 'Vedi avviso del ristorante',
      en: 'View restaurant notice',
    } satisfies LocalizedText,
    originalNoticeImage: {
      it: '/images/gallery/avviso-dicembre-lunedi-aperto.webp',
      en: '/images/gallery/avviso-dicembre-lunedi-aperto-en.webp',
    } satisfies LocalizedText,
  },
  rows: [
    {
      id: 'tue-sat',
      days: {
        it: 'Martedì – Sabato',
        en: 'Tuesday – Saturday',
      },
      shifts: [
        {
          label: { it: 'Pranzo', en: 'Lunch' },
          time: '12:00 – 15:00',
        },
        {
          label: { it: 'Cena', en: 'Dinner' },
          time: '18:30 – 00:00',
        },
      ],
    },
    {
      id: 'sun',
      days: {
        it: 'Domenica',
        en: 'Sunday',
      },
      shifts: [
        {
          label: {
            it: 'Orario continuato',
            en: 'Open all day',
          },
          time: '12:00 – 00:00',
          highlight: true,
        },
      ],
    },
    {
      id: 'mon',
      days: {
        it: 'Lunedì',
        en: 'Monday',
      },
      shifts: [
        {
          label: { it: 'Solo pranzo', en: 'Lunch only' },
          time: '12:00 – 15:00',
        },
        {
          label: { it: 'Sera chiuso', en: 'Evening closed' },
          isClosed: true,
        },
      ],
    },
  ] as ScheduleRow[],
};

export function isMonday(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay() === 1;
}

export function isDecemberDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  return Number(date.split('-')[1]) === 12;
}

export function isDecemberMonday(date: string): boolean {
  return isMonday(date) && isDecemberDate(date);
}

export function isMondayDinnerClosed(date: string): boolean {
  return isMonday(date) && !isDecemberDate(date);
}
