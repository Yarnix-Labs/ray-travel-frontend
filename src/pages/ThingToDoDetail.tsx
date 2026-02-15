import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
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



  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section - responsive like ThingsToDo page */}
      <section className="relative h-[40vh] min-h-[260px] sm:min-h-[320px] md:h-[50vh] md:min-h-[400px] lg:h-[60vh] flex items-center justify-center overflow-hidden pt-16 sm:pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${thingToDo.coverImage})` }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
      </section>

      {/* Overview Section - left-aligned for consistency across all thingstodo detail pages */}
      <section className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-left"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-foreground">Overview</h2>
            <div
              className="prose prose-sm sm:prose-base prose-lg max-w-none text-left text-muted-foreground leading-relaxed break-words [&_p]:mb-3 [&_p:last-child]:mb-0 [&_p]:break-words [&_li]:break-words [&_td]:break-words"
              dangerouslySetInnerHTML={{ __html: thingToDo.content || "" }}
            />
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

      {/* Experience Highlights Section */}
      {thingToDo.experienceHighlight && thingToDo.experienceHighlight.length > 0 && (
        <section className="py-10 sm:py-14 md:py-16 px-4 sm:px-6">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 text-foreground"
            >
              Experience Highlights
            </motion.h2>

            <div className="space-y-16 sm:space-y-24">
              {thingToDo.experienceHighlight.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 items-center`}
                >
                  {/* Image */}
                  <div className="w-full lg:w-1/2 relative">
                    <div className="relative overflow-hidden rounded-2xl shadow-xl">
                      <img
                        src={highlight.image}
                        alt={highlight.title}
                        className="w-full h-[300px] md:h-[400px] object-cover transition-transform duration-700 hover:scale-110"
                      />
                      <div className="absolute top-4 left-4 bg-coral text-white px-4 py-2 rounded-full text-sm font-semibold">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="w-full lg:w-1/2 space-y-3 sm:space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-coral/10 rounded-full flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-coral" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground">{highlight.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                      {highlight.description}
                    </p>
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
