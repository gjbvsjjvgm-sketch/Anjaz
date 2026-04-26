import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import WhyUs from '@/components/WhyUs';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import TrustStrip from '@/components/TrustStrip';
import Contact from '@/components/Contact';
import NewsFeed from '@/components/NewsFeed';
import BackToTop from '@/components/BackToTop';
import FloatingWA from '@/components/FloatingWA';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <AnimatedSection>
        <Services />
      </AnimatedSection>
      <AnimatedSection>
        <WhyUs />
      </AnimatedSection>
      <AnimatedSection>
        <HowItWorks />
      </AnimatedSection>
      <AnimatedSection>
        <NewsFeed />
      </AnimatedSection>
      <AnimatedSection>
        <Testimonials />
      </AnimatedSection>
      <TrustStrip />
      <AnimatedSection>
        <Contact />
      </AnimatedSection>
      <FloatingWA />
      <BackToTop />
      <Footer />
    </main>
  );
}
