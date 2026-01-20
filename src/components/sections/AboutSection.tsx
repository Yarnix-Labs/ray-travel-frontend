import { motion } from "framer-motion";
import { Phone, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import parisImage from "@/assets/images/paris-tower.jpg";

const benefits = [
  "Invest in your simply neighborhood",
  "Support people in free text extreme need",
  "Largest global industrial business community",
];

export const AboutSection = () => {
  return (
    <section className="py-20 bg-cream overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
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
                src={parisImage} 
                alt="Eiffel Tower"
                className="w-full h-[500px] object-cover"
              />
              
              {/* Discount Badge */}
              <div className="absolute top-1/4 right-0 translate-x-1/4">
                <div className="text-center">
                  <span className="font-script text-6xl text-primary">30%</span>
                  <p className="text-3xl font-bold text-foreground">Discount</p>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-4 left-0 bg-background rounded-xl shadow-xl p-5 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Book Tour Now</p>
                <p className="text-lg font-bold text-foreground">666 888 0000</p>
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
            <h2 className="section-title mt-2 mb-6">
              Plan Your Trip with Tevily
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              There are many variations of passages of available but the majority have suffered alteration in some form, by injected hum randomised words which don't look even slightly.
            </p>

            {/* Benefits List */}
            <ul className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-medium text-foreground">{benefit}</span>
                </motion.li>
              ))}
            </ul>

            <Button variant="hero" size="xl">
              Book With Us Now
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
