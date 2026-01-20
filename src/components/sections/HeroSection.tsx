import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/images/hero-mountain.jpg";

export const HeroSection = () => {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/20 via-transparent to-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <h1 className="hero-title-script leading-tight">
            Travel & Adventures
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p className="text-2xl md:text-3xl lg:text-4xl font-semibold text-primary-foreground drop-shadow-lg">
              Where Would You Like To Go?
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="icon-circle"
        size="icon-lg"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-primary-foreground"
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="icon-circle"
        size="icon-lg"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-primary-foreground"
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Decorative Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full h-auto fill-background">
          <path d="M0,40 C480,100 960,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
};
