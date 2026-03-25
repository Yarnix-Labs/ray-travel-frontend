import { useState } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from "lucide-react";
import { usePublicReviewsList } from "@/hooks/usePublicData";
import type { PublicReview } from "@/api/services/public";

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export const TestimonialsSection = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading } = usePublicReviewsList(page);
  const testimonials = data?.items ?? [];
  const meta = data?.meta;
  const hasPreviousPage = meta?.hasPreviousPage ?? false;
  const hasNextPage = meta?.hasNextPage ?? false;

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

        {isLoading ? (
          <div className="flex justify-center py-16">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        ) : testimonials.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No reviews yet. Check back soon.</p>
        ) : (
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Testimonials: vertical stack on small (3 per page), horizontal row from md up */}
            <div className="w-full md:flex-1 flex flex-col md:flex-row gap-6 overflow-hidden min-w-0 order-1 md:order-2">
              {testimonials.map((review: PublicReview, index: number) => (
                <TestimonialCard key={String(review.id)} review={review} index={index} />
              ))}
            </div>

            {/* Arrows: on small centered row below cards; on md+ left/right of cards via md:contents */}
            <div className="flex md:contents flex-row items-center justify-center gap-3 order-2 md:gap-6">
              <button
                type="button"
                onClick={() => setPage((p) => p - 1)}
                disabled={!hasPreviousPage}
                aria-label="Previous reviews"
                className="md:order-1 flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-foreground/20 bg-card shadow-md flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none hover:bg-muted hover:border-primary/50"
              >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-foreground" />
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => p + 1)}
                disabled={!hasNextPage}
                aria-label="Next reviews"
                className="md:order-3 flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-foreground/20 bg-card shadow-md flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none hover:bg-muted hover:border-primary/50"
              >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-foreground" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/** Character count above which we consider the review "long" and show expand. ~5 lines ≈ 200–250 chars. */
const LONG_REVIEW_CHARS = 220;

function TestimonialCard({
  review,
  index,
}: {
  review: PublicReview;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const name = review.name ?? review.customerName ?? "Customer";
  const rating = Math.min(5, Math.max(0, Number(review.rating) || 5));
  const text = review.comment ?? "";
  const role = review.tourName ? `Tour: ${review.tourName}` : "Customer";
  const isLongReview = text.length > LONG_REVIEW_CHARS;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 * (index % 3) }}
      className="flex-none w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
    >
      <div className="relative pt-16">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-background shadow-lg bg-muted flex items-center justify-center">
            {review.image || review.customerImage ? (
              <img src={review.image || review.customerImage} alt={name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-3xl font-bold text-muted-foreground">
                {getInitials(name)}
              </span>
            )}
          </div>
        </div>

        <div className={`bg-card rounded-2xl shadow-lg pt-20 pb-8 px-6 text-center min-w-0 flex flex-col ${expanded ? "min-h-[360px]" : "h-[360px]"}`}>
          <div className="flex items-center justify-center gap-1 mb-4 flex-shrink-0">
            {Array.from({ length: rating }).map((_, i) => (
              <Star key={i} className="w-5 h-5 text-gold fill-gold" />
            ))}
          </div>
          {review.title ? (
            <p className="text-sm font-medium text-foreground mb-2 truncate px-1 flex-shrink-0" title={review.title}>
              {review.title}
            </p>
          ) : (
            <div className="h-6 mb-2 flex-shrink-0" aria-hidden />
          )}
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
            <p
              className={`text-muted-foreground leading-relaxed mb-2 italic break-words ${expanded ? "" : "line-clamp-5"}`}
              style={expanded ? undefined : { display: "-webkit-box", WebkitLineClamp: 5, WebkitBoxOrient: "vertical", overflow: "hidden", textOverflow: "ellipsis" }}
              title={text ? `"${text}"` : undefined}
            >
              &ldquo;{text || " "}&rdquo;
            </p>
            {isLongReview && (
              <button
                type="button"
                onClick={() => setExpanded((e) => !e)}
                className="flex items-center justify-center gap-1 text-primary font-medium text-sm hover:underline mt-1 flex-shrink-0 self-center"
                aria-expanded={expanded}
                aria-label={expanded ? "Show less" : "Read full review"}
              >
                {expanded ? (
                  <>
                    <ChevronUp className="w-4 h-4" /> Show less
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" /> Read full review
                  </>
                )}
              </button>
            )}
          </div>
          <h4 className="font-bold text-lg text-foreground truncate flex-shrink-0 min-w-0 px-1 mt-4" title={name}>
            {name}
          </h4>
          <span className="text-primary font-semibold text-sm uppercase tracking-wider truncate flex-shrink-0 min-w-0 block" title={role}>
            {role}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
