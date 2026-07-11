/**
 * Services Section - Servicios ofrecidos con layout alternado
 * 4 servicios con fondos y orden de imagen/texto alternados
 */
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { AURORA33_URL } from '../../lib/constants';

interface ServiceImage {
  src: string;
  // object-position CSS: dónde está el tatuaje dentro de la foto, para que
  // el crop del contenedor no lo deje fuera de encuadre. Default: 'center'.
  position?: string;
}

interface Service {
  id: string;
  title: string;
  description: string;
  cta: string;
  // [imagen principal, decorativa 1, decorativa 2]. En servicios con
  // carousel: true, las 3 rotan por tiempo y son seleccionables a mano.
  images: [ServiceImage, ServiceImage, ServiceImage];
  carousel: boolean;
  bgColor: 'light' | 'dark';
  reverseLayout: boolean; // true = imagen izq, false = imagen der
}

const SERVICES: Service[] = [
  {
    id: 'temporary',
    title: 'Tatuajes Temporales',
    description: 'Los tatuajes temporales son una excelente forma de experimentar con el arte corporal sin comprometerte a nada permanente. Ideales para eventos especiales, cambios de estilo a corto plazo o para probar diseños antes de tatuarte definitivamente.',
    cta: 'Pruébalo',
    images: [
      { src: '/placeholders/service-temporary.webp' },
      { src: '/placeholders/service-temporary-deco-1.webp' },
      { src: '/placeholders/service-temporary-deco-2.webp' },
    ],
    carousel: true,
    bgColor: 'light',
    reverseLayout: false, // texto izq, imagen der
  },
  {
    id: 'minimal',
    title: 'Tatuajes Minimalistas',
    description: 'Los tatuajes minimalistas se enfocan en la simplicidad y elegancia. Usan líneas limpias, símbolos pequeños y detalles sutiles para crear diseños atemporales que son perfectos para quienes prefieren un look más discreto.',
    cta: 'Empecemos Simple',
    images: [
      // Tatuajes minimalistas por naturaleza pequeños dentro de la foto:
      // centramos el crop justo en la tinta, no en el retrato.
      { src: '/placeholders/service-minimal.webp', position: '54% 38%' },
      { src: '/placeholders/service-minimal-deco-1.webp', position: '51% 47%' },
      { src: '/placeholders/service-minimal-deco-2.webp', position: '45% 49%' },
    ],
    carousel: true,
    bgColor: 'dark',
    reverseLayout: true, // imagen izq, texto der
  },
  {
    id: 'lettering',
    title: 'Tatuajes de Lettering',
    description: 'Los tatuajes de lettering presentan palabras significativas, nombres o frases expresadas a través de tipografías personalizadas y creativas. Una forma poderosa de llevar un mensaje, emoción o historia personal contigo.',
    cta: 'Diseña el Tuyo',
    images: [
      { src: '/placeholders/service-lettering.webp' },
      { src: '/placeholders/service-lettering-deco-1.webp' },
      { src: '/placeholders/service-lettering-deco-2.webp' },
    ],
    carousel: true,
    bgColor: 'light',
    reverseLayout: false, // texto izq, imagen der
  },
  {
    id: 'full-coverage',
    title: 'Cobertura Completa',
    description: 'Los tatuajes de cobertura completa son obras de arte a gran escala que ocupan áreas significativas del cuerpo. Estos diseños completos cuentan historias enteras y representan la cúspide del arte del tatuaje.',
    cta: 'A lo Grande',
    images: [
      { src: '/placeholders/service-full.webp' },
      { src: '/placeholders/service-full-deco-1.webp' },
      { src: '/placeholders/service-full-deco-2.webp' },
    ],
    carousel: true,
    bgColor: 'dark',
    reverseLayout: true, // imagen izq, texto der
  },
];

const AUTOPLAY_MS = 4000;

