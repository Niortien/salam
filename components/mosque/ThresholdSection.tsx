'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { GeometricSVG } from './GeometricSVG';
import {
  type PrayerTimings,
  type PrayerKey,
  PRAYER_DISPLAY,
  getNextPrayer,
  formatCountdown,
} from '@/lib/prayer-api';

// Split text into animatable spans
function SplitText({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, i) => (
        <span key={i} className="char" style={{ display: 'inline-block' }}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

function CountdownDigit({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);

  useEffect(() => {
    if (prev.current !== value && ref.current) {
      gsap.fromTo(
        ref.current,
        { y: -12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.25, ease: 'power2.out' }
      );
    }
    prev.current = value;
  }, [value]);

  return (
    <span ref={ref} className="threshold__digit">
      {value}
    </span>
  );
}

interface ThresholdSectionProps {
  timings?: PrayerTimings;
}

export function ThresholdSection({ timings }: ThresholdSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [countdown, setCountdown] = useState({ h: '--', m: '--', s: '--' });
  const [nextPrayerKey, setNextPrayerKey] = useState<PrayerKey | null>(null);
  const [mounted, setMounted] = useState(false);

  // Countdown timer
  useEffect(() => {
    setMounted(true);
    if (!timings) return;

    const update = () => {
      const next = getNextPrayer(timings);
      setNextPrayerKey(next.key);
      setCountdown(formatCountdown(next.secondsUntil));
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [timings]);

  // GSAP entry timeline
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // Reveal background
      tl.from('.threshold__bg', {
        opacity: 0,
        duration: 1.5,
        ease: 'power2.out',
      });

      // Arabic title chars stagger
      tl.from('.threshold__title-ar .char', {
        opacity: 0,
        y: 40,
        stagger: { each: 0.04, from: 'center' },
        duration: 1,
        ease: 'power3.out',
      }, 0.8);

      // French title
      tl.from('.threshold__title-fr', {
        opacity: 0,
        letterSpacing: '0.5em',
        duration: 1.2,
        ease: 'power2.out',
      }, 1.2);

      // Location
      tl.from('.threshold__location', {
        opacity: 0,
        y: 16,
        duration: 0.8,
        ease: 'power2.out',
      }, 1.8);

      // Divider line
      tl.from('.threshold__divider', {
        scaleX: 0,
        duration: 0.8,
        ease: 'power2.out',
        transformOrigin: 'center',
      }, 2);

      // Next prayer label
      tl.from('.threshold__next-label', {
        opacity: 0,
        y: 20,
        duration: 0.6,
      }, 2.2);

      // Countdown
      tl.from('.threshold__countdown', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'back.out(1.5)',
      }, 2.4);

      // Scroll indicator
      tl.from('.threshold__scroll', {
        opacity: 0,
        duration: 0.8,
      }, 2.8);

      // Scroll dot pulse loop
      gsap.to('.threshold__scroll-dot', {
        y: 24,
        repeat: -1,
        yoyo: true,
        duration: 1.4,
        ease: 'sine.inOut',
        delay: 3.2,
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nextDisplay = nextPrayerKey ? PRAYER_DISPLAY[nextPrayerKey] : null;

  return (
    <section ref={sectionRef} id="seuil" className="threshold">
      {/* Background texture */}
      <div className="threshold__bg" />

      {/* Geometric SVG background */}
      <div className="threshold__geo">
        <GeometricSVG id="threshold-geo" color="#F5F0E8" animate />
      </div>

      {/* Main content */}
      <div className="threshold__content">
        <header className="threshold__header">
          <h1 className="threshold__title-ar" lang="ar" dir="rtl">
            <SplitText text="مسجد السلام" />
          </h1>

          <p className="threshold__title-fr">
            MOSQUÉE SALAM
          </p>

          <p className="threshold__location">
            Cocody Éphrata &nbsp;·&nbsp; Abidjan, Côte d&apos;Ivoire
          </p>
        </header>

        <div className="threshold__divider" />

        {/* Next prayer countdown */}
        <div className="threshold__next">
          <p className="threshold__next-label">
            {nextDisplay ? (
              <>
                Prochaine prière &nbsp;
                <span className="threshold__next-name">{nextDisplay.fr}</span>
                <span className="threshold__next-ar" lang="ar" dir="rtl">
                  &nbsp;{nextDisplay.ar}
                </span>
              </>
            ) : (
              'Chargement des horaires…'
            )}
          </p>

          <div className="threshold__countdown" aria-live="polite" aria-label="Compte à rebours">
            <span className="threshold__countdown-group">
              <CountdownDigit value={mounted ? countdown.h[0] : '-'} />
              <CountdownDigit value={mounted ? countdown.h[1] : '-'} />
            </span>
            <span className="threshold__sep">:</span>
            <span className="threshold__countdown-group">
              <CountdownDigit value={mounted ? countdown.m[0] : '-'} />
              <CountdownDigit value={mounted ? countdown.m[1] : '-'} />
            </span>
            <span className="threshold__sep">:</span>
            <span className="threshold__countdown-group">
              <CountdownDigit value={mounted ? countdown.s[0] : '-'} />
              <CountdownDigit value={mounted ? countdown.s[1] : '-'} />
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="threshold__scroll" aria-hidden="true">
        <div className="threshold__scroll-track">
          <div className="threshold__scroll-dot" />
        </div>
        <span className="threshold__scroll-label">Entrer</span>
      </div>
    </section>
  );
}
