export const PRAYER_DISPLAY = {
  Fajr:    { ar: 'الفجر',   fr: 'Fajr',    label: 'Aube' },
  Dhuhr:   { ar: 'الظهر',   fr: 'Dhuhr',   label: 'Zénith' },
  Asr:     { ar: 'العصر',   fr: 'Asr',     label: 'Déclin' },
  Maghrib: { ar: 'المغرب',  fr: 'Maghrib', label: 'Coucher' },
  Isha:    { ar: 'العشاء',  fr: 'Isha',    label: 'Nuit' },
} as const;

export type PrayerKey = keyof typeof PRAYER_DISPLAY;

export const PRAYER_KEYS: PrayerKey[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

export interface PrayerTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Sunset: string;
  Maghrib: string;
  Isha: string;
  Imsak: string;
  Midnight: string;
  [key: string]: string;
}

export interface HijriDate {
  date: string;
  day: string;
  weekday: { en: string; ar: string };
  month: { number: number; en: string; ar: string };
  year: string;
  designation: { abbreviated: string };
}

export interface AladhanData {
  timings: PrayerTimings;
  date: {
    readable: string;
    timestamp: string;
    gregorian: {
      date: string;
      day: string;
      weekday: { en: string };
      month: { number: number; en: string };
      year: string;
    };
    hijri: HijriDate;
  };
  meta: {
    latitude: number;
    longitude: number;
    timezone: string;
    method: { id: number; name: string };
  };
}

export async function fetchPrayerTimes(date?: Date): Promise<AladhanData> {
  const d = date ?? new Date();
  const timestamp = Math.floor(d.getTime() / 1000);

  const params = new URLSearchParams({
    latitude: '5.3599',
    longitude: '-4.0083',
    method: '2',
  });

  const res = await fetch(
    `https://api.aladhan.com/v1/timings/${timestamp}?${params}`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) throw new Error(`Aladhan API error: ${res.status}`);

  const json = await res.json();
  if (json.code !== 200) throw new Error(`Aladhan API: ${json.status}`);

  return json.data as AladhanData;
}

export function parseTimeString(timeStr: string, baseDate?: Date): Date {
  const clean = timeStr.split(' ')[0]; // remove " (CDT)" suffixes if any
  const [hours, minutes] = clean.split(':').map(Number);
  const result = new Date(baseDate ?? new Date());
  result.setHours(hours, minutes, 0, 0);
  return result;
}

export function getNextPrayer(timings: PrayerTimings): {
  key: PrayerKey;
  timeDate: Date;
  secondsUntil: number;
} {
  const now = new Date();

  for (const key of PRAYER_KEYS) {
    const t = parseTimeString(timings[key]);
    if (t > now) {
      return { key, timeDate: t, secondsUntil: Math.floor((t.getTime() - now.getTime()) / 1000) };
    }
  }

  // Wrap to Fajr tomorrow
  const fajrTomorrow = parseTimeString(timings.Fajr);
  fajrTomorrow.setDate(fajrTomorrow.getDate() + 1);
  return {
    key: 'Fajr',
    timeDate: fajrTomorrow,
    secondsUntil: Math.floor((fajrTomorrow.getTime() - now.getTime()) / 1000),
  };
}

export function getCurrentPrayer(timings: PrayerTimings): PrayerKey | null {
  const now = new Date();
  let current: PrayerKey | null = null;

  for (const key of PRAYER_KEYS) {
    const t = parseTimeString(timings[key]);
    if (t <= now) current = key;
    else break;
  }

  return current;
}

export function formatCountdown(seconds: number): { h: string; m: string; s: string } {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return {
    h: String(h).padStart(2, '0'),
    m: String(m).padStart(2, '0'),
    s: String(s).padStart(2, '0'),
  };
}

export function formatPrayerTime(timeStr: string): string {
  const clean = timeStr.split(' ')[0];
  const [h, m] = clean.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`;
}

export const HIJRI_MONTHS_FR: Record<number, string> = {
  1: 'Mouharram',
  2: 'Safar',
  3: 'Rabi al-Awwal',
  4: 'Rabi al-Thani',
  5: 'Joumada al-Oula',
  6: 'Joumada al-Akhira',
  7: 'Rajab',
  8: 'Chaabane',
  9: 'Ramadan',
  10: 'Chawwal',
  11: 'Dhou al-Qaïda',
  12: 'Dhou al-Hijja',
};
