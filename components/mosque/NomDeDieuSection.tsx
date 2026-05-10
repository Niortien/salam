'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type AsmaAllah } from '@/lib/daily-data';

gsap.registerPlugin(ScrollTrigger);

interface NomDeDieuSectionProps {
  asma: AsmaAllah;
}

export function NomDeDieuSection({ asma }: NomDeDieuSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.asma__header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
      });

      gsap.from('.asma__number', {
        scrollTrigger: { trigger: '.asma__display', start: 'top 80%' },
        opacity: 0,
        scale: 0.85,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.asma__arabic', {
        scrollTrigger: { trigger: '.asma__display', start: 'top 75%' },
        y: 40,
        opacity: 0,
        duration: 1.2,
        delay: 0.1,
        ease: 'power3.out',
      });

      gsap.from('.asma__transliteration, .asma__french', {
        scrollTrigger: { trigger: '.asma__display', start: 'top 70%' },
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        stagger: 0.12,
        ease: 'power2.out',
      });

      gsap.from('.asma__note', {
        scrollTrigger: { trigger: '.asma__note', start: 'top 85%' },
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="asma" ref={sectionRef} className="asma">
      <div className="asma__container">
        <header className="asma__header">
          <h2 className="asma__title">
            <span className="asma__title-ar" lang="ar" dir="rtl">أَسْمَاءُ اللَّهِ الْحُسْنَىٰ</span>
            <span className="asma__title-fr">Nom de Dieu du Jour</span>
          </h2>
          <p className="asma__subtitle">
            Parmi les 99 noms d'Allah, méditez-en un chaque jour
          </p>
        </header>

        <div className="asma__display">
          <div className="asma__number">
            {String(asma.number).padStart(2, '0')}
          </div>

          <p className="asma__arabic" lang="ar" dir="rtl">
            {asma.arabic}
          </p>

          <p className="asma__transliteration">{asma.transliteration}</p>

          <p className="asma__french">{asma.french}</p>
        </div>

        <p className="asma__note">
          <span lang="ar" dir="rtl">وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا</span>
          <br />
          <em>« Allah possède les plus beaux noms. Invoquez-Le donc par ces noms. »</em>
          <cite>Al-A'raf — 7:180</cite>
        </p>
      </div>
    </section>
  );
}
