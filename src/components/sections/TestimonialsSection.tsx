import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

const testimonials = [
  {
    id: "1",
    name: "Jessica Brown",
    role: "Customer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
    rating: 5,
    text: "This is due to their best service, pricing and customer support. It's throughly refreshing to such a personal touch. The entire team went above and beyond to make our trip unforgettable.",
  },
  {
    id: "2",
    name: "Shirley Smith",
    role: "Customer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    rating: 5,
    text: "This is due to their best service, pricing and customer support. It's throughly refreshing to such a personal touch. Every detail was perfectly planned and executed.",
  },
  {
    id: "3",
    name: "Kevin Martin",
    role: "Customer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face",
    rating: 5,
    text: "This is due to their best service, pricing and customer support. It's throughly refreshing to such a personal touch. I've recommended them to all my friends and family.",
  },
  {
    id: "4",
    name: "Michael Chen",
    role: "Customer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    rating: 5,
    text: "Amazing experience from start to finish! The tour guides were knowledgeable and the accommodations were top-notch. Will definitely book again.",
  },
  {
    id: "5",
    name: "Sarah Johnson",
    role: "Customer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    rating: 5,
    text: "Best travel agency I've ever worked with. They made our honeymoon absolutely magical. The attention to detail was impressive.",
  },
  {
    id: "6",
    name: "David Williams",
    role: "Customer",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    rating: 5,
    text: "Professional, responsive, and truly passionate about travel. They created a custom itinerary that exceeded all our expectations.",
  },
];

export const TestimonialsSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 3,
    breakpoints: {
      "(max-width: 768px)": { slidesToScroll: 1 },
      "(min-width: 769px) and (max-width: 1024px)": { slidesToScroll: 2 },
    },
  });

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) {
        emblaApi.scrollTo(index * 3);
        setSelectedIndex(index);
      }
    },
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const snapIndex = emblaApi.selectedScrollSnap();
    setSelectedIndex(Math.floor(snapIndex / 3));
  }, [emblaApi]);

  useEffect(() => {
    if (emblaApi) {
      emblaApi.on("select", onSelect);
      onSelect();
    }
  }, [emblaApi, onSelect]);

  const totalPages = Math.ceil(testimonials.length / 3);
  const dots = Array.from({ length: totalPages }, (_, i) => i);

  return (
    <section className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 500'%3E%3Cellipse cx='500' cy='250' rx='450' ry='200' fill='none' stroke='%23000' stroke-width='1'/%3E%3Cellipse cx='500' cy='250' rx='300' ry='133' fill='none' stroke='%23000' stroke-width='1'/%3E%3Cellipse cx='500' cy='250' rx='150' ry='67' fill='none' stroke='%23000' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container max-w-6xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-script">Testimonials & reviews</span>
          <h2 className="section-title mt-2">What They're Saying</h2>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * (index % 3) }}
                className="flex-none w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="relative pt-16">
                  {/* Avatar */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-background shadow-lg">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="bg-card rounded-2xl shadow-lg pt-20 pb-8 px-6 text-center">
                    {/* Stars */}
                    <div className="flex items-center justify-center gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="text-muted-foreground leading-relaxed mb-6 italic">
                      "{testimonial.text}"
                    </p>

                    {/* Name & Role */}
                    <h4 className="font-bold text-lg text-foreground">{testimonial.name}</h4>
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                      {testimonial.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dot Navigation */}
        <div className="flex items-center justify-center gap-3 mt-12">
          {dots.map((dotIndex) => (
            <button
              key={dotIndex}
              onClick={() => scrollTo(dotIndex)}
              className={`rounded-full transition-all duration-300 ${selectedIndex === dotIndex
                ? "w-3 h-3 bg-primary"
                : "w-4 h-4 bg-foreground/30 hover:bg-foreground/50"
                }`}
              aria-label={`Go to testimonial group ${dotIndex + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
