'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  type PrayerTimings,
  type AladhanData,
  type PrayerKey,
  PRAYER_DISPLAY,
  PRAYER_KEYS,
  getCurrentPrayer,
  getNextPrayer,
  formatPrayerTime,
  formatCountdown,
  HIJRI_MONTHS_FR,
} from '@/lib/prayer-api';

gsap.registerPlugin(ScrollTrigger);

interface PrayerRowProps {
  prayerKey: PrayerKey;
  timeStr: string;
  isActive: boolean;
  isNext: boolean;
  index: number;
}

function PrayerRow({ prayerKey, timeStr, isActive, isNext, index }: PrayerRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const display = PRAYER_DISPLAY[prayerKey];

  useEffect(() => {
    if (!rowRef.current) return;

    // Hover expand animation
    const el = rowRef.current;
    const onEnter = () => {
      if (!isActive) {
        gsap.to(el, { paddingLeft: '2.5rem', duration: 0.3, ease: 'power2.out' });
        gsap.to(el.querySelector('.prayer-row__accent'), { scaleX: 1, duration: 0.3, ease: 'power2.out' });
      }
    };
    const onLeave = () => {
      if (!isActive) {
        gsap.to(el, { paddingLeft: '1.5rem', duration: 0.3, ease: 'power2.out' });
        gsap.to(el.querySelector('.prayer-row__accent'), { scaleX: 0, duration: 0.3, ease: 'power2.out' });
      }
    };

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [isActive]);

  return (
    <div
      ref={rowRef}
      className={`prayer-row ${isActive ? 'prayer-row--active' : ''} ${isNext ? 'prayer-row--next' : ''}`}
      style={{ '--row-index': index } as React.CSSProperties}
    >
      <div className="prayer-row__accent" />

      <div className="prayer-row__names">
        <span className="prayer-row__ar" lang="ar" dir="rtl">
          {display.ar}
        </span>
        <span className="prayer-row__fr">{display.fr}</span>
        <span className="prayer-row__label">{display.label}</span>
      </div>

      <div className="prayer-row__time">
        <span className="prayer-row__time-value">{formatPrayerTime(timeStr)}</span>
        {isNext && <span className="prayer-row__next-badge">Prochaine</span>}
        {isActive && (
          <span className="prayer-row__active-pulse" aria-label="Prière en cours" />
        )}
      </div>
    </div>
  );
}

interface PrayerTimesSectionProps {
  data?: AladhanData;
  timings?: PrayerTimings;
  error?: boolean;
}

export function PrayerTimesSection({ data, timings, error }: PrayerTimesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [currentPrayer, setCurrentPrayer] = useState<PrayerKey | null>(null);
  const [nextPrayer, setNextPrayer] = useState<PrayerKey | null>(null);
  const [countdown, setCountdown] = useState({ h: '--', m: '--', s: '--' });
  const [mounted, setMounted] = useState(false);

  const effectiveTimings = timings ?? data?.timings;

  useEffect(() => {
    setMounted(true);
    if (!effectiveTimings) return;

    const update = () => {
      setCurrentPrayer(getCurrentPrayer(effectiveTimings));
      const next = getNextPrayer(effectiveTimings);
      setNextPrayer(next.key);
      setCountdown(formatCountdown(next.secondsUntil));
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [effectiveTimings]);

  // ScrollTrigger animations
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header slides in from top
      gsap.from('.prayers__header', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: -40,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      });

      // Prayer rows slide from right with stagger
      gsap.from('.prayer-row', {
        scrollTrigger: {
          trigger: '.prayers__list',
          start: 'top 75%',
        },
        x: 80,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power3.out',
      });

      // Hijri date slides from left
      gsap.from('.prayers__hijri', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        delay: 0.2,
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const hijri = data?.date.hijri;
  const hijriStr = hijri
    ? `${hijri.day} ${HIJRI_MONTHS_FR[hijri.month.number] ?? hijri.month.ar} ${hijri.year} H`
    : null;

  return (
    <section ref={sectionRef} id="prieres" className="prayers">
      {/* Geometric accent top-right */}
      <div className="prayers__geo-accent" aria-hidden="true">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <polygon
            points="100,10 127,80 190,80 142,120 160,190 100,155 40,190 58,120 10,80 73,80"
            fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="0.8"
          />
        </svg>
      </div>

      <div className="prayers__container">
        {/* Header */}
        <header className="prayers__header">
          <div className="prayers__header-top">
            {hijriStr && (
              <p className="prayers__hijri" dir="ltr">{hijriStr}</p>
            )}
            <p className="prayers__city">Abidjan, Côte d&apos;Ivoire</p>
          </div>

          <div className="prayers__title-row">
            <h2 className="prayers__title">
              <span className="prayers__title-ar" lang="ar">أوقات الصلاة</span>
              <span className="prayers__title-fr">Horaires des Prières</span>
            </h2>

            {mounted && effectiveTimings && (
              <div className="prayers__live-countdown">
                <span className="prayers__live-dot" />
                <span className="prayers__live-label">
                  {nextPrayer ? `${PRAYER_DISPLAY[nextPrayer].fr} dans` : ''}
                </span>
                <span className="prayers__live-time">
                  {countdown.h}:{countdown.m}:{countdown.s}
                </span>
              </div>
            )}
          </div>
        </header>

        {/* Divider */}
        <div className="prayers__divider" />

        {/* Prayer list */}
        {error ? (
          <div className="prayers__error">
            <p>Les horaires seront disponibles dès la connexion rétablie.</p>
          </div>
        ) : (
          <div className="prayers__list" role="list">
            {PRAYER_KEYS.map((key, i) => (
              <PrayerRow
                key={key}
                prayerKey={key}
                timeStr={effectiveTimings?.[key] ?? '--:--'}
                isActive={mounted && currentPrayer === key}
                isNext={mounted && nextPrayer === key && currentPrayer !== key}
                index={i}
              />
            ))}
          </div>
        )}

        {/* Footer note */}
        <footer className="prayers__footer">
          <p className="prayers__method">
            Calcul selon la méthode de l&apos;ISNA · Coordonnées: 5.36°N, 4.01°W
          </p>
        </footer>
      </div>
    </section>
  );
}
