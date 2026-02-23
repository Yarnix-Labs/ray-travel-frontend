import { motion } from "framer-motion";
import { Phone, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import twoCouple from "@/assets/images/two couple.jpg";


const benefits = [
  "Invest in your simply neighborhood",
  "Support people in free text extreme need",
  "Largest global industrial business community",
];

export const AboutSection = () => {
  return (
    <section className="py-10 sm:py-14 md:py-20 bg-cream overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Decorative blob behind image */}
            <div className="absolute -top-8 -right-8 w-[120%] h-[110%] bg-muted/50 rounded-[3rem] -z-10" />
            
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src={twoCouple} 
                alt="Two Couple"
                className="w-full h-[280px] sm:h-[360px] md:h-[420px] lg:h-[500px] object-cover"
              />
              
            </div>

            {/* Phone Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-3 sm:-bottom-4 left-0 bg-background rounded-xl shadow-xl p-3 sm:p-4 md:p-5 flex items-center gap-2 sm:gap-3 md:gap-4"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 sm:w-4 sm:h-4 md:w-5 md:h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wide">Book Tour Now</p>
                <p className="text-sm sm:text-base md:text-lg font-bold text-foreground">+94 77 315 3144</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:pl-8"
          >
            <span className="section-script">Get to know us</span>
            <h2 className="section-title mt-2 mb-4 sm:mb-6">
              Explore Trips with Rav Lanka
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5 sm:mb-8">
              There are many variations of passages of available but the majority have suffered alteration in some form, by injected hum randomised words which don't look even slightly.
            </p>

            {/* Benefits List */}
            <ul className="space-y-3 sm:space-y-4 mb-5 sm:mb-8">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="flex items-center gap-2 sm:gap-3"
                >
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                  <span className="font-medium text-foreground text-sm sm:text-base">{benefit}</span>
                </motion.li>
              ))}
            </ul>

            <Link to="/tour-packages">
              <Button variant="hero" size="xl" className="text-sm sm:text-base">
                Book With Us Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
