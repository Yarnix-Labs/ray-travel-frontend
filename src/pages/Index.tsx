import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { NewsletterSection } from "@/components/layout/NewsletterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { DestinationsSection } from "@/components/sections/DestinationsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { PopularToursSection } from "@/components/sections/PopularToursSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { NewsSection } from "@/components/sections/NewsSection";
import { StatsSection } from "@/components/sections/StatsSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEO 
        title="Rav Lanka Travels — Sri Lanka Tours, Destinations & Adventures" 
        description="Plan your dream Sri Lanka holiday with Rav Lanka Travels. Explore curated tour packages, stunning destinations, wildlife safaris, cultural tours and more."
        url="/"
      />
      <Header />
      <main>
        <HeroSection />
        <DestinationsSection />
        <AboutSection />
        <PopularToursSection />
        <StatsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <GallerySection />
        <NewsSection />
      </main>
      <NewsletterSection />
      <Footer />
    </div>
  );
};

export default Index;
