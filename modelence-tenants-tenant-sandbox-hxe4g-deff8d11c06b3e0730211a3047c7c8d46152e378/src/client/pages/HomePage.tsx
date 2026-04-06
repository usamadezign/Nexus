import SEOHead from '@/client/components/SEOHead';
import {
  Navigation,
  HeroSection,
  ServicesSection,
  AboutSection,
  PortfolioSection,
  StatsSection,
  TeamSection,
  TestimonialsSection,
  PricingSection,
  FAQSection,
  BlogSection,
  ContactSection,
  Footer,
} from '@/client/components/landing';

export default function HomePage() {
  return (
    <>
      {/* SEO Meta Tags */}
      <SEOHead />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        {/* Hero Section - Above the fold with 3D animations */}
        <HeroSection />

        {/* Services Section - Full-stack digital marketing solutions */}
        <ServicesSection />

        {/* Stats Section - Numbers that speak volumes */}
        <StatsSection />

        {/* About Section - Company story and values */}
        <AboutSection />

        {/* Portfolio Section - Case studies and results */}
        <PortfolioSection />

        {/* Testimonials Section - Client success stories */}
        <TestimonialsSection />

        {/* Team Section - Meet the experts */}
        <TeamSection />

        {/* Pricing Section - Transparent pricing plans */}
        <PricingSection />

        {/* FAQ Section - Frequently asked questions */}
        <FAQSection />

        {/* Blog Section - Insights and resources */}
        <BlogSection />

        {/* Contact Section - Lead capture form */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
