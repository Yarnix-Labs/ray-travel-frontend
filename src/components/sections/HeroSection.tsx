import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Users, MapPin, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import heroImageSeaWomen from "@/assets/images/seawomen.jpg";
import heroImageEveningBeach from "@/assets/images/eveningbeach.jpg";
import heroImageBridge from "@/assets/images/bridge.jpg";

const heroImages = [heroImageSeaWomen, heroImageEveningBeach, heroImageBridge];

export const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1));
    }, 8000);
    return () => clearInterval(timer);
  }, []);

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
      <div className="relative z-10 container flex flex-col items-center text-center px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${currentImageIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center space-y-6 md:space-y-8"
          >
            <div className="space-y-4">
              <h1 className="hero-title-script leading-tight">
                Travel & Adventures
              </h1>
              <p className="text-xl md:text-2xl lg:text-4xl font-bold text-white drop-shadow-2xl max-w-3xl">
                Where Would You Like To Go?
              </p>
            </div>

            {/* <div className="flex flex-row items-center justify-center gap-2 sm:gap-4 mt-2 w-full max-w-[95vw]"> */}
            <div className="
  flex flex-col
  [@media(min-width:375px)]:flex-row
  items-center justify-center
  gap-3 mt-4 w-full px-4
">

              {/* <Link to="/tour-packages" className="flex-1 sm:flex-none max-w-[180px] sm:max-w-none">
                <Button className="w-full rounded-full px-4 py-4 sm:px-8 sm:py-6 text-sm sm:text-lg font-bold bg-[#26B1B8] text-white hover:bg-[#20999F] transition-all shadow-xl shadow-[#26B1B8]/20 hover:-translate-y-1 active:scale-95 group">
                  <span className="truncate">Explore Packages</span>
                  <ChevronRight className="ml-1 sm:ml-2 w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link> */}

              <Link to="/tour-packages" className="w-full [@media(min-width:375px)]:w-auto">
                <Button className="w-full rounded-full px-6 py-4 text-sm font-bold bg-[#26B1B8] text-white hover:bg-[#20999F] transition-all shadow-xl shadow-[#26B1B8]/20 active:scale-95 group whitespace-nowrap">
                  Explore Packages
                  <ChevronRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>


              {/* <Link to="/destinations" className="flex-1 sm:flex-none max-w-[180px] sm:max-w-none">
                <Button variant="outline" className="w-full rounded-full px-4 py-4 sm:px-8 sm:py-6 text-sm sm:text-lg font-bold bg-transparent text-white backdrop-blur-md border border-white/30 hover:bg-white/10 transition-all hover:-translate-y-1 active:scale-95">
                  <span className="truncate">Plan Destination</span>
                </Button>
              </Link> */}
              <Link to="/destinations" className="w-full [@media(min-width:375px)]:w-auto">
                <Button
                  variant="outline"
                  className="w-full rounded-full px-6 py-4 text-sm font-bold bg-transparent text-white backdrop-blur-md border border-white/30 hover:bg-white/10 transition-all active:scale-95 whitespace-nowrap"
                >
                  Plan Destination
                </Button>
              </Link>


            </div>

            {/* Trust Badges Bar */}
            <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 px-4 py-3 rounded-xl bg-black/30 backdrop-blur-md border border-white/10 shadow-2xl">
              <div className="flex items-center gap-2 text-white/90">
                <Users className="w-4 h-4 text-secondary" />
                <span className="text-xs md:text-sm font-bold tracking-wider uppercase">10,000+ Happy Travelers</span>
              </div>
              <div className="w-px h-5 bg-white/20 hidden md:block" />
              <div className="flex items-center gap-2 text-white/90">
                <MapPin className="w-4 h-4 text-secondary" />
                <span className="text-xs md:text-sm font-bold tracking-wider uppercase">500+ Destinations</span>
              </div>
              <div className="w-px h-5 bg-white/20 hidden md:block" />
              <div className="flex items-center gap-2 text-white/90">
                <Headphones className="w-4 h-4 text-secondary" />
                <span className="text-xs md:text-sm font-bold tracking-wider uppercase">24/7 Support</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Carousel Pagination Dots */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={cn(
              "transition-all duration-300 rounded-full",
              currentImageIndex === index
                ? "w-3 h-3 bg-[#26B1B8]"
                : "w-3 h-3 bg-white/50 hover:bg-white/80"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

    </section>
  );
};
