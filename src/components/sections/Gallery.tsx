/**
 * Gallery Section - "A Collection of Artistic Expression and Personal Stories"
 * Scroll horizontal con imágenes cinematográficas (landscape 16:9 / 21:9)
 * Usa ScrollTrigger pin para convertir scroll vertical en desplazamiento horizontal
 * En móvil: grid vertical simple sin ScrollTrigger para evitar overlap con otras secciones
 */
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

// 12 imágenes de galería con diferentes aspect ratios cinematográficos
// Calculamos widths explícitos para asegurar que el scrollWidth sea correcto
const GALLERY_IMAGES = Array.from({ length: 12 }, (_, i) => {
  const is16by9 = i % 2 === 0;
  // Para 400px de altura:
  // 16:9 = 711px ancho
  // 21:9 = 933px ancho
  return {
    id: i + 1,
    src: `/placeholders/gallery-${i + 1}.webp`,
    alt: `Tattoo work ${i + 1}`,
    aspectRatio: is16by9 ? '16/9' : '21/9',
    width: is16by9 ? 711 : 933, // widths para 400px altura
  };
});

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detectar si estamos en móvil (< 768px = md breakpoint)
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;
    let ScrollTrigger: any;

    // Esperar a que todas las imágenes carguen antes de medir
    const waitImagesLoaded = async (container: HTMLElement) => {
      const images = Array.from(container.querySelectorAll('img'));
      await Promise.all(
        images.map((img) => {
          if (img.complete) return Promise.resolve();
          return new Promise((resolve) => {
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
          });
        })
      );
    };

    const setupAnimation = async () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      // Importar y registrar ScrollTrigger ANTES de crear cualquier tween
      // (dinámico para evitar problemas SSR)
      try {
        const module = await import('gsap/ScrollTrigger');
        ScrollTrigger = module.ScrollTrigger ?? module.default;
        gsap.registerPlugin(ScrollTrigger);
      } catch {
        console.warn('[Gallery] ScrollTrigger initialization failed');
        return;
      }

      // En móvil solo fade-in del header, sin scroll horizontal
      if (isMobile) {
        if (cancelled) return;
        const ctx = gsap.context(() => {
          gsap.from('.gallery-header-animate', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          });
        }, section);
        cleanup = () => ctx.revert();
        return;
      }

      // Esperar a que las imágenes carguen (afectan el layout de la página)
      await waitImagesLoaded(track);
      if (cancelled) return;

      const ctx = gsap.context(() => {
        // Header fade-in
        gsap.from('.gallery-header-animate', {
          opacity: 0,
          y: 30,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });

        // Distancia total de scroll horizontal
        const getDistance = () => {
          const track = trackRef.current;
          if (!track) return 0;
          return Math.max(0, track.scrollWidth - window.innerWidth);
        };

        // Solo crear animación si hay contenido que scrollear
        if (getDistance() > 0) {
          gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              // 'top top': la sección ocupa el viewport completo al pinnear,
              // sin hueco arriba ni contenido sobrante que salte al despinear
              start: 'top top',
              // Distancia de scroll = distancia horizontal exacta (mapeo 1:1)
              end: () => `+=${getDistance()}`,
              scrub: 1,
              pin: true,
              pinSpacing: true, // previene doble scroll
              anticipatePin: 1, // evita el salto visual al momento de pinnear
              invalidateOnRefresh: true,
            },
          });
        }
      }, section);

      cleanup = () => ctx.revert();

      // Las imágenes ya cargadas pueden haber cambiado el layout: recalcular
      ScrollTrigger.refresh();
    };

    setupAnimation();

    // Recalcular en resize
    const handleResize = () => {
      ScrollTrigger?.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelled = true;
      window.removeEventListener('resize', handleResize);
      cleanup?.();
    };
  }, [isMobile]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      // En desktop la sección mide exactamente 100vh (contenido centrado) para que
      // el pin de ScrollTrigger no deje contenido sobrante que salte al despinear
      className="section-spacing bg-[var(--color-bg-light)] overflow-hidden md:py-0 md:min-h-screen md:h-screen md:flex md:flex-col md:justify-center"
    >
      {/* Header dentro del container */}
      <div className="container-custom">
        <div className="mb-12 lg:mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="gallery-header-animate text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-text-dark)] mb-6">
              GALERÍA
            </h2>
            <p className="gallery-header-animate text-lg md:text-xl text-[var(--color-text-dark)]/80">
              Una Colección de Expresión Artística e Historias Personales
            </p>
          </div>
        </div>
      </div>

      {/* Track de scroll - Horizontal en desktop, Grid vertical en móvil */}
      <div className="relative">
        <div
          ref={trackRef}
          className={
            isMobile
              ? 'grid grid-cols-1 gap-6 px-6'
              : 'gallery-track flex gap-6 md:gap-8 will-change-transform px-6 md:px-12 lg:px-16'
          }
        >
          {GALLERY_IMAGES.map((image) => (
            <div
              key={image.id}
              className={isMobile ? 'w-full' : 'flex-shrink-0'}
              style={isMobile ? {} : { width: `${image.width}px` }}
            >
              {/* Altura fija con width explícito para scroll horizontal en desktop */}
              <div
                className={
                  isMobile
                    ? 'relative w-full rounded-2xl overflow-hidden group'
                    : 'relative h-[280px] md:h-[350px] lg:h-[400px] rounded-2xl overflow-hidden group'
                }
                style={
                  isMobile ? { aspectRatio: image.aspectRatio } : { aspectRatio: image.aspectRatio }
                }
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading={isMobile ? 'lazy' : 'eager'}
                />
                {/* Overlay hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>

        {/* Indicador de scroll - solo en desktop */}
        {!isMobile && (
          <div className="mt-8 text-center text-sm text-[var(--color-text-dark)]/60 px-6">
            ↓ Scroll para explorar la galería →
          </div>
        )}
      </div>
    </section>
  );
}
