'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type ActivityCategory = 'all' | 'coran' | 'enfants' | 'etudes' | 'evenements';

interface Activity {
  id: string;
  title: string;
  titleAr: string;
  category: Exclude<ActivityCategory, 'all'>;
  days: string;
  time: string;
  description: string;
  accent?: boolean;
}

const ACTIVITIES: Activity[] = [
  {
    id: 'a1',
    title: "Cours de récitation du Coran",
    titleAr: "حلقة تلاوة القرآن الكريم",
    category: 'coran',
    days: 'Samedi & Dimanche',
    time: '08h00 — 10h30',
    description: "Apprentissage du Tajwid et mémorisation des sourates. Niveaux débutants, intermédiaires et avancés.",
    accent: true,
  },
  {
    id: 'a2',
    title: "École coranique pour enfants",
    titleAr: "مدرسة القرآن للأطفال",
    category: 'enfants',
    days: 'Mercredi & Samedi',
    time: '14h00 — 16h00',
    description: "Programme pédagogique complet pour les enfants de 5 à 15 ans : Coran, langue arabe et éducation islamique.",
  },
  {
    id: 'a3',
    title: "Cercle d'études islamiques",
    titleAr: "حلقة الدراسات الإسلامية",
    category: 'etudes',
    days: 'Lundi & Jeudi',
    time: '19h30 — 21h00',
    description: "Fiqh, Hadiths et Tafsir pour adultes. Étude approfondie des textes fondamentaux.",
    accent: true,
  },
  {
    id: 'a4',
    title: "Cours d'arabe littéral",
    titleAr: "دروس اللغة العربية الفصحى",
    category: 'etudes',
    days: 'Mardi & Vendredi',
    time: '17h00 — 18h30',
    description: "Apprentissage de la grammaire et du vocabulaire arabe pour mieux comprendre le Coran.",
  },
  {
    id: 'a5',
    title: "Conférence mensuelle",
    titleAr: "المحاضرة الشهرية",
    category: 'evenements',
    days: 'Premier dimanche du mois',
    time: '15h00 — 17h30',
    description: "Conférences thématiques ouvertes à toute la communauté. Intervenants invités de renom.",
    accent: true,
  },
  {
    id: 'a6',
    title: "Atelier femmes & famille",
    titleAr: "ورشة المرأة والأسرة",
    category: 'enfants',
    days: 'Dimanche',
    time: '10h00 — 12h00',
    description: "Espace dédié aux femmes : développement personnel, rôle de la femme en Islam, soutien communautaire.",
  },
  {
    id: 'a7',
    title: "Nuit du Vendredi — Qiyam",
    titleAr: "قيام ليلة الجمعة",
    category: 'evenements',
    days: 'Chaque vendredi soir',
    time: '22h30 — 00h30',
    description: "Prière nocturne collective, récitations et invocations. Un moment de ressourcement spirituel.",
    accent: true,
  },
];

const CATEGORIES: { key: ActivityCategory; label: string; labelAr: string }[] = [
  { key: 'all', label: 'Tout', labelAr: 'الكل' },
  { key: 'coran', label: 'Coran', labelAr: 'القرآن' },
  { key: 'enfants', label: 'Enfants', labelAr: 'أطفال' },
  { key: 'etudes', label: 'Études', labelAr: 'دراسات' },
  { key: 'evenements', label: 'Événements', labelAr: 'فعاليات' },
];

export function CommunitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<ActivityCategory>('all');

  const filtered = activeCategory === 'all'
    ? ACTIVITIES
    : ACTIVITIES.filter((a) => a.category === activeCategory);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.community__header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      });

      gsap.from('.community__filters', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        delay: 0.2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate items when filter changes
  useEffect(() => {
    if (!listRef.current) return;
    const items = listRef.current.querySelectorAll('.activity-item');

    gsap.fromTo(
      items,
      { opacity: 0, y: 30, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.08,
        duration: 0.5,
        ease: 'power2.out',
      }
    );
  }, [activeCategory]);

  const handleCategoryChange = (cat: ActivityCategory) => {
    if (cat === activeCategory) return;

    // Fade out first
    if (listRef.current) {
      const items = listRef.current.querySelectorAll('.activity-item');
      gsap.to(items, {
        opacity: 0,
        y: -20,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => setActiveCategory(cat),
      });
    } else {
      setActiveCategory(cat);
    }
  };

  return (
    <section ref={sectionRef} id="vie" className="community">
      <div className="community__container">
        {/* Header */}
        <header className="community__header">
          <h2 className="community__title">
            <span className="community__title-ar" lang="ar">حياة المسجد</span>
            <span className="community__title-fr">Vie de la Mosquée</span>
          </h2>
          <p className="community__subtitle">
            Cours, cercles d&apos;études, événements — une communauté vivante, ouverte à tous.
          </p>
        </header>

        {/* Category filters */}
        <nav className="community__filters" aria-label="Filtrer par catégorie">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              className={`community__filter-btn ${activeCategory === cat.key ? 'community__filter-btn--active' : ''}`}
              onClick={() => handleCategoryChange(cat.key)}
              aria-current={activeCategory === cat.key}
            >
              <span className="community__filter-fr">{cat.label}</span>
              <span className="community__filter-ar" lang="ar">{cat.labelAr}</span>
            </button>
          ))}
        </nav>

        {/* Activities — vertical timeline layout */}
        <div ref={listRef} className="community__list">
          {filtered.map((activity, i) => (
            <article
              key={activity.id}
              className={`activity-item ${activity.accent ? 'activity-item--accent' : ''} ${i % 2 === 1 ? 'activity-item--offset' : ''}`}
            >
              {/* Timeline connector */}
              <div className="activity-item__connector">
                <div className="activity-item__node" />
                {i < filtered.length - 1 && <div className="activity-item__line" />}
              </div>

              <div className="activity-item__body">
                {/* Category tag */}
                <span className="activity-item__tag">
                  {CATEGORIES.find((c) => c.key === activity.category)?.label}
                </span>

                {/* Arabic title */}
                <p className="activity-item__title-ar" lang="ar" dir="rtl">
                  {activity.titleAr}
                </p>

                {/* French title */}
                <h3 className="activity-item__title-fr">{activity.title}</h3>

                {/* Schedule */}
                <div className="activity-item__schedule">
                  <span className="activity-item__days">{activity.days}</span>
                  <span className="activity-item__sep">·</span>
                  <span className="activity-item__time">{activity.time}</span>
                </div>

                {/* Description */}
                <p className="activity-item__desc">{activity.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
