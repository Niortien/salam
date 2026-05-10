'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type Dhikr } from '@/lib/daily-data';

gsap.registerPlugin(ScrollTrigger);

interface ZikrDuJourSectionProps {
  dhikr: Dhikr;
}

export function ZikrDuJourSection({ dhikr }: ZikrDuJourSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.zikr__header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
      });

      gsap.from('.zikr__card', {
        scrollTrigger: { trigger: '.zikr__card', start: 'top 80%' },
        y: 60,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
      });

      gsap.from('.zikr__virtue', {
        scrollTrigger: { trigger: '.zikr__virtue', start: 'top 85%' },
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="zikr" ref={sectionRef} className="zikr">
      <div className="zikr__container">
        <header className="zikr__header">
          <h2 className="zikr__title">
            <span className="zikr__title-ar" lang="ar" dir="rtl">ذِكْر الْيَوْم</span>
            <span className="zikr__title-fr">Dhikr du Jour</span>
          </h2>
          <p className="zikr__subtitle">
            Le souvenir d'Allah apaise les cœurs
          </p>
        </header>

        <div className="zikr__card">
          <div className="zikr__rep-badge">{dhikr.repetition}</div>

          <p className="zikr__arabic" lang="ar" dir="rtl">
            {dhikr.arabic}
          </p>

          <p className="zikr__transliteration">{dhikr.transliteration}</p>

          <p className="zikr__french">{dhikr.french}</p>
        </div>

        <div className="zikr__virtue">
          <span className="zikr__virtue-icon">✦</span>
          <p className="zikr__virtue-text">{dhikr.virtue}</p>
        </div>
      </div>
    </section>
  );
}
