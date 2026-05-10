'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type AladhanData, HIJRI_MONTHS_FR } from '@/lib/prayer-api';

gsap.registerPlugin(ScrollTrigger);

interface IslamicEvent {
  month: number;
  day: number;
  nameAr: string;
  nameFr: string;
}

const ISLAMIC_EVENTS: IslamicEvent[] = [
  { month: 1,  day: 1,  nameAr: 'رَأْسُ السَّنَةِ الْهِجْرِيَّةِ', nameFr: 'Nouvel An islamique' },
  { month: 1,  day: 10, nameAr: 'يَوْمُ عَاشُورَاء',               nameFr: 'Jour de l\'Achoura' },
  { month: 3,  day: 12, nameAr: 'الْمَوْلِدُ النَّبَوِيُّ الشَّرِيف', nameFr: 'Mawlid an-Nabawi' },
  { month: 7,  day: 27, nameAr: 'لَيْلَةُ الْمِعْرَاجِ',            nameFr: 'Laylat al-Mi\'raj' },
  { month: 8,  day: 15, nameAr: 'لَيْلَةُ الْبَرَاءَةِ',            nameFr: 'Laylat al-Bara\'at' },
  { month: 9,  day: 1,  nameAr: 'بِدَايَةُ رَمَضَان',               nameFr: 'Début du Ramadan' },
  { month: 9,  day: 27, nameAr: 'لَيْلَةُ الْقَدْر',                nameFr: 'Laylat al-Qadr' },
  { month: 10, day: 1,  nameAr: 'عِيدُ الْفِطْر',                   nameFr: 'Aïd al-Fitr' },
  { month: 12, day: 9,  nameAr: 'يَوْمُ عَرَفَة',                   nameFr: 'Journée d\'Arafat' },
  { month: 12, day: 10, nameAr: 'عِيدُ الْأَضْحَى',                 nameFr: 'Aïd al-Adha' },
];

const HIJRI_MONTHS_AR: Record<number, string> = {
  1: 'مُحَرَّم',
  2: 'صَفَر',
  3: 'رَبِيعُ الْأَوَّل',
  4: 'رَبِيعُ الثَّانِي',
  5: 'جُمَادَى الْأُولَى',
  6: 'جُمَادَى الْآخِرَة',
  7: 'رَجَب',
  8: 'شَعْبَان',
  9: 'رَمَضَان',
  10: 'شَوَّال',
  11: 'ذُو الْقَعْدَة',
  12: 'ذُو الْحِجَّة',
};

const MONTH_MEANINGS: Record<number, string> = {
  1:  'Le mois sacré, de Ḥarām',
  2:  'Le mois du vide, du silence',
  3:  'Le premier printemps',
  4:  'Le second printemps',
  5:  'Le premier froid',
  6:  'Le second froid',
  7:  'Le mois honoré, vénéré',
  8:  'Le mois de la dispersion',
  9:  'Le mois de la grande chaleur',
  10: 'Le mois de la chasse',
  11: 'Maître de la trêve',
  12: 'Maître du pèlerinage',
};

interface CalendrierIslamiqueSectionProps {
  data: AladhanData | undefined;
}

export function CalendrierIslamiqueSection({ data }: CalendrierIslamiqueSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const hijri = data?.date.hijri;
  const currentMonth = hijri ? Number(hijri.month.number) : null;
  const currentDay   = hijri ? Number(hijri.day)          : null;
  const currentYear  = hijri ? hijri.year                 : null;

  // Find events of the current month and upcoming
  const eventsThisMonth = ISLAMIC_EVENTS.filter((e) => e.month === currentMonth);
  const upcomingEvents = ISLAMIC_EVENTS.filter(
    (e) =>
      e.month === currentMonth
        ? e.day >= (currentDay ?? 0)
        : e.month > (currentMonth ?? 0),
  ).slice(0, 3);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.calendrier__header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
      });

      gsap.from('.calendrier__current', {
        scrollTrigger: { trigger: '.calendrier__current', start: 'top 80%' },
        y: 50,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
      });

      gsap.from('.calendrier__month-item', {
        scrollTrigger: { trigger: '.calendrier__months', start: 'top 80%' },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
      });

      gsap.from('.calendrier__event-item', {
        scrollTrigger: { trigger: '.calendrier__events', start: 'top 85%' },
        x: -30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="calendrier" ref={sectionRef} className="calendrier">
      <div className="calendrier__container">
        <header className="calendrier__header">
          <h2 className="calendrier__title">
            <span className="calendrier__title-ar" lang="ar" dir="rtl">التَّقْوِيمُ الْهِجْرِيّ</span>
            <span className="calendrier__title-fr">Calendrier Islamique</span>
          </h2>
          <p className="calendrier__subtitle">
            Le calendrier hégirien, fondé sur les cycles de la lune
          </p>
        </header>

        {/* Current date display */}
        {hijri && currentMonth && currentDay && currentYear ? (
          <div className="calendrier__current">
            <div className="calendrier__current-day">{currentDay}</div>
            <div className="calendrier__current-info">
              <p className="calendrier__current-month-ar" lang="ar" dir="rtl">
                {HIJRI_MONTHS_AR[currentMonth]}
              </p>
              <p className="calendrier__current-month-fr">
                {HIJRI_MONTHS_FR[currentMonth]} {currentYear} H
              </p>
              {currentMonth && MONTH_MEANINGS[currentMonth] && (
                <p className="calendrier__current-meaning">
                  {MONTH_MEANINGS[currentMonth]}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="calendrier__current calendrier__current--unavailable">
            <p>Date hégirien non disponible</p>
          </div>
        )}

        {/* Upcoming events */}
        {upcomingEvents.length > 0 && (
          <div className="calendrier__events">
            <h3 className="calendrier__events-title">Prochaines occasions</h3>
            <ul className="calendrier__events-list">
              {upcomingEvents.map((event) => (
                <li
                  key={`${event.month}-${event.day}`}
                  className={`calendrier__event-item ${
                    event.month === currentMonth && event.day === currentDay
                      ? 'calendrier__event-item--today'
                      : ''
                  }`}
                >
                  <span className="calendrier__event-date">
                    {event.day} {HIJRI_MONTHS_FR[event.month]}
                  </span>
                  <span className="calendrier__event-sep">·</span>
                  <span className="calendrier__event-name-ar" lang="ar" dir="rtl">
                    {event.nameAr}
                  </span>
                  <span className="calendrier__event-name-fr">{event.nameFr}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* All 12 months grid */}
        <div className="calendrier__months">
          <h3 className="calendrier__months-title">Les mois du calendrier hégirien</h3>
          <ol className="calendrier__months-list">
            {Object.entries(HIJRI_MONTHS_FR).map(([num, fr]) => {
              const n = Number(num);
              const isCurrentMonth = n === currentMonth;
              return (
                <li
                  key={n}
                  className={`calendrier__month-item ${isCurrentMonth ? 'calendrier__month-item--active' : ''}`}
                >
                  <span className="calendrier__month-num">
                    {String(n).padStart(2, '0')}
                  </span>
                  <span className="calendrier__month-ar" lang="ar" dir="rtl">
                    {HIJRI_MONTHS_AR[n]}
                  </span>
                  <span className="calendrier__month-fr">{fr}</span>
                  {isCurrentMonth && (
                    <span className="calendrier__month-current-badge">Mois actuel</span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
