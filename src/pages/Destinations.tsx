import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { usePublicDestinationsList } from "@/hooks/usePublicData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import heroImage from "@/assets/images/tour-packages/best-of-srilanka-hero.jpg";
import PageLoader from "@/components/PageLoader";

const Destinations = () => {
    const { data, isLoading, error } = usePublicDestinationsList();

    // Extract items from nested structure
    const destinations = data?.items || [];
    // const meta = data.meta;

 console.log("🔍 Destinations Hook State:", {
        isLoading,
        error,
        data: destinations,
        dataLength: destinations?.length,
    });


    if (isLoading) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <PageLoader />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Header />

            {/* Hero Section */}
            <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={heroImage}
                        alt="Destinations"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>
                <div className="relative z-10 text-center text-white px-4">
                    <motion.p
                        className="font-caveat text-2xl md:text-3xl text-primary mb-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        Explore Sri Lanka
                    </motion.p>
                    <motion.h1
                        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Our Destinations
                    </motion.h1>
                    <motion.p
                        className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        From ancient fortresses to misty mountains and golden beaches, discover the miracles of the pearl of the Indian Ocean
                    </motion.p>
                </div>
            </section>

            {/* Destinations Grid */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {destinations.length > 0 ? (
                            destinations.map((dest, index) => (
                                <motion.div
                                    key={dest.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                    <Card className="overflow-hidden h-full flex flex-col group hover:shadow-xl transition-shadow duration-300">
                                        <div className="relative overflow-hidden">
                                            <img
                                                src={dest.coverImage}
                                                alt={dest.title}
                                                className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute top-4 left-4">
                                                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                                                    {dest.title}
                                                </span>
                                            </div>
                                        </div>
                                        <CardContent className="flex-1 flex flex-col p-6">
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="w-4 h-4 text-primary" />
                                                    <span>Best Time: {dest.title}</span>
                                                </div>
                                            </div>
                                            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                                {dest.title}
                                            </h3>
                                            <p className="text-muted-foreground mb-4 flex-1 line-clamp-3">
                                                {dest.excerpt}
                                            </p>
                                            <div className="flex items-center justify-between mt-auto pt-4 border-t">
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <MapPin className="w-4 h-4 text-primary" />
                                                    <span>{dest.title}+ Tours</span>
                                                </div>
                                               <Link to={`/destinations/${dest.id}`}>
                                                    <Button variant="ghost" size="sm" className="group/btn text-primary hover:text-primary-foreground">
                                                        See More
                                                        <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                                                    </Button>
                                                </Link>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full py-20 text-center">
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="max-w-md mx-auto"
                                >
                                    <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                                        <MapPin className="w-10 h-10 text-muted-foreground" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">No Destinations Found</h3>
                                    <p className="text-muted-foreground mb-8">
                                        We are currently updating our destination guides. Please check back later for exciting new locations to explore.
                                    </p>
                                    <Link to="/">
                                        <Button className="rounded-full px-8">
                                            Return Home
                                        </Button>
                                    </Link>
                                </motion.div>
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
