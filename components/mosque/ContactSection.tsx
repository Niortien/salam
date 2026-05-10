'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact__header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      });

      gsap.from('.contact__form-field', {
        scrollTrigger: { trigger: '.contact__form', start: 'top 80%' },
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power2.out',
        delay: 0.3,
      });

      gsap.from('.contact__aside', {
        scrollTrigger: { trigger: '.contact__aside', start: 'top 80%' },
        x: 60,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
        delay: 0.2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setStatus('sending');

    // Simulate submission (replace with actual endpoint)
    await new Promise((res) => setTimeout(res, 1200));
    setStatus('sent');
  };

  return (
    <section ref={sectionRef} id="contact" className="contact">
      <div className="contact__container">
        {/* Header */}
        <header className="contact__header">
          <p className="contact__eyebrow" lang="ar">تواصل معنا</p>
          <h2 className="contact__title">
            <span className="contact__title-line">Rejoindre</span>
            <span className="contact__title-line contact__title-line--italic">la communauté</span>
          </h2>
        </header>

        <div className="contact__body">
          {/* Form */}
          <div className="contact__form-wrap">
            {status === 'sent' ? (
              <div className="contact__success">
                <p className="contact__success-ar" lang="ar">جزاك الله خيرًا</p>
                <p className="contact__success-fr">
                  Votre message a été transmis. Nous reviendrons vers vous dans les plus brefs délais.
                </p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__form-field">
                  <label htmlFor="contact-name" className="contact__label">Votre nom</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="contact__input"
                    placeholder="Ibrahim Al-Amin"
                    required
                    autoComplete="name"
                  />
                </div>

                <div className="contact__form-field">
                  <label htmlFor="contact-email" className="contact__label">Adresse e-mail</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="contact__input"
                    placeholder="votre@email.com"
                    required
                    autoComplete="email"
                  />
                </div>

                <div className="contact__form-field">
                  <label htmlFor="contact-message" className="contact__label">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    className="contact__input contact__textarea"
                    placeholder="Votre question, votre demande, ou simplement un salam…"
                    required
                    rows={5}
                  />
                </div>

                <button
                  type="submit"
                  className="contact__submit"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <span className="contact__submit-loading">Envoi en cours…</span>
                  ) : (
                    <span>Envoyer le message</span>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Aside info */}
          <aside className="contact__aside">
            {/* Location */}
            <div className="contact__info-block">
              <h3 className="contact__info-label">Adresse</h3>
              <p className="contact__info-text">
                Mosquée Salam de Cocody Éphrata<br />
                Abidjan, Côte d&apos;Ivoire
              </p>
            </div>

            <div className="contact__info-block">
              <h3 className="contact__info-label">Prières quotidiennes</h3>
              <p className="contact__info-text">
                La mosquée ouvre ses portes à chaque heure de prière,
                du Fajr à l&apos;Isha.
              </p>
            </div>

            <div className="contact__info-block">
              <h3 className="contact__info-label">Vendredi</h3>
              <p className="contact__info-text">
                Khutbah & Prière du Jumu&apos;ah — 13h00
              </p>
            </div>

            {/* Donation — discreet */}
            <div className="contact__donation">
              <div className="contact__donation-separator" />
              <p className="contact__donation-text">
                Contribuer à l&apos;entretien et au développement de la Mosquée Salam.
              </p>
              <a
                href="#don"
                className="contact__donation-btn"
                onClick={(e) => e.preventDefault()}
              >
                <span className="contact__donation-ar" lang="ar">صدقة</span>
                Faire un don (Waqf)
              </a>
            </div>

            {/* Social links */}
            <div className="contact__social">
              <a href="#" className="contact__social-link" aria-label="YouTube" rel="noopener noreferrer">
                YouTube
              </a>
              <a href="#" className="contact__social-link" aria-label="Facebook" rel="noopener noreferrer">
                Facebook
              </a>
              <a href="#" className="contact__social-link" aria-label="WhatsApp" rel="noopener noreferrer">
                WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>

      {/* Footer signature */}
      <div className="contact__footer">
        <p className="contact__footer-ar" lang="ar">السلام عليكم ورحمة الله وبركاته</p>
        <p className="contact__footer-fr">
          Mosquée Salam · Cocody Éphrata · Abidjan
          <span className="contact__footer-year"> — {new Date().getFullYear()}</span>
        </p>
      </div>
    </section>
  );
}
