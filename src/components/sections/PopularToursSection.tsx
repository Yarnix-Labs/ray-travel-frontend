import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { usePublicTourPackagesList } from "@/hooks/usePublicData";
import type { TourPackage } from "@/lib/data/tourPackages";

/** Summary item may include destination from API */
type TourSummary = TourPackage & { destinationName?: string };

const formatDuration = (tour: TourPackage) =>
  tour.packageDuration || (tour.totalDays ? `${tour.totalDays} Days` : "—");

const getDestination = (tour: TourSummary) =>
  tour.destinationName || tour.packageType || "Tour";

export const PopularToursSection = () => {
  const { data, isLoading } = usePublicTourPackagesList(1);
  const allTours: TourSummary[] = data?.items ?? [];
  const tours = allTours.slice(0, 4);

  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  const toggleFavorite = (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  if (isLoading) {
    return (
      <section className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-script">Featured tours</span>
            <h2 className="section-title mt-2">Most Popular Tours</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-card rounded-2xl overflow-hidden shadow-sm animate-pulse"
              >
                <div className="aspect-[4/3] bg-muted" />
                <div className="p-5 space-y-2">
                  <div className="h-4 bg-muted rounded w-20" />
                  <div className="h-5 bg-muted rounded w-3/4" />
                  <div className="h-6 bg-muted rounded w-24" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (tours.length === 0) return null;

  return (
    <section className="py-20 bg-background">
      <div className="container max-w-6xl mx-auto px-4">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tours.map((tour, index) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <Link to={`/tour-packages/${tour.slug}`} className="block">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={tour.heroImage}
                    alt={tour.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <button
                    onClick={(e) => toggleFavorite(e, tour.id)}
                    className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-colors z-10 ${
                      favorites.has(tour.id)
                        ? "bg-primary text-primary-foreground"
                        : "bg-background/80 backdrop-blur-sm text-muted-foreground hover:text-primary"
                    }`}
                    aria-label={favorites.has(tour.id) ? "Remove from favorites" : "Add to favorites"}
                  >
                    <Heart className={`w-5 h-5 ${favorites.has(tour.id) ? "fill-current" : ""}`} />
                  </button>
                </div>

                <div className="p-5">
                  <div className="mb-2">
                    <span className="text-sm font-medium text-muted-foreground">Featured Package</span>
                  </div>

                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors truncate" title={tour.name}>
                    {tour.name}
                  </h3>

                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-xl font-bold text-primary">${tour.price}</span>
                  </div>

                  <div className="flex items-center justify-between py-3 border-t border-border text-sm text-muted-foreground bg-muted/50 -mx-5 px-5 -mb-5">
                    <span>{formatDuration(tour)}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      {getDestination(tour)}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
