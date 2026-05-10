'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type QuranVerse } from '@/lib/daily-data';

gsap.registerPlugin(ScrollTrigger);

interface VersetDuJourSectionProps {
  verse: QuranVerse;
}

export function VersetDuJourSection({ verse }: VersetDuJourSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.verset__eyebrow', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      });

      gsap.from('.verset__arabic', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' },
        y: 50,
        opacity: 0,
        duration: 1.2,
        delay: 0.15,
        ease: 'power3.out',
      });

      gsap.from('.verset__divider', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' },
        scaleX: 0,
        duration: 0.8,
        delay: 0.4,
        ease: 'power2.inOut',
      });

      gsap.from('.verset__french', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: 'power2.out',
      });

      gsap.from('.verset__reference', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 55%' },
        opacity: 0,
        duration: 0.8,
        delay: 0.7,
        ease: 'power2.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="verset" ref={sectionRef} className="verset">
      <div className="verset__container">
        <header className="verset__header">
          <span className="verset__eyebrow">
            <span className="verset__eyebrow-dot" />
            Verset du Jour
          </span>
        </header>

        <div className="verset__body">
          <p className="verset__arabic" lang="ar" dir="rtl">
            {verse.arabic}
          </p>

          <div className="verset__divider" />

          <blockquote className="verset__french">
            <p>{verse.french}</p>
          </blockquote>

          <footer className="verset__footer">
            <span className="verset__surah-ar" lang="ar" dir="rtl">
              {verse.surahAr}
            </span>
            <span className="verset__reference">
              {verse.surah} — {verse.reference}
            </span>
          </footer>
        </div>
      </div>
    </section>
  );
}
