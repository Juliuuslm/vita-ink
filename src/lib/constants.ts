/**
 * Constantes del proyecto VITA-INK Tattoo Studio
 * Basado en el diseño original de Soulmark
 */

// Colores del diseño (basados en el análisis del fetch)
export const COLORS = {
  background: {
    dark: '#0a0a0a',      // Negro intenso principal
    light: '#e8f5e8',     // Verde menta pastel claro
    white: '#ffffff',
  },
  text: {
    primary: '#ffffff',   // Texto principal (sobre fondo oscuro)
    secondary: '#d1d1d1', // Texto secundario
    dark: '#0a0a0a',      // Texto sobre fondo claro
  },
  accent: {
    gold: '#daa520',      // Dorado/Ocre principal
    goldHover: '#c99415', // Dorado hover
  },
} as const;

// Tipografías del diseño original
export const FONTS = {
  heading: '"Unbounded", sans-serif',
  body: '"Plus Jakarta Sans", sans-serif',
} as const;

// Navegación del sitio
export const NAV_LINKS = [
  { label: 'Inicio', href: '#home' },
  { label: 'Nosotros', href: '#about-us' },
  { label: 'Servicios', href: '#offerings' },
  { label: 'Artistas', href: '#artists' },
  { label: 'Galería', href: '#gallery' },
  { label: 'Testimonios', href: '#testimonials' },
  { label: 'Contacto', href: '#contact' },
] as const;

// Artistas del estudio
export const ARTISTS = [
  {
    id: 'alex-morgan',
    name: 'Alex Morgan',
    role: 'Artista Principal',
    image: '/placeholders/team-alex.webp',
  },
  {
    id: 'jordan-lee',
    name: 'Jordan Lee',
    role: 'Tatuador',
    image: '/placeholders/team-jordan.webp',
  },
  {
    id: 'sam-taylor',
    name: 'Sam Taylor',
    role: 'Artista Aprendiz',
    image: '/placeholders/team-sam.webp',
  },
  {
    id: 'riley-chen',
    name: 'Riley Chen',
    role: 'Artista Invitada',
    image: '/placeholders/team-riley.webp',
  },
] as const;

// Testimonios
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Terry Hintz',
    role: 'Cliente',
    rating: 5,
    quote: 'Fue mi primer tatuaje y estaba nerviosísimo. Pero desde el momento que entré al estudio, todo cambió. Los artistas fueron super profesionales y me hicieron sentir completamente cómodo. Mi tatuaje quedó exactamente como lo imaginaba. ¡Volveré sin dudarlo!',
    image: '/placeholders/testimonial-1.webp',
  },
  {
    id: 2,
    name: 'Al Cummings',
    role: 'Cliente',
    rating: 5,
    quote: 'Llevaba una idea en la cabeza desde hace años y no sabía si podría hacerse realidad. Estos artistas no solo entendieron mi visión, sino que la mejoraron. El proceso fue fluido, limpio y profesional. Mi tatuaje es una obra maestra. ¡Simplemente increíble!',
    image: '/placeholders/testimonial-2.webp',
  },
  {
    id: 3,
    name: 'Esther Bernhard',
    role: 'Cliente',
    rating: 5,
    quote: 'Lo que más me impactó fue la higiene y seguridad del estudio. Es claro que se toman su trabajo muy en serio. El ambiente es relajado, la atención al detalle es insuperable y los artistas realmente se preocupan por su trabajo. Totalmente recomendado para quien quiera un tatuaje de calidad.',
    image: '/placeholders/testimonial-3.webp',
  },
] as const;

// URL de Aurora33: destino de los CTAs de contacto y de los iconos sociales
export const AURORA33_URL = 'https://aurora33.org/';

// Información de contacto
export const CONTACT_INFO = {
  address: 'Calle Principal 123, Zona Rosa, CDMX',
  whatsappUrl: 'https://wa.me/5215574533388?text=Hola%2C%20me%20interesa%20saber%20m%C3%A1s%20sobre%20los%20servicios%20de%20Aurora33.',
  email: 'hola@aurora33.org',
  mapsUrl: 'https://maps.google.com/?q=Calle+Principal+123,+Zona+Rosa,+CDMX',
} as const;

// Redes sociales: todas apuntan a Aurora33
export const SOCIAL_LINKS = [
  { name: 'Facebook', href: AURORA33_URL, icon: 'facebook' },
  { name: 'Instagram', href: AURORA33_URL, icon: 'instagram' },
  { name: 'X (Twitter)', href: AURORA33_URL, icon: 'x' },
  { name: 'LinkedIn', href: AURORA33_URL, icon: 'linkedin' },
  { name: 'YouTube', href: AURORA33_URL, icon: 'youtube' },
] as const;
