'use client';

/**
 * Footer Component
 * 3 secciones: Info + Navigation | Logo | Copyright
 */
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { CONTACT_INFO, SOCIAL_LINKS } from '../../lib/constants';

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;

    // Importar ScrollTrigger dinamicamente para evitar problemas SSR
    import('gsap/ScrollTrigger').then((module) => {
      const ScrollTrigger = module.default;
      gsap.registerPlugin(ScrollTrigger);
    }).catch(() => {
      console.warn('[Footer] ScrollTrigger initialization failed');
    });

    const ctx = gsap.context(() => {
      gsap.from('.footer-left', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });

      gsap.from('.footer-link-list', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.2,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });

      gsap.from('.footer-logo-wrapper', {
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.footer-logo-wrapper',
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      gsap.from('.footer-bottom', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        scrollTrigger: {
          trigger: '.footer-bottom',
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="footer-component bg-[var(--color-bg-dark)] text-[var(--color-text-primary)]">
      <div className="container-custom py-16 md:py-20 lg:py-24">
        {/* Seccion 1: Info + Navigation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-12">
          {/* Left: Contact Info + Social Links */}
          <div className="footer-left space-y-8">
            {/* Contact Info */}
            <div className="footer-details space-y-4">
              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-1">Direccion:</p>
                <p className="text-sm text-[var(--color-text-primary)]">{CONTACT_INFO.address}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-1">Contacto:</p>
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="text-sm text-[var(--color-accent-gold)] hover:text-[var(--color-accent-gold-hover)] transition-colors block"
                >
                  {CONTACT_INFO.phone}
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-sm text-[var(--color-accent-gold)] hover:text-[var(--color-accent-gold-hover)] transition-colors block"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border-2 border-[var(--color-accent-gold)] text-[var(--color-accent-gold)] hover:bg-[var(--color-accent-gold)] hover:text-[var(--color-bg-dark)] transition-all duration-300 flex items-center justify-center"
                >
                  <span className="text-xs font-bold">{social.icon.charAt(0).toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Navigation Links (2 columns) */}
          <div className="grid grid-cols-2 gap-8">
            {/* Column 1 */}
            <div className="footer-link-list flex flex-col gap-3">
              <a href="#home" className="footer-link text-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold)] transition-colors">
                Inicio
              </a>
              <a href="#about-us" className="footer-link text-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold)] transition-colors">
                Nosotros
              </a>
              <a href="#offerings" className="footer-link text-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold)] transition-colors">
                Nuestros Servicios
              </a>
              <a href="#artists" className="footer-link text-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold)] transition-colors">
                Artistas
              </a>
            </div>

            {/* Column 2 */}
            <div className="footer-link-list flex flex-col gap-3">
              <a href="#gallery" className="footer-link text-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold)] transition-colors">
                Galeria
              </a>
              <a href="#testimonials" className="footer-link text-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold)] transition-colors">
                Testimonios
              </a>
              <a href="#contact" className="footer-link text-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent-gold)] transition-colors">
                Contactanos
              </a>
            </div>
          </div>
        </div>

        {/* Seccion 2: Logo grande centrado */}
        <div className="footer-logo-wrapper py-12 text-center">
          <div className="inline-block">
            <img
              src="/placeholders/Logo-ink.png"
              alt="VITA-INK Tattoo Studio"
              className="h-20 sm:h-24 md:h-32 lg:h-40 w-auto mx-auto"
            />
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[var(--color-text-primary)]/20 my-8"></div>

        {/* Seccion 3: Copyright + Legal Links */}
        <div className="footer-bottom flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="footer-credit text-sm text-[var(--color-text-secondary)]">
            &copy; 2025 Estudio de Tatuajes. Todos los derechos reservados.
          </div>

          <div className="footer-legal-links flex gap-6">
            <a
              href="/styleguide"
              className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-gold)] transition-colors"
            >
              Guia de Estilo
            </a>
            <a
              href="/changelog"
              className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-gold)] transition-colors"
            >
              Cambios
            </a>
            <a
              href="/license"
              className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-gold)] transition-colors"
            >
              Licencia
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
