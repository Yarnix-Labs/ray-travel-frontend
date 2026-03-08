import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { usePublicThingsToDoList } from "@/hooks/usePublicData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, ArrowRight, Activity, ImageOff } from "lucide-react";
import heroImage from "@/assets/images/cover_image.jpg";
import PageLoader from "@/components/PageLoader";
import type { ThingToDo } from "@/lib/data/thingsToDo";

/** If duration is only a number (e.g. "3"), show with "hours"; otherwise show as-is. */
function formatDuration(duration: string | undefined): string {
    if (!duration?.trim()) return "—";
    const trimmed = duration.trim();
    if (/^\d+$/.test(trimmed)) return `${trimmed} hours`;
    return trimmed;
}

/** Fixed-height image: heroImage, then coverImage (same as detail page), then placeholder. */
function ActivityCardImage({ activity, className }: { activity: ThingToDo; className?: string }) {
    const [failed, setFailed] = useState(false);
    const src = activity.heroImage?.trim() || activity.coverImage?.trim() || "";
    const alt = (activity.title || "Experience").slice(0, 100);
    const showPlaceholder = !src || failed;

    return (
        <div className={`w-full h-44 sm:h-48 md:h-52 shrink-0 bg-muted ${className ?? ""}`}>
            {showPlaceholder ? (
                <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 text-muted-foreground px-3">
                    <ImageOff className="w-8 h-8 sm:w-10 sm:h-10" aria-hidden />
                    <span className="text-xs sm:text-sm font-medium text-center line-clamp-2 break-words" title={activity.title}>
                        {activity.title || "Experience"}
                    </span>
                </div>
            ) : (
                <img
                    src={src}
                    alt={alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={() => setFailed(true)}
                />
            )}
        </div>
    );
}

const ThingsToDo = () => {
    const [page, setPage] = useState(1);
    const { data, isLoading } = usePublicThingsToDoList(page);

    const thingsToDo = data?.items ?? [];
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
        <div className="min-h-screen bg-background overflow-x-hidden">
            <SEO 
                title="Things to Do in Sri Lanka"
                description="Discover unforgettable experiences and the best activities for your trip to Sri Lanka with Rav Lanka Travels."
                url="/things-to-do"
                image={heroImage}
            />
            <Header />

            {/* Hero Section */}
            <section className="relative h-[40vh] min-h-[260px] sm:min-h-[320px] md:h-[50vh] md:min-h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={heroImage}
                        alt="Things to Do"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>
            </section>

            {/* Activities Grid */}
            <section className="py-10 sm:py-14 md:py-24">
                <div className="container mx-auto max-w-6xl px-4">
                    {/* Page title and intro - same style as Tour packages */}
                    <div className="text-center mb-10 sm:mb-12 md:mb-14">
                        <h1 className="section-script text-3xl md:text-4xl lg:text-5xl">Things to do</h1>
                        <p className="text-muted-foreground text-sm sm:text-base mt-2 max-w-xl mx-auto">
                            Discover experiences and activities for your trip.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
                        {thingsToDo.length > 0 ? (
                            thingsToDo.map((activity, index) => (
                                <motion.div
                                    key={activity.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="min-w-0"
                                >
                                    <Card className="overflow-hidden h-full flex flex-col group hover:shadow-xl transition-shadow duration-300">
                                        <div className="relative overflow-hidden">
                                            <ActivityCardImage activity={activity} />
                                            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 min-w-0">
                                                <span className="bg-primary text-primary-foreground px-2.5 py-0.5 rounded-full text-xs font-medium inline-flex items-center gap-1 sm:px-3 sm:py-1 sm:text-sm w-fit max-w-full">
                                                    <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden />
                                                    <span className="truncate" title={activity.purpose || undefined}>
                                                        {activity.purpose?.trim() || "Experience"}
                                                    </span>
                                                </span>
                                            </div>
                                        </div>
                                        <CardContent className="flex-1 flex flex-col p-4 sm:p-5 md:p-6 min-w-0">
                                            <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 min-w-0">
                                                <div className="flex items-center gap-1 min-w-0">
                                                    <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary shrink-0" aria-hidden />
                                                    <span className="truncate">
                                                        {formatDuration(activity.duration?.trim())}
                                                    </span>
                                                </div>
                                            </div>
                                            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 group-hover:text-primary transition-colors line-clamp-2 min-w-0 break-words [overflow-wrap:anywhere]" title={activity.title || undefined}>
                                                {activity.title?.trim() || "Untitled experience"}
                                            </h3>
                                            <p className="text-muted-foreground text-sm sm:text-base mb-3 sm:mb-4 flex-1 line-clamp-3 min-h-[1.25rem] min-w-0 break-words [overflow-wrap:anywhere]" title={activity.excerpt ?? undefined}>
                                                {activity.excerpt?.trim() || "—"}
                                            </p>
                                            <div className="flex flex-wrap items-center justify-between mt-auto pt-3 sm:pt-4 border-t gap-2">
                                                <Link to={`/things-to-do/${activity.slug}`} className="w-full">
                                                    <Button variant="ghost" size="sm" className="w-full group/btn text-primary hover:text-primary-foreground justify-between text-xs sm:text-sm h-8 sm:h-9">
                                                        Explore Experience
                                                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform group-hover/btn:translate-x-1" />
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
                                        <Activity className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-muted-foreground" />
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">No Experiences Found</h3>
                                    <p className="text-muted-foreground text-sm sm:text-base mb-6 sm:mb-8">
                                        We are currently updating our experiences. Please check back later for exciting new activities in Sri Lanka.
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
                    {thingsToDo.length > 0 && (
                        <div className="col-span-full mt-8 sm:mt-12 max-w-full overflow-x-auto">
                            <nav
                                role="navigation"
                                aria-label="Things to do pagination"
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

export default ThingsToDo;
