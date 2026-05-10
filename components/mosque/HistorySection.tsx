'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GeometricSVG } from './GeometricSVG';

gsap.registerPlugin(ScrollTrigger);

const STORY_CHAPTERS = [
  {
    id: 'fondation',
    number: '01',
    titleAr: 'البداية',
    titleFr: 'Les Origines',
    text: `Au cœur de Cocody Éphrata, quartier tissé de contrastes et d'espoir, la Mosquée Salam est née d'une conviction simple : que la foi unit ce que le monde sépare. Fondée par des familles de la communauté, elle s'est construite pierre par pierre, don par don.`,
  },
  {
    id: 'architecture',
    number: '02',
    titleAr: 'المكان',
    titleFr: "L'Espace Sacré",
    text: `Son architecture allie sobriété et profondeur. Pas d'ornements superflus. La lumière elle-même devient un langage — elle entre par des ouvertures calculées, glisse sur les murs blancs, crée des heures différentes selon le moment de la journée. Entrer ici, c'est traverser un seuil.`,
  },
  {
    id: 'communaute',
    number: '03',
    titleAr: 'الجماعة',
    titleFr: 'La Communauté',
    text: `Cinq fois par jour, des voix se rejoignent. Des hommes, des femmes, des enfants — commerçants, étudiants, enseignants — trouvent ici un espace commun qui transcende les origines. La Mosquée Salam est le lieu où Abidjan devient une seule voix qui s'élève.`,
  },
  {
    id: 'valeurs',
    number: '04',
    titleAr: 'القيم',
    titleFr: 'Nos Valeurs',
    text: `Connaître. Agir. Être. Notre engagement dépasse les murs de la mosquée — il s'étend à l'éducation des enfants, au soutien des familles, à l'ouverture vers tous ceux qui cherchent. L'Islam, ici, est une invitation permanente à la réflexion et au service.`,
  },
];

export function HistorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Intro headline
      gsap.from('.history__intro-title', {
        scrollTrigger: {
          trigger: '.history__intro',
          start: 'top 75%',
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
      });

      gsap.from('.history__intro-text', {
        scrollTrigger: {
          trigger: '.history__intro',
          start: 'top 70%',
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
        delay: 0.3,
      });

      // Each chapter reveals on scroll
      STORY_CHAPTERS.forEach((chapter) => {
        const el = document.querySelector(`[data-chapter="${chapter.id}"]`);
        if (!el) return;

        gsap.from(el.querySelector('.history__chapter-number'), {
          scrollTrigger: { trigger: el, start: 'top 80%' },
          x: -60,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
        });

        gsap.from(el.querySelector('.history__chapter-title'), {
          scrollTrigger: { trigger: el, start: 'top 75%' },
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power2.out',
          delay: 0.15,
        });

        gsap.from(el.querySelector('.history__chapter-text'), {
          scrollTrigger: { trigger: el, start: 'top 75%' },
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: 'power2.out',
          delay: 0.3,
        });

        // The decorative line grows
        gsap.from(el.querySelector('.history__chapter-line'), {
          scrollTrigger: { trigger: el, start: 'top 80%' },
          scaleY: 0,
          transformOrigin: 'top center',
          duration: 1.2,
          ease: 'power2.out',
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="histoire" className="history">
      {/* Background geometric */}
      <div className="history__geo-bg" aria-hidden="true">
        <GeometricSVG id="history-geo" color="#0D0D0D" animate={false} />
      </div>

      <div className="history__container">
        {/* Intro */}
        <div className="history__intro">
          <p className="history__intro-eyebrow" lang="ar">عن المسجد</p>
          <h2 className="history__intro-title">
            Une histoire qui<br />
            <em>se vit encore</em>
          </h2>
          <p className="history__intro-text">
            Mosquée Salam n&apos;est pas un monument. C&apos;est un mouvement.
            Depuis Cocody Éphrata, elle rayonne sur Abidjan.
          </p>
        </div>

        {/* Chapter timeline */}
        <div className="history__chapters">
          {STORY_CHAPTERS.map((chapter, i) => (
            <article
              key={chapter.id}
              data-chapter={chapter.id}
              className={`history__chapter ${i % 2 === 1 ? 'history__chapter--right' : ''}`}
            >
              <div className="history__chapter-line" />

              <div className="history__chapter-inner">
                <span className="history__chapter-number">{chapter.number}</span>

                <div className="history__chapter-content">
                  <p className="history__chapter-title-ar" lang="ar" dir="rtl">
                    {chapter.titleAr}
                  </p>
                  <h3 className="history__chapter-title">{chapter.titleFr}</h3>
                  <p className="history__chapter-text">{chapter.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Closing statement */}
        <div className="history__closing">
          <blockquote className="history__quote" lang="ar" dir="rtl">
            وَإِنَّ هَٰذِهِ أُمَّتُكُمْ أُمَّةً وَاحِدَةً
          </blockquote>
          <p className="history__quote-translation">
            &ldquo;Votre communauté est une communauté unique.&rdquo;
            <cite>Sourate Al-Anbiya, 92</cite>
          </p>
        </div>
      </div>
    </section>
  );
}
