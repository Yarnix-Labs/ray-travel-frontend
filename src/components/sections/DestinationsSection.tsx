import { motion } from "framer-motion";
import { usePublicDestinations } from "@/hooks/usePublicData";
import { Link } from "react-router-dom";

export const DestinationsSection = () => {
  const { data: destinations = [], isLoading } = usePublicDestinations();

  if (isLoading || destinations.length === 0) return null;

  // For the homepage, we might want to show a specific subset or just the first few
  const displayDestinations = destinations.slice(0, 5);

  return (
    <section className="py-20 bg-background">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="section-script">Destination lists</span>
          <h2 className="section-title mt-2">Go Exotic Places</h2>
        </motion.div>

        {/* Destinations Grid - Masonry-like layout */}
        <div className="grid grid-cols-12 gap-5">
          {displayDestinations.map((dest, index) => {
            let colSpan = "col-span-12 md:col-span-4 lg:col-span-3";
            let aspect = "aspect-[3/4] md:h-[320px] lg:h-[340px]";

            if (index === 1) {
              colSpan = "col-span-12 md:col-span-4 lg:col-span-6";
              aspect = "aspect-[16/9] md:h-[320px] lg:h-[340px]";
            } else if (index === 3 || index === 4) {
              colSpan = "col-span-12 md:col-span-6";
              aspect = "aspect-[16/9] md:h-[280px] lg:h-[300px]";
            }

            return (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`${colSpan} relative group overflow-hidden rounded-2xl cursor-pointer`}
              >
                <Link to={`/destinations/${dest.slug}`}>
                  <div className={aspect}>
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                    <div className="absolute bottom-0 left-0 p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-sm font-medium text-primary mb-1 uppercase tracking-wider">{dest.subtitle}</p>
                      <h3 className="text-2xl font-bold">{dest.name}</h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
