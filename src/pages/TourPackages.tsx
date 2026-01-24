import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StatsSection } from "@/components/sections/StatsSection";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/images/sigiriyaDestination.jpg";

// Placeholder data - replace with actual API call later
const tourPackages = [
    {
        id: 1,
        title: "Best of Sri Lanka",
        slug: "best-of-sri-lanka",
        image: "/images/sigiriya.jpg",
        description: "Experience the ultimate Sri Lankan adventure covering cultural triangles, hill country, and pristine beaches.",
        duration: "10 Days",
        price: "$1200",
    },
    {
        id: 2,
        title: "Cultural Triangle",
        slug: "cultural-triangle",
        image: "/images/temple.jpg",
        description: "Immerse yourself in the rich history and heritage of Sri Lanka's ancient cities.",
        duration: "5 Days",
        price: "$600",
    },
    {
        id: 3,
        title: "Beach Paradise",
        slug: "beach-paradise",
        image: "/images/beach.jpg",
        description: "Relax and rejuvenate on the golden sands of Sri Lanka's most beautiful coastlines.",
        duration: "7 Days",
        price: "$850",
    },
];

const TourPackages = () => {
    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${heroImage})` }}
                >
                    <div className="absolute inset-0 bg-black/50" />
                </div>
                <motion.div
                    className="relative z-10 text-center text-white px-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 font-display">Tour Packages</h1>
                    <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
                        Discover our carefully curated holiday packages designed to give you the best experience of Sri Lanka.
                    </p>
                </motion.div>
            </section>

            <main className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tourPackages.map((tour, index) => (
                        <motion.div
                            key={tour.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Link
                                to={`/tour-packages/${tour.slug}`}
                                className="group block bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 h-full flex flex-col"
                            >
                                <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                                    {/* Placeholder for image if real one fails */}
                                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-muted">
                                        Image
                                    </div>
                                    {/* <img 
                    src={tour.image} 
                    alt={tour.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  /> */}
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="inline-block px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full">
                                            {tour.duration}
                                        </span>
                                        <span className="text-lg font-bold text-primary">
                                            {tour.price}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                        {tour.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-grow">
                                        {tour.description}
                                    </p>
                                    <div className="flex items-center text-primary font-medium text-sm group-hover:translate-x-1 transition-transform mt-auto">
                                        View Itinerary <ArrowRight className="w-4 h-4 ml-1" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </main>

            <StatsSection
                title="Curated Travel Experiences"
                description="Our tour packages are carefully crafted to provide you with the most authentic and enriching Sri Lankan journey. From logistics to local insights, we handle everything."
                stats={[
                    { label: "Happy Travelers", count: "5000+", sub: "Satisfied clients" },
                    { label: "Total Tours", count: "150+", sub: "Unique packages" },
                    { label: "Local Guides", count: "25+", sub: "Expert knowledge" },
                    { label: "Year-Round", count: "365", sub: "Days of adventure" }
                ]}
            />
            <Footer />
        </div>
    );
};

export default TourPackages;
