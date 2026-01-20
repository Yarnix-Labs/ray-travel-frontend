import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Heart } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import tourRuins from "@/assets/images/tour-ruins.jpg";
import tourMountains from "@/assets/images/tour-mountains.jpg";
import tourBeach from "@/assets/images/tour-beach.jpg";
import tourTemple from "@/assets/images/tour-temple.jpg";

const tours = [
  {
    id: "1",
    title: "Discover Depth of Beach",
    image: tourRuins,
    rating: 8.0,
    ratingLabel: "Superb",
    price: 1870,
    duration: "3 Days",
    minAge: "12+",
    location: "Los Angeles",
  },
  {
    id: "2",
    title: "National Park 2 Days Tour",
    image: tourMountains,
    rating: 8.0,
    ratingLabel: "Superb",
    price: 1870,
    duration: "3 Days",
    minAge: "12+",
    location: "Los Angeles",
  },
  {
    id: "3",
    title: "National Park 2 Days Tour",
    image: tourBeach,
    rating: 8.0,
    ratingLabel: "Superb",
    price: 1870,
    duration: "3 Days",
    minAge: "12+",
    location: "Los Angeles",
    isFavorite: true,
  },
  {
    id: "4",
    title: "National Park 2 Days Tour",
    image: tourTemple,
    rating: 8.0,
    ratingLabel: "Superb",
    price: 1870,
    duration: "3 Days",
    minAge: "12+",
    location: "Los Angeles",
  },
  {
    id: "5",
    title: "Mountain Adventure Trek",
    image: tourMountains,
    rating: 9.0,
    ratingLabel: "Excellent",
    price: 2150,
    duration: "5 Days",
    minAge: "18+",
    location: "Colorado",
  },
  {
    id: "6",
    title: "Tropical Paradise Escape",
    image: tourBeach,
    rating: 8.5,
    ratingLabel: "Superb",
    price: 1650,
    duration: "4 Days",
    minAge: "12+",
    location: "Hawaii",
  },
];

export const PopularToursSection = () => {
  const [favorites, setFavorites] = useState<Set<string>>(new Set(["3"]));
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 4,
    breakpoints: {
      "(max-width: 640px)": { slidesToScroll: 1 },
      "(min-width: 641px) and (max-width: 1024px)": { slidesToScroll: 2 },
    },
  });

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) {
        emblaApi.scrollTo(index * 4);
        setSelectedIndex(index);
      }
    },
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const snapIndex = emblaApi.selectedScrollSnap();
    setSelectedIndex(Math.floor(snapIndex / 4));
  }, [emblaApi]);

  // Set up the select callback
  useState(() => {
    if (emblaApi) {
      emblaApi.on("select", onSelect);
      onSelect();
    }
  });

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Calculate number of dots (pages)
  const totalPages = Math.ceil(tours.length / 4);
  const dots = Array.from({ length: totalPages }, (_, i) => i);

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
          <span className="section-script">Featured tours</span>
          <h2 className="section-title mt-2">Most Popular Tours</h2>
        </motion.div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {tours.map((tour, index) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * (index % 4) }}
                className="flex-none w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={tour.image} 
                    alt={tour.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(tour.id)}
                    className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      favorites.has(tour.id)
                        ? "bg-primary text-primary-foreground"
                        : "bg-background/80 backdrop-blur-sm text-muted-foreground hover:text-primary"
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${favorites.has(tour.id) ? "fill-current" : ""}`} />
                  </button>
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-4 h-4 text-gold fill-gold" />
                    <span className="text-sm font-medium">{tour.rating} {tour.ratingLabel}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                    {tour.title}
                  </h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-xl font-bold text-primary">${tour.price}</span>
                    <span className="text-sm text-muted-foreground">/ Per Person</span>
                  </div>

                  {/* Meta */}
                  <div className="flex items-center justify-between py-3 border-t border-border text-sm text-muted-foreground bg-muted/50 -mx-5 px-5 -mb-5">
                    <span>{tour.duration}</span>
                    <span>{tour.minAge}</span>
                    <span>{tour.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dot Navigation */}
        <div className="flex items-center justify-center gap-3 mt-10">
          {dots.map((dotIndex) => (
            <button
              key={dotIndex}
              onClick={() => scrollTo(dotIndex)}
              className={`rounded-full transition-all duration-300 ${
                selectedIndex === dotIndex
                  ? "w-3 h-3 bg-primary"
                  : "w-4 h-4 bg-foreground/40 hover:bg-foreground/60"
              }`}
              aria-label={`Go to slide group ${dotIndex + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
