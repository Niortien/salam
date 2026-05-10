'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { id: 'seuil',      label: 'Seuil',      labelAr: 'المدخل' },
  { id: 'prieres',    label: 'Prières',    labelAr: 'الصلاة' },
  { id: 'verset',     label: 'Verset',     labelAr: 'الآية' },
  { id: 'zikr',       label: 'Dhikr',      labelAr: 'الذكر' },
  { id: 'asma',       label: 'Nom de Dieu', labelAr: 'الاسم' },
  { id: 'calendrier', label: 'Calendrier', labelAr: 'التقويم' },
  { id: 'khutbah',    label: 'Khutbah',    labelAr: 'الخطبة' },
  { id: 'vie',        label: 'Vie',        labelAr: 'الحياة' },
  { id: 'histoire',   label: 'Histoire',   labelAr: 'التاريخ' },
  { id: 'contact',    label: 'Contact',    labelAr: 'تواصل' },
];

export function NavigationDots() {
  const navRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState<string>('seuil');
  const [visible, setVisible] = useState(false);
  const [tooltipSection, setTooltipSection] = useState<string | null>(null);

  useEffect(() => {
    // Show nav only after user scrolls past threshold
    const showTrigger = ScrollTrigger.create({
      trigger: '#prieres',
      start: 'top 60%',
      onEnter: () => setVisible(true),
      onLeaveBack: () => setVisible(false),
    });

    // Track active section
    const triggers = NAV_ITEMS.map((item) => {
      const el = document.getElementById(item.id);
      if (!el) return null;

      return ScrollTrigger.create({
        trigger: el,
        start: 'top 50%',
        end: 'bottom 50%',
        onEnter: () => setActiveSection(item.id),
        onEnterBack: () => setActiveSection(item.id),
      });
    }).filter(Boolean);

    return () => {
      showTrigger.kill();
      triggers.forEach((t) => t?.kill());
    };
  }, []);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.to(navRef.current, {
      opacity: visible ? 1 : 0,
      x: visible ? 0 : 20,
      duration: 0.4,
      ease: 'power2.out',
    });
  }, [visible]);

  const handleDotClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      ref={navRef}
      className="nav-dots"
      style={{ opacity: 0 }}
      aria-label="Navigation sections"
    >
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          className={`nav-dots__dot ${activeSection === item.id ? 'nav-dots__dot--active' : ''}`}
          onClick={() => handleDotClick(item.id)}
          onMouseEnter={() => setTooltipSection(item.id)}
          onMouseLeave={() => setTooltipSection(null)}
          aria-label={item.label}
          aria-current={activeSection === item.id}
        >
          <span className="nav-dots__pip" />
          {tooltipSection === item.id && (
            <span className="nav-dots__tooltip">
              <span className="nav-dots__tooltip-fr">{item.label}</span>
              <span className="nav-dots__tooltip-ar" lang="ar">{item.labelAr}</span>
            </span>
          )}
        </button>
      ))}
    </nav>
  );
}
