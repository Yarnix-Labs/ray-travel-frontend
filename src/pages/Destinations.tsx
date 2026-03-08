import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Link, useSearchParams } from "react-router-dom";
import { usePublicDestinationsList } from "@/hooks/usePublicData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import heroImage from "@/assets/images/cover_image.jpg";
import PageLoader from "@/components/PageLoader";
import { useMemo } from "react";
import type { Destination } from "@/lib/data/destinations";

const Destinations = () => {
    const [searchParams] = useSearchParams();
    const [page, setPage] = useState(1);
    const { data, isLoading } = usePublicDestinationsList(page);

    const searchQuery = (searchParams.get("search") ?? "").trim().toLowerCase();
    const regionFilter = searchParams.get("region") ?? "";
    const typeFilter = searchParams.get("type") ?? "";

    const destinations = useMemo(() => {
        const raw = data?.items ?? [];
        if (!searchQuery && !regionFilter && !typeFilter) return raw;
        return raw.filter((dest: Destination) => {
            if (searchQuery) {
                const matchSearch =
                    dest.title?.toLowerCase().includes(searchQuery) ||
                    dest.excerpt?.toLowerCase().includes(searchQuery) ||
                    dest.location?.toLowerCase().includes(searchQuery) ||
                    (Array.isArray(dest.tags) && dest.tags.some((t: string) => t.toLowerCase().includes(searchQuery)));
                if (!matchSearch) return false;
            }
            if (regionFilter && !dest.location?.includes(regionFilter)) return false;
            if (typeFilter && (!Array.isArray(dest.tags) || !dest.tags.some((t: string) => t === typeFilter))) return false;
            return true;
        });
    }, [data?.items, searchQuery, regionFilter, typeFilter]);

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

    return (
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
            <SEO 
                title="Destinations in Sri Lanka"
                description="Explore top places to visit and plan your perfect Sri Lanka journey with Rav Lanka Travels."
                url="/destinations"
                image={heroImage}
            />
            <Header />

            {/* Hero Section */}
            <section className="relative h-[40vh] min-h-[260px] sm:min-h-[320px] md:h-[50vh] md:min-h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={heroImage}
                        alt="Destinations"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>
            </section>

            {/* Destinations Grid */}
            <section className="py-10 sm:py-14 md:py-24">
                <div className="container mx-auto max-w-6xl px-4">
                    {/* Page title and intro - same style as Tour packages */}
                    <div className="text-center mb-10 sm:mb-12 md:mb-14">
                        <h1 className="section-script text-3xl md:text-4xl lg:text-5xl">Destinations</h1>
                        <p className="text-muted-foreground text-sm sm:text-base mt-2 max-w-xl mx-auto">
                            Explore places to visit and plan your journey.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
                        {destinations.length > 0 ? (
                            destinations.map((dest, index) => (
                                <motion.div
                                    key={dest.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="min-w-0"
                                >
                                    <Card className="overflow-hidden h-full flex flex-col group hover:shadow-xl transition-shadow duration-300">
                                        <div className="relative overflow-hidden">
                                            <img
                                                src={dest.coverImage}
                                                alt={dest.title}
                                                className="w-full h-44 sm:h-48 md:h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 right-3 sm:right-4 min-w-0 max-w-[calc(100%-1.5rem)]">
                                                <span className="inline-block bg-primary text-primary-foreground px-2.5 py-0.5 rounded-full text-xs font-medium sm:px-3 sm:py-1 sm:text-sm truncate max-w-full" title={dest.title}>
                                                    {dest.title}
                                                </span>
                                            </div>
                                        </div>
                                        <CardContent className="flex-1 flex flex-col p-4 sm:p-5 md:p-6 min-w-0 overflow-hidden">
                                            <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 min-w-0">
                                                <div className="flex items-center gap-1 min-w-0 flex-1 overflow-hidden">
                                                    <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary shrink-0" />
                                                    <span className="block min-w-0 truncate" title={dest.bestTime}>Best Time: {dest.bestTime}</span>
                                                </div>
                                            </div>
                                            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 group-hover:text-primary transition-colors line-clamp-2 min-w-0 break-words [overflow-wrap:anywhere]" title={dest.title}>
                                                {dest.title}
                                            </h3>
                                            <p className="text-muted-foreground text-sm sm:text-base mb-3 sm:mb-4 flex-1 line-clamp-3 min-w-0 break-words [overflow-wrap:anywhere]">
                                                {dest.excerpt}
                                            </p>
                                            <div className="flex flex-wrap items-center justify-between mt-auto pt-3 sm:pt-4 border-t gap-2 min-w-0">
                                                <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground min-w-0 overflow-hidden">
                                                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary shrink-0" />
                                                    <span className="truncate">{dest.tourCount}+ Tours</span>
                                                </div>
                                                <Link to={`/destinations/${dest.slug}`} className="shrink-0">
                                                    <Button variant="ghost" size="sm" className="group/btn text-primary hover:text-primary-foreground text-xs sm:text-sm h-8 px-2 sm:h-9 sm:px-3">
                                                        See More
                                                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-0.5 sm:ml-1 transition-transform group-hover/btn:translate-x-1" />
                                                    </Button>
                                                </Link>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full py-14 sm:py-20 text-center">
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="max-w-md mx-auto"
                                >
                                    <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                                        <MapPin className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-muted-foreground" />
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">No Destinations Found</h3>
                                    <p className="text-muted-foreground text-sm sm:text-base mb-6 sm:mb-8">
                                        We are currently updating our destination guides. Please check back later for exciting new locations to explore.
                                    </p>
                                    <Link to="/">
                                        <Button size="sm" className="rounded-full px-6 sm:px-8 text-sm sm:text-base">
                                            Return Home
                                        </Button>
                                    </Link>
                                </motion.div>
                            </div>
                        )}

                    {/* Page numbers - modern pill navigation, right-aligned (show even when only 1 page) */}
                    {destinations.length > 0 && (
                        <div className="col-span-full mt-8 sm:mt-12 max-w-full overflow-x-auto">
                            <nav
                                role="navigation"
                                aria-label="Destinations pagination"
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
                    )}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Destinations;