function ServiceCard({ service }: { service: Service }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoplay = () => {
    if (!service.carousel) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % service.images.length);
    }, AUTOPLAY_MS);
  };

  useEffect(() => {
    startAutoplay();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelect = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
    startAutoplay(); // reinicia el timer para no saltar justo tras la elección manual
  };

  return (
    <section
      data-service={service.id}
      className={`section-spacing ${
        service.id !== 'full-coverage' ? 'pb-[15vh]' : ''
      } ${
        service.bgColor === 'light'
          ? 'bg-[var(--color-bg-light)]'
          : 'bg-[var(--color-bg-dark)]'
      }`}
    >
      <div className="container-custom">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
            service.reverseLayout ? 'lg:flex-row-reverse' : ''
          }`}
        >
          {/* Contenido de texto */}
          <div
            className={`service-content ${
              service.reverseLayout ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <div className="max-w-xl">
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-6 ${
                  service.bgColor === 'light'
                    ? 'text-[var(--color-text-dark)]'
                    : 'text-white'
                }`}
              >
                {service.title}
              </h2>

              <p
                className={`text-base md:text-lg mb-8 leading-relaxed ${
                  service.bgColor === 'light'
                    ? 'text-[var(--color-text-dark)]/80'
                    : 'text-white/80'
                }`}
              >
                {service.description}
              </p>

              <div className="mb-8">
                <a
                  href={AURORA33_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-block px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:-translate-y-1 ${
                    service.bgColor === 'light'
                      ? 'bg-[var(--color-accent-gold)] text-[var(--color-bg-dark)] hover:bg-[var(--color-accent-gold-hover)]'
                      : 'bg-white text-[var(--color-bg-dark)] hover:bg-[var(--color-accent-gold)]'
                  }`}
                >
                  {service.cta}
                </a>
              </div>

              {/* Miniaturas: en servicios carousel son seleccionables */}
              <div className="flex gap-4 justify-start">
                {service.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    disabled={!service.carousel}
                    aria-label={`Ver imagen ${idx + 1} de ${service.title}`}
                    aria-pressed={service.carousel ? idx === activeIndex : undefined}
                    className={`relative w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] rounded-lg overflow-hidden ${
                      service.carousel ? 'cursor-pointer' : 'cursor-default'
                    } ${
                      service.carousel && idx === activeIndex
                        ? 'ring-2 ring-offset-2 ring-offset-transparent ring-[var(--color-accent-gold)]'
                        : ''
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={`${service.title} detalle ${idx + 1}`}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      style={{ objectPosition: img.position ?? 'center' }}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Imagen principal: contenedor de aspect-ratio fijo (vertical, recorta
              menos las fotos retrato), las imágenes se apilan en la misma celda
              de grid y hacen crossfade por opacity (sin layout shift) */}
          <div
            className={`service-main-image ${
              service.reverseLayout ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden grid">
              {service.images.map((img, idx) => (
                <img
                  key={img.src}
                  src={img.src}
                  alt={service.title}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className="[grid-area:1/1] w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  style={{
                    objectPosition: img.position ?? 'center',
                    opacity: idx === activeIndex ? 1 : 0,
                    transition: 'opacity 0.7s ease-in-out',
                    pointerEvents: idx === activeIndex ? 'auto' : 'none',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!servicesRef.current) return;

    // Importar ScrollTrigger dinámicamente para evitar problemas SSR
    import('gsap/ScrollTrigger').then((module) => {
      const ScrollTrigger = module.default;
      gsap.registerPlugin(ScrollTrigger);
    }).catch(() => {
      console.warn('[Services] ScrollTrigger initialization failed');
    });

    const ctx = gsap.context(() => {
      // Animación para cada servicio
      SERVICES.forEach((service) => {
        const serviceElement = document.querySelector(`[data-service="${service.id}"]`);

        if (serviceElement) {
          // Animar contenido de texto
          gsap.from(serviceElement.querySelector('.service-content'), {
            opacity: 0,
            x: service.reverseLayout ? 50 : -50,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: serviceElement,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          });

          // Animar imagen principal
          gsap.from(serviceElement.querySelector('.service-main-image'), {
            opacity: 0,
            x: service.reverseLayout ? -50 : 50,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: serviceElement,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          });
        }
      });
    }, servicesRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="offerings" ref={servicesRef}>
      {SERVICES.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
}
