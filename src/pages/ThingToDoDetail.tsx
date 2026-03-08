import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import PageLoader from "@/components/PageLoader";
import { usePublicThingToDoBySlug } from "@/hooks/usePublicData";

const ThingToDoDetail = () => {
  const { slug } = useParams<{ slug: string }>();


  // ✅ Hook එක use කරනවා
  const { data: thingToDo, isLoading, error } = usePublicThingToDoBySlug(slug);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <PageLoader />
      </div>
    );

  }

  if (error || !thingToDo) {
    return <Navigate to="/things-to-do" replace />;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": thingToDo.title,
    "description": thingToDo.overview ? thingToDo.overview.substring(0, 160) : "",
    "image": thingToDo.coverImage,
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title={`${thingToDo.title} | Things to Do`}
        description={thingToDo.overview ? thingToDo.overview.substring(0, 160) : `Learn more about ${thingToDo.title} in Sri Lanka.`}
        image={thingToDo.coverImage}
        url={`/things-to-do/${thingToDo.slug}`}
        schema={schema}
      />
      <Header />

      {/* Visually hidden H1 for SEO and screen readers */}
      <h1 className="sr-only">{thingToDo.title}</h1>

      {/* Hero Section - responsive like ThingsToDo page */}
      <section className="relative h-[40vh] min-h-[260px] sm:min-h-[320px] md:h-[50vh] md:min-h-[400px] lg:h-[60vh] flex items-center justify-center overflow-hidden pt-16 sm:pt-20">
        <div className="absolute inset-0">
          <img 
            src={thingToDo.coverImage} 
            alt={thingToDo.title} 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      </section>

      {/* Overview Section - stable layout regardless of content length */}
      <section className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 bg-muted/30">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-foreground">Overview</h2>
            <div
              className="min-h-[120px] sm:min-h-[140px] max-h-[50vh] overflow-y-auto text-base sm:text-lg text-foreground/90 leading-relaxed break-words text-center rounded-lg border border-border/50 bg-background/50 mx-auto max-w-3xl"
              aria-label="Overview content"
            >
              <p className="whitespace-pre-wrap hyphens-auto">
                {thingToDo.overview?.trim() || "No overview available."}
              </p>
            </div>
          </motion.div>
          <Link
            to="/things-to-do"
            className="mt-6 sm:mt-8 md:mt-10 inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-bold text-sm sm:text-base group"
            aria-label="Back to Things to Do"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:-translate-x-1 shrink-0" />
            Back to Things to Do
          </Link>
        </div>
      </section>

      {/* Experience Highlights Section - stable layout per card */}
      {thingToDo.experienceHighlight && thingToDo.experienceHighlight.length > 0 && (
        <section className="py-10 sm:py-14 md:py-16 px-4 sm:px-6">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl sm:text-2xl font-bold text-center mb-10 sm:mb-14 text-foreground"
            >
              Experience Highlights
            </motion.h2>

            <div className="space-y-14 sm:space-y-20">
              {thingToDo.experienceHighlight.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-5 sm:gap-6 lg:gap-8 items-stretch`}
                >
                  {/* Image - reduced size to match design */}
                  <div className="w-full lg:w-1/2 relative min-h-[180px] sm:min-h-[220px]">
                    <div className="relative overflow-hidden rounded-xl shadow-lg h-full min-h-[180px] sm:min-h-[220px] md:min-h-[260px]">
                      <img
                        src={highlight.image}
                        alt={highlight.title || `Highlight ${index + 1}`}
                        className="w-full h-full min-h-[180px] sm:min-h-[220px] md:min-h-[260px] max-h-[280px] object-cover transition-transform duration-700 hover:scale-110"
                      />
                      <div className="absolute top-3 left-3 bg-coral text-white px-3 py-1.5 rounded-full text-xs font-semibold">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                    </div>
                  </div>

                  {/* Content - title single line, reduced font; stable layout */}
                  <div className="w-full lg:w-1/2 flex flex-col min-h-[180px] sm:min-h-[200px]">
                    <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-h-[2rem]">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 bg-coral/10 rounded-full flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-coral" />
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-foreground truncate min-w-0" title={highlight.title?.trim() || undefined}>
                        {highlight.title?.trim() || `Highlight ${index + 1}`}
                      </h3>
                    </div>
                    <div
                      className="mt-2 sm:mt-3 min-h-[80px] max-h-[280px] overflow-y-auto text-foreground/90 text-sm sm:text-base leading-relaxed break-words text-justify hyphens-auto rounded-lg border border-border/50 bg-background/50 p-3 sm:p-4 flex-1"
                      aria-label="Highlight description"
                    >
                      <p className="whitespace-pre-wrap">
                        {highlight.description?.trim() || "No description available."}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Vision Section */}
      {thingToDo.vision && thingToDo.vision.length > 0 && (
        <section className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 bg-muted/30">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 text-foreground"
            >
              Our Vision
            </motion.h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
              {thingToDo.vision.map((visionItem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={visionItem.image}
                      alt={visionItem.title}
                      className="w-full h-[250px] object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="p-4 sm:p-6 space-y-2 sm:space-y-3">
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">{visionItem.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                      {visionItem.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default ThingToDoDetail;
