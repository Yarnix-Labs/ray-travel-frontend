import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { DestinationsSection } from "@/components/sections/DestinationsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { PopularToursSection } from "@/components/sections/PopularToursSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { StatsSection } from "@/components/sections/StatsSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <DestinationsSection />
        <AboutSection />
        <PopularToursSection />
        <StatsSection
          title="Traveling Highlights"
          description="We take pride in our service and these numbers prove our commitment to excellence in the travel industry."
          stats={[
            { label: "Happy Travelers", count: "120k", sub: "Satisfied clients" },
            { label: "Total Tours", count: "500", sub: "Unique packages" },
            { label: "Local Guides", count: "100", sub: "Expert knowledge" },
            { label: "Destinations", count: "25", sub: "Places to stay" }
          ]}
        />
        <WhyChooseSection />
        <TestimonialsSection />
        <NewsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
