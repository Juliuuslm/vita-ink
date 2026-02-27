/**
 * Pagina principal del sitio VITA-INK Tattoo Studio
 */
import Header from '@/components/layout/Header';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Artists from '@/components/sections/Artists';
import Gallery from '@/components/sections/Gallery';
import CTA from '@/components/sections/CTA';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Services />
      <Artists />
      <Gallery />
      <CTA />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
