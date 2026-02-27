'use client';

/**
 * SmoothScroller Provider - Inicializa Lenis y GSAP ScrollTrigger
 * Reemplaza el script inline de BaseLayout.astro
 */
import { useEffect } from 'react';

export default function SmoothScroller({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    let lenis: any;

    const init = async () => {
      const Lenis = (await import('lenis')).default;
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');

      // Registrar plugin de GSAP
      gsap.registerPlugin(ScrollTrigger);

      // Inicializar Lenis para smooth scrolling
      lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
      });

      // Sincronizar Lenis con GSAP ScrollTrigger
      lenis.on('scroll', ScrollTrigger.update);

      gsap.ticker.add((time: number) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);

      // Hacer Lenis accesible globalmente para otros scripts
      (window as any).lenis = lenis;

      // Manejar clicks en enlaces anchor (#)
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (this: HTMLAnchorElement, e: Event) {
          e.preventDefault();
          const href = this.getAttribute('href');
          if (!href) return;
          const target = document.querySelector(href);
          if (target) {
            lenis.scrollTo(target, {
              offset: -80, // Offset para el header fijo
              duration: 1.5,
            });
          }
        });
      });
    };

    init();

    return () => {
      if (lenis) {
        lenis.destroy();
      }
    };
  }, []);

  return <>{children}</>;
}
