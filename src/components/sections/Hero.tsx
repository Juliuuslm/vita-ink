/**
 * Hero Section con columnas de imágenes con Infinite Vertical Marquee
 * Efecto automático sin vinculación al scroll - VITA-INK Tattoo Studio
 */
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { AURORA33_URL } from '../../lib/constants';

// Cuántas veces se repite la lista de 4 imágenes por columna en el DOM.
// Necesita cubrir min-h-screen con margen incluso en mobile (columnas angostas
// = imágenes cortas = "período" del loop chico): con 4 copias sobra en
// cualquier viewport realista.
const HERO_LIST_COPIES = 4;

// Configuración de columnas de imágenes (4 imágenes por columna)
// direction: 1 = hacia abajo, -1 = hacia arriba (alternadas para el efecto marquee)
const COLUMNS = [
  {
    id: 1,
    duration: 20, // Duración en segundos (velocidad del marquee)
    direction: -1,
    images: ['hero-col-1a', 'hero-col-1b', 'hero-col-1c', 'hero-col-1d'],
  },
  {
    id: 2,
    duration: 25, // Velocidad diferente
    direction: 1,
    images: ['hero-col-2a', 'hero-col-2b', 'hero-col-2c', 'hero-col-2d'],
  },
  {
    id: 3,
    duration: 20,
    direction: -1,
    images: ['hero-col-3a', 'hero-col-3b', 'hero-col-3c', 'hero-col-3d'],
  },
  {
    id: 4,
    duration: 25,
    direction: 1,
    images: ['hero-col-4a', 'hero-col-4b', 'hero-col-4c', 'hero-col-4d'],
  },
  {
    id: 5,
    duration: 20,
    direction: -1,
    images: ['hero-col-5a', 'hero-col-5b', 'hero-col-5c', 'hero-col-5d'],
  },
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    // NO esperamos a que carguen las imágenes: los wrappers tienen aspect-[3/4]
    // fijo así que el layout (scrollHeight) es correcto desde el primer render.
    // Esperar imágenes lazy fuera de viewport bloquearía la animación para siempre.
    const setupAnimations = async () => {
      // Un frame para asegurar que el layout está pintado
      await new Promise((resolve) => requestAnimationFrame(resolve));

      const ctx = gsap.context(() => {
        // Animación de fade-in para el contenido central
        gsap.from(contentRef.current, {
          opacity: 0,
          y: 50,
          duration: 1,
          delay: 0.3,
          ease: 'power3.out',
        });

        // Animación del overlay
        gsap.from(overlayRef.current, {
          opacity: 0,
          duration: 1,
          ease: 'power2.out',
        });

        // Crear animación de marquee infinito para cada columna
        COLUMNS.forEach((column) => {
          const columnElement = document.querySelector(
            `[data-column="${column.id}"]`
          );

          if (columnElement) {
            // Período del loop = distancia exacta entre el inicio de la lista 1 y
            // el inicio de la lista 2 (medido en el DOM, no calculado a mano:
            // así es correcto sin importar gap/breakpoint/redondeos de subpíxel).
            const firstItem = columnElement.querySelector('[data-list="first"]');
            const secondItem = columnElement.querySelector('[data-list="second"]');
            if (!firstItem || !secondItem) return;
            const period =
              secondItem.getBoundingClientRect().top -
              firstItem.getBoundingClientRect().top;

            // El DOM de la columna solo tiene contenido HACIA ABAJO del origen
            // (varias copias apiladas desde y=0 hasta totalHeight) — no existe
            // nada en coordenadas negativas por encima. Si `y` llega a ser
            // positivo en algún momento, la ventana visible necesita mostrar
            // contenido "por encima del origen" que no existe: espacio negro
            // creciente hasta el salto. Por eso `y` debe quedarse SIEMPRE en
            // [-period, 0], sin importar la dirección visual:
            // - direction -1 (sube): arranca en 0, anima hacia -period.
            // - direction  1 (baja): arranca en -period, anima de vuelta a 0
            //   (mismo tramo [-period, 0], recorrido al revés en el tiempo).
            gsap.set(columnElement, { y: column.direction === -1 ? 0 : -period });

            // Marquee infinito seamless: tween relativo de un período completo,
            // con wrap en [-period, 0) para que el loop no tenga discontinuidades.
            const wrap = gsap.utils.wrap(-period, 0);

            gsap.to(columnElement, {
              y: column.direction === -1 ? `-=${period}` : `+=${period}`,
              duration: column.duration,
              ease: 'none',
              repeat: -1,
              modifiers: {
                y: gsap.utils.unitize(wrap),
              },
            });
          }
        });
      }, heroRef);

      return ctx;
    };

    let ctx: gsap.Context | null = null;

    setupAnimations().then((context) => {
      ctx = context;
    });

    // Manejar cambios de orientación y resize en móvil
    const handleResize = () => {
      if (ctx) {
        ctx.revert();
      }
      setupAnimations().then((context) => {
        ctx = context;
      });
    };

    // Debounce para evitar múltiples recalculaciones
    let resizeTimeout: NodeJS.Timeout;
    const debouncedResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(handleResize, 300);
    };

    window.addEventListener('resize', debouncedResize);
    window.addEventListener('orientationchange', debouncedResize);

    return () => {
      if (ctx) ctx.revert();
      window.removeEventListener('resize', debouncedResize);
      window.removeEventListener('orientationchange', debouncedResize);
      clearTimeout(resizeTimeout);
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12 md:pb-16"
    >
      {/* Overlay oscuro sobre las imágenes */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90 z-10"
      />

      {/* Contenedor de columnas con overflow hidden */}
      <div className="absolute inset-0 flex gap-3 sm:gap-4 overflow-hidden">
        {COLUMNS.map((column) => (
          <div
            key={column.id}
            data-column={column.id}
            className="flex-1 flex flex-col gap-3 sm:gap-4 will-change-transform"
          >
            {/* La lista se repite HERO_LIST_COPIES veces para el loop infinito.
                En mobile hay 5 columnas angostas con imágenes cortas, así que
                el "período" (altura de una lista) puede ser más chico que la
                pantalla (min-h-screen) — con pocas copias el wrap dejaba ver
                fondo negro al llegar al borde del ciclo. Solo las primeras dos
                copias necesitan el data-list "first"/"second" (el cálculo del
                período mide la distancia entre ellas); el resto es relleno. */}
            {Array.from({ length: HERO_LIST_COPIES }).map((_, copyIndex) =>
              column.images.map((img, index) => (
                <div
                  key={`${img}-copy${copyIndex}`}
                  data-list={
                    copyIndex === 0 ? 'first' : copyIndex === 1 ? 'second' : undefined
                  }
                  className="relative w-full aspect-[3/4] flex-shrink-0"
                >
                  <div className="absolute inset-0 bg-gray-800 rounded-lg overflow-hidden">
                    <img
                      src={`/placeholders/${img}.webp`}
                      alt={`Hero image ${img}`}
                      className="w-full h-full object-cover"
                      loading={copyIndex === 0 && index === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        ))}
      </div>

      {/* Contenido central */}
      <div
        ref={contentRef}
        className="relative z-20 container-custom text-center"
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-snug lg:leading-tight">
          Cada tatuaje debe
          <br />
          <span className="text-[var(--color-accent-gold)]">
            significar algo.
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-10">
          En nuestro estudio creamos diseños personalizados que reflejan tu
          individualidad, garantizando una experiencia segura y cómoda con
          nuestros talentosos artistas.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={AURORA33_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[var(--color-accent-gold)] text-[var(--color-bg-dark)] px-8 py-4 rounded-full font-semibold hover:bg-[var(--color-accent-gold-hover)] transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto text-center"
          >
            ¡Estoy Listo/a!
          </a>
          <a
            href="#gallery"
            className="inline-block bg-white text-[var(--color-bg-dark)] px-8 py-4 rounded-full font-semibold hover:bg-[var(--color-accent-gold)] transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto text-center"
          >
            Ver Trabajos
          </a>
        </div>
      </div>
    </section>
  );
}
