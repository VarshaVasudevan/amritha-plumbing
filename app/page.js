import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import VideoGallery from '@/components/VideoGallery';
import PoolShowcase from '@/components/PoolShowcase';
import Approach from '@/components/Approach';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <VideoGallery />
        <PoolShowcase />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </>
  );
}