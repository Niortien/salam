'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Archive {
  id: string;
  title: string;
  titleAr: string;
  date: string;
  speaker: string;
  videoId: string;
}

const ARCHIVES: Archive[] = [
  {
    id: '1',
    title: "La patience dans l'épreuve",
    titleAr: 'الصبر في الشدة',
    date: '2 mai 2025',
    speaker: 'Imam Moussa Traoré',
    videoId: 'dQw4w9WgXcQ',
  },
  {
    id: '2',
    title: "Les droits du voisinage en Islam",
    titleAr: 'حقوق الجوار في الإسلام',
    date: '25 avril 2025',
    speaker: 'Imam Moussa Traoré',
    videoId: 'dQw4w9WgXcQ',
  },
  {
    id: '3',
    title: "Le Mois de Ramadan : spiritualité et discipline",
    titleAr: 'شهر رمضان: روحانية وانضباط',
    date: '18 avril 2025',
    speaker: 'Imam Moussa Traoré',
    videoId: 'dQw4w9WgXcQ',
  },
  {
    id: '4',
    title: "La famille : fondement de la société islamique",
    titleAr: 'الأسرة: أساس المجتمع الإسلامي',
    date: '11 avril 2025',
    speaker: 'Imam Moussa Traoré',
    videoId: 'dQw4w9WgXcQ',
  },
];

// Replace with actual YouTube Live stream ID when available
const LIVE_VIDEO_ID = 'jfKfPfyJRdk';
const IS_FRIDAY = new Date().getDay() === 5;
// Friday noon prayer is around 13:00 local time (GMT+0 for Abidjan)
const CURRENT_HOUR = new Date().getUTCHours(); // Abidjan is GMT+0
const IS_LIVE_TIME = IS_FRIDAY && CURRENT_HOUR >= 12 && CURRENT_HOUR < 14;

export function KhutbahSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeArchive, setActiveArchive] = useState<string | null>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.khutbah__header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      });

      gsap.from('.khutbah__player-wrap', {
        scrollTrigger: { trigger: '.khutbah__player-wrap', start: 'top 80%' },
        scale: 0.96,
        opacity: 0,
        duration: 1.2,
        ease: 'power2.out',
      });

      gsap.from('.khutbah__archive-item', {
        scrollTrigger: { trigger: '.khutbah__archives', start: 'top 80%' },
        x: -40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleArchiveSelect = (id: string, videoId: string) => {
    if (activeArchive === id) {
      setActiveArchive(null);
      return;
    }
    setActiveArchive(id);
    if (playerRef.current) {
      gsap.to(playerRef.current, {
        scale: 0.98,
        duration: 0.15,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut',
      });
    }
  };

  const currentVideoId = activeArchive
    ? ARCHIVES.find((a) => a.id === activeArchive)?.videoId ?? LIVE_VIDEO_ID
    : LIVE_VIDEO_ID;

  return (
    <section ref={sectionRef} id="khutbah" className="khutbah">
      <div className="khutbah__container">
        {/* Status badge */}
        <div className="khutbah__status">
          {IS_LIVE_TIME ? (
            <span className="khutbah__badge khutbah__badge--live">
              <span className="khutbah__live-dot" />
              En Direct
            </span>
          ) : (
            <span className="khutbah__badge khutbah__badge--replay">
              Rediffusion disponible
            </span>
          )}
        </div>

        {/* Header */}
        <header className="khutbah__header">
          <h2 className="khutbah__title">
            <span className="khutbah__title-ar" lang="ar">خطبة الجمعة</span>
            <span className="khutbah__title-fr">Sermon du Vendredi</span>
          </h2>
          <p className="khutbah__subtitle">
            Chaque vendredi · 13h00 · Mosquée Salam de Cocody Éphrata
          </p>
        </header>

        {/* Video player */}
        <div ref={playerRef} className="khutbah__player-wrap">
          <div className="khutbah__player-inner">
            <iframe
              className="khutbah__iframe"
              src={`https://www.youtube.com/embed/${currentVideoId}?rel=0&modestbranding=1${IS_LIVE_TIME && !activeArchive ? '&autoplay=1' : ''}`}
              title="Khutbah du vendredi — Mosquée Salam"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="khutbah__player-label">
            {activeArchive
              ? ARCHIVES.find((a) => a.id === activeArchive)?.title
              : IS_LIVE_TIME
              ? 'Diffusion en cours'
              : 'Dernier sermon'}
          </div>
        </div>

        {/* Archives */}
        <div className="khutbah__archives">
          <h3 className="khutbah__archives-title">Sermons précédents</h3>

          <div className="khutbah__archives-grid">
            {ARCHIVES.map((archive) => (
              <button
                key={archive.id}
                className={`khutbah__archive-item ${activeArchive === archive.id ? 'khutbah__archive-item--active' : ''}`}
                onClick={() => handleArchiveSelect(archive.id, archive.videoId)}
                aria-pressed={activeArchive === archive.id}
              >
                <div className="khutbah__archive-index">
                  {String(ARCHIVES.indexOf(archive) + 1).padStart(2, '0')}
                </div>
                <div className="khutbah__archive-content">
                  <p className="khutbah__archive-ar" lang="ar" dir="rtl">
                    {archive.titleAr}
                  </p>
                  <p className="khutbah__archive-fr">{archive.title}</p>
                  <p className="khutbah__archive-meta">
                    {archive.date} · {archive.speaker}
                  </p>
                </div>
                <div className="khutbah__archive-arrow">→</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
