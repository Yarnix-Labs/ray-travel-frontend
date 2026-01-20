import { motion } from "framer-motion";
import destinationSpain from "@/assets/images/destination-spain.jpg";
import destinationThailand from "@/assets/images/destination-thailand.jpg";
import destinationAfrica from "@/assets/images/destination-africa.jpg";
import destinationItaly from "@/assets/images/destination-italy.jpg";
import destinationAdventure from "@/assets/images/destination-adventure.jpg";

const destinations = [
  { id: "sigiriya", image: destinationSpain },
  { id: "wildlife", image: destinationThailand },
  { id: "nine-arch", image: destinationAfrica },
  { id: "temple", image: destinationItaly },
  { id: "beach", image: destinationAdventure },
];

export const DestinationsSection = () => {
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
          {/* Row 1 */}
          {/* Sigiriya - Tall left */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-12 md:col-span-4 lg:col-span-3 relative group overflow-hidden rounded-2xl cursor-pointer"
          >
            <div className="aspect-[3/4] md:h-[320px] lg:h-[340px]">
              <img 
                src={destinations[0].image} 
                alt="Sigiriya Rock Fortress"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </motion.div>

          {/* Wildlife - Wide center */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="col-span-12 md:col-span-4 lg:col-span-6 relative group overflow-hidden rounded-2xl cursor-pointer"
          >
            <div className="aspect-[16/9] md:h-[320px] lg:h-[340px]">
              <img 
                src={destinations[1].image} 
                alt="Wildlife Safari"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </motion.div>

          {/* Nine Arch Bridge - Tall right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="col-span-12 md:col-span-4 lg:col-span-3 relative group overflow-hidden rounded-2xl cursor-pointer"
          >
            <div className="aspect-[3/4] md:h-[320px] lg:h-[340px]">
              <img 
                src={destinations[2].image} 
                alt="Nine Arch Bridge"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </motion.div>

          {/* Row 2 */}
          {/* Temple - Wide left */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="col-span-12 md:col-span-6 relative group overflow-hidden rounded-2xl cursor-pointer"
          >
            <div className="aspect-[16/9] md:h-[280px] lg:h-[300px]">
              <img 
                src={destinations[3].image} 
                alt="Temple of the Tooth"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </motion.div>

          {/* Beach - Wide right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="col-span-12 md:col-span-6 relative group overflow-hidden rounded-2xl cursor-pointer"
          >
            <div className="aspect-[16/9] md:h-[280px] lg:h-[300px]">
              <img 
                src={destinations[4].image} 
                alt="Mirissa Beach"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
