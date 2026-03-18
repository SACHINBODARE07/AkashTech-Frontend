import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Clients from '@/components/Clients';
import TechStack from '@/components/TechStack';
import Services from '@/components/Services';
import Products from '@/components/Products';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import About from '@/components/About';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import SectionDivider from '@/components/SectionDivider';
import FloatingContactButtons from '@/components/FloatingContactButtons';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SiteSettingsProvider } from '@/hooks/useSiteSettings';
import SEOHead, { organizationStructuredData, faqStructuredData } from '@/components/SEOHead';

const Index = () => {
  return (
    <ThemeProvider>
      <SiteSettingsProvider>
        <SEOHead
          title="AkashTech - Innovative Software Solutions | Web & App Development"
          description="AkashTech delivers cutting-edge software solutions including web development, mobile apps, eCommerce platforms, and modern designs. Transform your digital presence with our expert team of 50+ professionals."
          keywords="software development, web development, app development, eCommerce platforms, mobile apps, custom software, UI/UX design, React development, cloud solutions, AI integration, AkashTech"
          structuredData={{
            ...organizationStructuredData,
            ...faqStructuredData,
          }}
        />
        <main className="min-h-screen bg-background overflow-x-hidden">
          <header>
            <Navbar />
          </header>
          <Hero />
          <section aria-label="Our Clients">
            <Clients />
          </section>
          <SectionDivider />
          <section aria-label="Our Tech Stack">
            <TechStack />
          </section>
          <SectionDivider />
          <section aria-label="Our Services">
            <Services />
          </section>
          <SectionDivider />
          <section aria-label="Our Products">
            <Products />
          </section>
          <SectionDivider />
          <section aria-label="Our Process">
            <Process />
          </section>
          <SectionDivider />
          <section aria-label="Testimonials">
            <Testimonials />
          </section>
          <SectionDivider />
          <section aria-label="About Us">
            <About />
          </section>
          <SectionDivider />
          <section aria-label="FAQ">
            <FAQ />
          </section>
          <SectionDivider />
          <section aria-label="Contact Us">
            <Contact />
          </section>
          <Footer />
          <FloatingContactButtons />
        </main>
      </SiteSettingsProvider>
    </ThemeProvider>
  );
};

export default Index;
