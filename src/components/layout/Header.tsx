'use client';

/**
 * Header/Navbar con navegacion fija
 * Incluye logo, links de navegacion, boton CTA y menu movil
 */
import { useEffect, useRef } from 'react';
import { NAV_LINKS } from '../../lib/constants';
import MobileMenu from './MobileMenu';

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const handleScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add('shadow-lg');
        header.classList.remove('bg-[var(--color-bg-dark)]/95');
        header.classList.add('bg-[var(--color-bg-dark)]');
      } else {
        header.classList.remove('shadow-lg');
        header.classList.remove('bg-[var(--color-bg-dark)]');
        header.classList.add('bg-[var(--color-bg-dark)]/95');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-bg-dark)]/95 backdrop-blur-md border-b border-white/5 transition-all duration-300"
    >
      <nav className="container-custom py-4 lg:py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center hover:opacity-80 transition-opacity duration-300"
          >
            <img
              src="/placeholders/Logo-ink.png"
              alt="VITA-INK Tattoo Studio"
              className="h-14 md:h-16 lg:h-20 w-auto"
            />
          </a>

          {/* Navegacion Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 hover:text-[var(--color-accent-gold)] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button Desktop */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              className="inline-block px-8 py-4 text-base font-semibold rounded-full transition-all duration-300 hover:-translate-y-1 active:translate-y-0 bg-[var(--color-accent-gold)] text-[var(--color-bg-dark)] hover:bg-[var(--color-accent-gold-hover)]"
            >
              Reservar
            </a>
          </div>

          {/* Menu Movil */}
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
