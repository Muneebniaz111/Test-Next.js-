import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhySection from './components/WhySection';
import AboutSection from './components/AboutSection';
import SimplifiedSection from './components/SimplifiedSection';
import OwnSection from './components/OwnSection';
import TestimonialsSection from './components/TestimonialsSection';
import ServicesSection from './components/ServicesSection';
import BeyondSection from './components/BeyondSection';
import BlogSection from './components/BlogSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <WhySection />
      <AboutSection />
      <SimplifiedSection />
      <OwnSection />
      <TestimonialsSection />
      <ServicesSection />
      <BeyondSection />
      <BlogSection />
      <CTASection />
      <Footer />
    </main>
  );
}
