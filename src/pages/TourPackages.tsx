import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/images/cover_image.jpg";
import { usePublicTourPackagesList } from "@/hooks/usePublicData";
import PageLoader from "@/components/PageLoader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { htmlToPlainText } from "@/lib/utils";

const TourPackages = () => {
    const [page, setPage] = useState(1);
    const { data, isLoading, error } = usePublicTourPackagesList(page);

    const tourPackages = data?.items ?? [];
    const meta = data?.meta;
    const totalPages = meta?.totalPages ?? 1;
    const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);


    if (isLoading) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <PageLoader />
            </div>
        );
    }



    if (error) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <main className="container mx-auto px-4 py-10 sm:py-16">
                    <div className="text-center py-14 sm:py-20">
                        <h2 className="text-xl sm:text-2xl font-semibold text-destructive">Failed to load tour packages</h2>
                        <p className="mt-2 text-sm sm:text-base text-muted-foreground">Please try again later or contact us for assistance.</p>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background overflow-x-hidden">
            <SEO 
                title="Tour Packages"
                description="Explore our curated Sri Lanka tour packages tailored for every kind of traveler. Experience the best of Sri Lanka with Rav Lanka Travels."
                url="/tour-packages"
                image={heroImage}
            />
            <Header />

            {/* Hero Section */}
            <section className="relative h-[40vh] min-h-[260px] sm:min-h-[320px] md:h-[60vh] md:min-h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img 
                        src={heroImage} 
                        alt="Tour Packages" 
                        className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>
            </section>

            <section className="py-10 sm:py-14 md:py-24">
                <div className="container mx-auto max-w-6xl px-4">
                {/* Page title and intro - light blue script style */}
                <div className="text-center mb-10 sm:mb-12 md:mb-14">
                    <h1 className="section-script text-3xl md:text-4xl lg:text-5xl">Tour packages</h1>
                    <p className="text-muted-foreground text-sm sm:text-base mt-2 max-w-xl mx-auto">
                        Curated itineraries for every kind of traveler.
                    </p>
                </div>

                {tourPackages.length === 0 ? (
                    <div className="text-center py-14 sm:py-20">
                        <h2 className="text-xl sm:text-2xl font-semibold text-muted-foreground">No tour packages available at the moment.</h2>
                        <p className="mt-2 text-sm sm:text-base text-muted-foreground">Please check back later or contact us for custom inquiries.</p>
                    </div>
                ) : (
                    <>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
                            {tourPackages.map((tour, index) => (
                                <motion.div
                                    key={tour.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="min-w-0"
                                >
                                    <Card className="overflow-hidden h-full flex flex-col group hover:shadow-xl transition-shadow duration-300">
                                        <Link to={`/tour-packages/${tour.slug}`} className="block">
                                            <div className="relative overflow-hidden">
                                                <img
                                                    src={tour.heroImage}
                                                    alt={tour.name}
                                                    className="w-full h-44 sm:h-48 md:h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                                                />
                                                <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                                                    <span className="bg-primary text-primary-foreground px-2.5 py-0.5 rounded-full text-xs font-medium sm:px-3 sm:py-1 sm:text-sm">
                                                        {tour.totalDays} Days
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                        <CardContent className="flex-1 flex flex-col p-4 sm:p-5 md:p-6 min-w-0">
                                            <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">
                                                <div className="flex items-center gap-1 min-w-0">
                                                    <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary shrink-0" />
                                                    <span className="truncate">{tour.totalDays} Day{tour.totalDays !== 1 ? "s" : ""} Tour</span>
                                                </div>
                                            </div>
                                            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 group-hover:text-primary transition-colors line-clamp-2 min-w-0 break-words [overflow-wrap:anywhere]">
                                                {tour.name}
                                            </h3>
                                            <p className="text-muted-foreground text-sm sm:text-base mb-3 sm:mb-4 flex-1 line-clamp-3 min-w-0 break-words [overflow-wrap:anywhere]" title={htmlToPlainText(tour.shortDescription)}>
                                                {htmlToPlainText(tour.shortDescription)}
                                            </p>
                                            <div className="flex flex-wrap items-center justify-between mt-auto pt-3 sm:pt-4 border-t gap-2">
                                                <Link to={`/tour-packages/${tour.slug}`} className="w-full">
                                                    <Button variant="ghost" size="sm" className="w-full group/btn text-primary hover:text-primary-foreground justify-between text-xs sm:text-sm h-8 sm:h-9">
                                                        View Itinerary
                                                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform group-hover/btn:translate-x-1" />
                                                    </Button>
                                                </Link>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>

                        {/* Page numbers - modern pill navigation, right-aligned (show even when only 1 page) */}
                        <div className="mt-8 sm:mt-12 max-w-full overflow-x-auto">
                            <nav
                                role="navigation"
                                aria-label="Tour packages pagination"
                                className="ml-auto inline-flex items-center gap-0.5 p-0.5 sm:p-1 rounded-full bg-muted/60 border border-border/50 shadow-sm whitespace-nowrap"
                            >
                                {pageNumbers.map((num) => (
                                    <button
                                        key={num}
                                        type="button"
                                        onClick={() => setPage(num)}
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
                )}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default TourPackages;
