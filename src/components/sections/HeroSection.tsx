import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import heroImageSeaWomen from "@/assets/images/seawomen.jpg";
import heroImageEveningBeach from "@/assets/images/eveningbeach.jpg";
import heroImageBridge from "@/assets/images/bridge.jpg";

const heroImages = [heroImageSeaWomen, heroImageEveningBeach, heroImageBridge];

export const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Zoom Animation */}
      <AnimatePresence initial={false}>
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImages[currentImageIndex]})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/20 via-transparent to-foreground/40" />
        </motion.div>
      </AnimatePresence>

      {/* Content with Re-triggering Animation */}
      <div className="relative z-10 container text-center">
        <AnimatePresence initial={false}>
          <motion.div
            key={`content-${currentImageIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 space-y-4"
          >
            <h1 className="hero-title-script leading-tight">
              Travel & Adventures
            </h1>
            <p className="text-2xl md:text-3xl lg:text-4xl font-semibold text-primary-foreground drop-shadow-lg">
              Where Would You Like To Go?
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="icon-circle"
        size="icon-lg"
        onClick={handlePrevious}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-primary-foreground z-20"
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="icon-circle"
        size="icon-lg"
        onClick={handleNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-primary-foreground z-20"
      >
        <ChevronRight className="h-6 w-6" />
      </Button>
    </section>
  );
};
