import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { StatsSection } from "@/components/stats-section";
import { ServicesSection } from "@/components/services-section";
import { HowItWorks } from "@/components/how-it-works";
import { CorporateSection } from "@/components/corporate-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { YelpSection } from "@/components/yelp-section";
import { AwardsSection } from "@/components/awards-section";
import { AboutSection } from "@/components/about-section";
import { FAQSection } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <StatsSection />
        <ServicesSection />
        <HowItWorks />
        <CorporateSection />
        <YelpSection />
        <TestimonialsSection />
        <AwardsSection />
        <AboutSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
