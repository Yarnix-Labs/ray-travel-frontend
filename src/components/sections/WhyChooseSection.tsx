import { motion } from "framer-motion";
import { Plane, Map, ShieldCheck } from "lucide-react";
import poolResort from "@/assets/images/pool-resort.jpg";

const benefits = [
  {
    id: "1",
    title: "Professional and Certified",
    description: "Lorem ipsum is simply free text dolor sit but the majority have suffered amet, consectetur notted.",
    icon: Plane,
  },
  {
    id: "2",
    title: "Get Instant Tour Bookings",
    description: "Lorem ipsum is simply free text dolor sit but the majority have suffered amet, consectetur notted.",
    icon: Map,
  },
  {
    id: "3",
    title: "24/7 Customer Support",
    description: "Lorem ipsum is simply free text dolor sit but the majority have suffered amet, consectetur notted.",
    icon: ShieldCheck,
  },
];

export const WhyChooseSection = () => {
  return (
    <section className="mt-16 md:mt-20 relative overflow-hidden">
      <div className="grid lg:grid-cols-2">
        {/* Image Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[450px] lg:h-[580px]"
        >
          <img 
            src={poolResort} 
            alt="Luxury Resort"
            className="w-full h-full object-cover"
          />
          {/* Floating Badge */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute top-8 right-8 lg:-right-8 w-28 h-28 rounded-full bg-primary flex items-center justify-center"
          >
            <span className="font-script text-2xl text-primary-foreground text-center leading-tight">
              Trips<br/>& tours
            </span>
          </motion.div>
        </motion.div>

        {/* Content Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-navy text-primary-foreground p-8 lg:p-12 flex flex-col justify-center"
        >
          <span className="font-script text-2xl text-primary">Our benefit lists</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
            Why Choose Tevily
          </h2>
          <p className="text-primary-foreground/70 leading-relaxed mb-10">
            There are many variations of passages of Lorem Ipsum is simply free text available in the market for you, but the majority have suffered alteration in some form.
          </p>

          {/* Benefits List */}
          <div className="space-y-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="flex gap-5"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">{benefit.title}</h3>
                    <p className="text-primary-foreground/60 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
