import { useState, useCallback } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion, AnimatePresence } from "framer-motion";
import { usePublicGalleryList } from "@/hooks/usePublicData";
import { Camera, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import heroImage from "@/assets/images/cover_image.jpg";
import PageLoader from "@/components/PageLoader";
import type { GalleryImage } from "@/api/services/public";

const Gallery = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading } = usePublicGalleryList(page);

  const galleryImages = data?.items ?? [];
  const meta = data?.meta;
  const totalPages = meta?.totalPages ?? 1;
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
  }, []);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev < galleryImages.length - 1 ? prev + 1 : 0
    );
  }, [galleryImages.length]);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev > 0 ? prev - 1 : galleryImages.length - 1
    );
  }, [galleryImages.length]);

  // Keyboard support for lightbox
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    },
    [closeLightbox, goNext, goPrev]
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <PageLoader />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO 
        title="Gallery"
        description="A visual journey through stunning moments and breathtaking destinations in Sri Lanka."
        url="/gallery"
        image={heroImage}
      />
      <Header />

      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[260px] sm:min-h-[320px] md:h-[50vh] md:min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-10 sm:py-14 md:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          {/* Page title and intro */}
          <div className="text-center mb-10 sm:mb-12 md:mb-14">
            <h1 className="section-script text-3xl md:text-4xl lg:text-5xl">
              Gallery
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base mt-2 max-w-xl mx-auto">
              A visual journey through stunning moments and breathtaking
              destinations.
            </p>
          </div>

          {galleryImages.length > 0 ? (
            <>
              {/* Masonry-inspired grid */}
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5 md:gap-6 space-y-4 sm:space-y-5 md:space-y-6">
                {galleryImages.map((image: GalleryImage, index: number) => (
                  <motion.div
                    key={image.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
                    className="break-inside-avoid"
                  >
                    <div
                      className="group relative overflow-hidden rounded-xl cursor-pointer bg-card shadow-sm hover:shadow-xl transition-all duration-500"
                      onClick={() => openLightbox(index)}
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${image.title}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openLightbox(index);
                        }
                      }}
                    >
                      <img
                        src={image.imageUrl}
                        alt={image.title}
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 sm:p-5">
                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <p className="text-white text-sm sm:text-base font-medium line-clamp-2 mb-2">
                            {image.title}
                          </p>
                          <div className="flex items-center gap-1.5 text-white/80 text-xs sm:text-sm">
                            <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            <span>Click to view</span>
                          </div>
                        </div>
                      </div>

                      {/* Subtle top-right icon */}
                      <div className="absolute top-3 right-3 sm:top-4 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <ZoomIn className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Pagination — identical style to Blog / Destinations */}
              <div className="mt-8 sm:mt-12 max-w-full overflow-x-auto flex justify-center">
                <nav
                  role="navigation"
                  aria-label="Gallery pagination"
                  className="inline-flex items-center gap-0.5 p-0.5 sm:p-1 rounded-full bg-muted/60 border border-border/50 shadow-sm whitespace-nowrap"
                >
                  {pageNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        setPage(num);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      aria-label={`Page ${num}`}
                      aria-current={page === num ? "page" : undefined}
                      className={`min-w-[2rem] h-8 px-2 rounded-full text-xs font-medium sm:min-w-[2.25rem] sm:h-9 sm:px-2.5 sm:text-sm transition-all duration-200 ${
                        page === num
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </nav>
              </div>
            </>
          ) : (
            <div className="text-center py-14 sm:py-20 px-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-muted mb-4 sm:mb-6">
                  <Camera className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-muted-foreground/50" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 sm:mb-4">
                  No Photos Yet
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-md mx-auto mb-6 sm:mb-8">
                  We're currently curating stunning travel photography. Check
                  back soon for breathtaking galleries!
                </p>
              </motion.div>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && galleryImages.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
            onKeyDown={handleKeyDown}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Previous button */}
            {galleryImages.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}

            {/* Next button */}
            {galleryImages.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-w-[90vw] max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryImages[lightboxIndex]?.imageUrl}
                alt={galleryImages[lightboxIndex]?.title}
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
              />
              {/* Caption */}
              <div className="mt-4 sm:mt-6 text-center px-4">
                <p className="text-white text-sm sm:text-base md:text-lg font-medium max-w-lg">
                  {galleryImages[lightboxIndex]?.title}
                </p>
                <p className="text-white/50 text-xs sm:text-sm mt-1">
                  {lightboxIndex + 1} / {galleryImages.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default Gallery;
