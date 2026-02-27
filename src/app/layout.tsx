import type { Metadata } from 'next';
import SmoothScroller from '@/components/providers/SmoothScroller';
import './globals.css';

export const metadata: Metadata = {
  title: 'VITA-INK - Estudio de Tatuajes | Cada tatuaje debe significar algo',
  description:
    'En nuestro estudio de tatuajes creamos diseños personalizados que reflejan tu individualidad, garantizando una experiencia segura y cómoda con nuestros talentosos artistas.',
  openGraph: {
    type: 'website',
    title: 'VITA-INK - Estudio de Tatuajes | Cada tatuaje debe significar algo',
    description:
      'En nuestro estudio de tatuajes creamos diseños personalizados que reflejan tu individualidad, garantizando una experiencia segura y cómoda con nuestros talentosos artistas.',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VITA-INK - Estudio de Tatuajes | Cada tatuaje debe significar algo',
    description:
      'En nuestro estudio de tatuajes creamos diseños personalizados que reflejan tu individualidad, garantizando una experiencia segura y cómoda con nuestros talentosos artistas.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: '/placeholders/Logo-ink.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        {/* Preconnect para Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Preload para imagen critica del Hero (LCP optimization) */}
        <link
          rel="preload"
          as="image"
          href="/placeholders/hero-col-1a.webp"
          type="image/webp"
        />
      </head>
      <body>
        <SmoothScroller>
          {children}
        </SmoothScroller>
      </body>
    </html>
  );
}
