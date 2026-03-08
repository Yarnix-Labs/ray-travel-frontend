import { useParams, Link, useNavigate, Navigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { usePublicDestinationBySlug } from "@/hooks/usePublicData";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, MapPin, Calendar, CheckCircle2, Navigation, Info, Clock, Globe, Sun, ChevronLeft, ChevronRight, Send } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import PageLoader from "@/components/PageLoader";
import { htmlToPlainText } from "@/lib/utils";


const DestinationDetail = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();


    // ✅ Hook එක use කරනවා
    const { data: destination, isLoading, error } = usePublicDestinationBySlug(slug);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <PageLoader />
            </div>
        );

    }

    if (error || !destination) {
        return <Navigate to="/destinations" replace />;
    }

    const schema = {
        "@context": "https://schema.org",
        "@type": "TouristDestination",
        "name": destination.title,
        "description": destination.content ? htmlToPlainText(destination.content).substring(0, 160) : "",
        "image": destination.coverImage,
        "url": `https://ravlankatravels.com/destinations/${destination.slug}`,
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            <SEO 
                title={`${destination.title} Destination Guide`}
                description={destination.content ? htmlToPlainText(destination.content).substring(0, 160) : `Explore the magical destination of ${destination.title} with Rav Lanka Travels.`}
                image={destination.coverImage}
                url={`/destinations/${destination.slug}`}
                schema={schema}
            />
            <Header />

            {/* Hero Section - responsive like Destinations list */}
            <section className="relative h-[40vh] min-h-[260px] sm:min-h-[320px] md:h-[50vh] md:min-h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img 
                        src={destination.coverImage} 
                        alt={destination.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>
            </section>

            {/* Main Content */}
            <section className="py-10 sm:py-14 md:py-20 relative overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-[300px] sm:w-[400px] md:w-[500px] h-[300px] sm:h-[400px] md:h-[500px] bg-primary/5 rounded-full blur-3xl -mr-32 sm:-mr-48 md:-mr-64 -mt-32 sm:-mt-48 md:-mt-64" />
                <div className="absolute bottom-0 left-0 w-[300px] sm:w-[400px] md:w-[500px] h-[300px] sm:h-[400px] md:h-[500px] bg-primary/5 rounded-full blur-3xl -ml-32 sm:-ml-48 md:-ml-64 -mb-32 sm:-mb-48 md:-mb-64" />

                <div className="container mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
                    <div className="grid lg:grid-cols-[1fr_400px] gap-10 md:gap-14 lg:gap-20">
                        {/* Left Column: Content */}
                        <div className="min-w-0">
                            <Link to="/destinations" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6 sm:mb-8 md:mb-10 font-bold text-sm sm:text-base group">
                                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:-translate-x-1 shrink-0" />
                                Back to Destinations
                            </Link>

                            {/* Detailed Description */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="mb-12 sm:mb-16 md:mb-20 min-w-0"
                            >
                                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 flex items-baseline gap-2 sm:gap-x-4 min-w-0">
                                    <span className="text-primary hero-title-script text-4xl sm:text-5xl md:text-6xl shrink-0">About</span>
                                    <span className="truncate min-w-0" title={destination?.title ?? undefined}>
                                        {destination?.title || "This Destination"}
                                    </span>
                                </h1>

                                {destination.content ? (
                                    <div className="relative pl-4 sm:pl-6 md:pl-8 border-l-2 border-primary/20 min-w-0">
                                        <p className="text-foreground/90 leading-relaxed text-sm sm:text-base md:text-lg break-words text-justify whitespace-pre-line">
                                            {htmlToPlainText(destination.content)}
                                        </p>
                                    </div>
                                ) : (
                                    <p className="text-foreground/90 leading-relaxed text-sm sm:text-base md:text-lg text-justify">
                                        No content available
                                    </p>
                                )}
                            </motion.div>

                            {/* Key Highlights Section - responsive layout and typography */}
                            {destination.keyHighlights && destination.keyHighlights.length > 0 && (
                                <div className="mb-12 sm:mb-16 md:mb-20 min-w-0 w-full">
                                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 md:mb-10 flex items-center gap-2 sm:gap-3 min-w-0">
                                        <span className="w-8 sm:w-10 md:w-12 h-1 bg-primary rounded-full shrink-0" />
                                        <span className="min-w-0 break-words" title="Key Highlights">Key Highlights</span>
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5 w-full min-w-0">
                                        {destination.keyHighlights.map((highlight, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, x: -20 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: idx * 0.1 }}
                                                className="flex items-start gap-2.5 sm:gap-4 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl md:rounded-3xl bg-muted/50 border border-border/50 hover:border-primary/30 hover:bg-card transition-all duration-300 group min-w-0 w-full"
                                            >
                                                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors flex-shrink-0">
                                                    <CheckCircle2 className="w-4 h-4 sm:w-6 sm:h-6" />
                                                </div>
                                                <div className="min-w-0 flex-1 overflow-hidden">
                                                    <h4 className="font-bold text-sm sm:text-lg md:text-xl mb-1 sm:mb-2 break-words leading-snug" title={highlight.title}>{highlight.title || "Highlight"}</h4>
                                                    <p className="text-foreground/90 text-sm sm:text-base break-words text-left sm:text-justify leading-relaxed line-clamp-4" title={highlight.description}>{highlight.description}</p>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Image Gallery */}
                            {/* {destination.gallery && destination.gallery.length > 0 && (
                                <div className="mb-16">
                                    <h3 className="text-3xl font-bold mb-10 flex items-center gap-3">
                                        <span className="w-12 h-1 bg-primary rounded-full" />
                                        Visual Gallery
                                    </h3>
                                    <div className="relative group/carousel px-4">
                                        <Carousel
                                            opts={{
                                                align: "start",
                                                loop: true,
                                            }}
                                            className="w-full"
                                        >
                                            <CarouselContent>
                                                {destination.gallery.map((img, i) => (
                                                    <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/2">
                                                        <motion.div
                                                            whileHover={{ scale: 1.02 }}
                                                            className="relative h-72 md:h-80 rounded-[2.5rem] overflow-hidden shadow-xl group cursor-grab active:cursor-grabbing"
                                                        >
                                                            <img
                                                                src={img}
                                                                alt={`${destination.name} gallery ${i}`}
                                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                            />
                                                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                                        </motion.div>
                                                    </CarouselItem>
                                                ))}
                                            </CarouselContent>
                                            <div className="flex justify-start gap-4 mt-8">
                                                <CarouselPrevious
                                                    className="static translate-y-0 h-10 w-10 rounded-full bg-primary/10 border-none hover:bg-primary hover:text-white transition-all duration-300"
                                                />
                                                <CarouselNext
                                                    className="static translate-y-0 h-10 w-10 rounded-full bg-primary/10 border-none hover:bg-primary hover:text-white transition-all duration-300"
                                                />
                                            </div>
                                        </Carousel>
                                    </div>
                                </div>
                            )} */}
                        </div>

                        {/* Right Column: Sidebar - no sticky on small screens to avoid content clipping */}
                        <div className="min-w-0">
                            <div className="static md:sticky md:top-24 space-y-6 sm:space-y-8">
                                <Card className="p-6 sm:p-8 md:p-10 border-none shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] bg-white overflow-hidden relative rounded-[2.5rem] sm:rounded-[3rem] min-w-0">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl" />
                                    <CardContent className="p-0 relative z-10 min-w-0 overflow-hidden">
                                        <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-5 text-[#1A2B3B] truncate min-w-0" title="Start Your Journey">Start Your Journey</h3>
                                        <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed break-words text-justify min-w-0">
                                            Ready to experience the magic of {destination?.title || "this destination"}? Let our travel experts craft the perfect itinerary for you.
                                        </p>

                                        <div className="space-y-6 sm:space-y-7 mb-8 sm:mb-10">
                                            {[
                                                { icon: Send, title: "Tailored Itineraries", desc: "Customized just for you" },
                                                { icon: Clock, title: "Best Timing", desc: "Optimized for your schedule" },
                                                { icon: CheckCircle2, title: "Expert Guides", desc: "Local knowledge & insights" }
                                            ].map((item, i) => (
                                                <div key={i} className="flex items-center gap-4 sm:gap-5">
                                                    <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-[#E6F7F7] flex items-center justify-center text-primary shrink-0 transition-transform hover:scale-105">
                                                        <item.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="font-bold text-[#1A2B3B] text-sm sm:text-base leading-tight">{item.title}</p>
                                                        <p className="text-xs sm:text-sm text-muted-foreground mt-1">{item.desc}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <Link to="/tour-packages">
                                            <Button className="w-full py-5 sm:py-7 md:py-8 text-base sm:text-lg font-bold shadow-xl shadow-primary/20 rounded-xl sm:rounded-2xl bg-primary hover:bg-primary/90 transition-all active:scale-[0.98]">
                                                Explore Packages
                                            </Button>
                                        </Link>
                                    </CardContent>
                                </Card>

                                {destination.explorerNote && (
                                    <div className="bg-primary/10 rounded-2xl sm:rounded-[2rem] md:rounded-[2.5rem] p-5 sm:p-6 md:p-8 border border-primary/20 relative overflow-visible min-w-0">
                                        {/* No backdrop-blur on small screens - avoids paint/clipping bugs */}
                                        <div className="absolute -top-8 -right-8 sm:-top-10 sm:-right-10 w-24 sm:w-32 h-24 sm:h-32 bg-primary/20 rounded-full blur-2xl z-0 pointer-events-none" aria-hidden />
                                        {/* Content always visible, no clipping */}
                                        <div className="relative z-10 overflow-visible">
                                            <Sun className="w-8 h-8 sm:w-10 sm:h-10 text-primary mb-3 sm:mb-5 shrink-0" />
                                            <h4 className="text-primary hero-title-script text-2xl sm:text-3xl mb-2 sm:mb-3" title="Explorer's Note">Explorer's Note</h4>
                                            <p className="text-sm sm:text-base leading-relaxed italic text-foreground/90 font-medium break-words text-justify">
                                                {destination.explorerNote}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default DestinationDetail;
