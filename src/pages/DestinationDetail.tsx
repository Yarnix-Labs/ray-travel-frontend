import { useParams, Link, Navigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { getDestinationBySlug } from "@/lib/data/destinations";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, MapPin, Calendar, CheckCircle2, Navigation, Info } from "lucide-react";

const DestinationDetail = () => {
    const { slug } = useParams<{ slug: string }>();
    const destination = slug ? getDestinationBySlug(slug) : undefined;

    if (!destination) {
        return <Navigate to="/destinations" replace />;
    }

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Header />

            {/* Hero Section */}
            <section className="relative h-[70vh] min-h-[600px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={destination.image}
                        alt={destination.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-black/40" />
                </div>
                <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-md px-6 py-2 rounded-full border border-primary/30 mb-8"
                    >
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="text-primary font-bold tracking-widest uppercase text-sm">{destination.subtitle}</span>
                    </motion.div>
                    <motion.h1
                        className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        {destination.name}
                    </motion.h1>
                    <motion.div
                        className="flex flex-wrap items-center justify-center gap-8 text-white/90"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <div className="flex items-center gap-3 bg-white/10 px-6 py-3 rounded-2xl backdrop-blur-sm">
                            <Calendar className="w-6 h-6 text-primary" />
                            <div className="text-left">
                                <p className="text-xs text-white/60 uppercase font-bold">Best Time</p>
                                <p className="font-semibold">{destination.bestTimeToVisit}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 bg-white/10 px-6 py-3 rounded-2xl backdrop-blur-sm">
                            <Info className="w-6 h-6 text-primary" />
                            <div className="text-left">
                                <p className="text-xs text-white/60 uppercase font-bold">Available Tours</p>
                                <p className="font-semibold">{destination.tours}+ Packages</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-3 gap-16">
                        {/* Left Column: Content */}
                        <div className="lg:col-span-2">
                            <Link to="/destinations" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-10 font-bold group">
                                <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                                Back to Destinations
                            </Link>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="prose prose-xl max-w-none mb-16"
                            >
                                <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
                                    <span className="w-12 h-1 bg-primary rounded-full" />
                                    About {destination.name}
                                </h2>
                                <p className="text-muted-foreground leading-relaxed text-xl mb-12">
                                    {destination.description}
                                </p>

                                <h3 className="text-3xl font-bold mb-10">Highlights & Landmarks</h3>
                                <div className="grid md:grid-cols-2 gap-8 mb-16">
                                    {destination.highlights.map((highlight, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.1 }}
                                            className="flex items-start gap-4 p-6 rounded-2xl bg-muted/50 border border-border/50 hover:border-primary/30 transition-colors"
                                        >
                                            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
                                            <div>
                                                <h4 className="font-bold text-lg mb-1">{highlight}</h4>
                                                <p className="text-sm text-muted-foreground">Discover the unique charm and history of this iconic landmark.</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Image Gallery */}
                            {destination.gallery && destination.gallery.length > 0 && (
                                <div className="mb-16">
                                    <h3 className="text-3xl font-bold mb-10 flex items-center gap-3">
                                        <span className="w-12 h-1 bg-primary rounded-full" />
                                        Visual Journey
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {destination.gallery.map((img, i) => (
                                            <motion.div
                                                key={i}
                                                whileHover={{ scale: 1.02 }}
                                                className="relative h-80 rounded-3xl overflow-hidden shadow-xl"
                                            >
                                                <img src={img} alt={`${destination.name} gallery ${i}`} className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-black/20 hover:bg-black/0 transition-colors duration-500" />
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Right Column: Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-32 space-y-8">
                                <Card className="p-8 border-none shadow-2xl bg-card/80 backdrop-blur-md overflow-hidden relative">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-3xl" />
                                    <CardContent className="p-0 relative z-10">
                                        <h3 className="text-2xl font-bold mb-6">Plan Your Trip</h3>
                                        <p className="text-muted-foreground mb-8">
                                            Ready to experience the magic of {destination.name}? Let our experts craft the perfect itinerary for you.
                                        </p>
                                        <div className="space-y-4 mb-10">
                                            <div className="flex items-center gap-4 text-sm">
                                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                                    <Navigation className="w-5 h-5 text-primary" />
                                                </div>
                                                <div>
                                                    <p className="font-bold">Tailored Itineraries</p>
                                                    <p className="text-muted-foreground">Customized just for you</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4 text-sm">
                                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                                    <CheckCircle2 className="w-5 h-5 text-primary" />
                                                </div>
                                                <div>
                                                    <p className="font-bold">Expert Guides</p>
                                                    <p className="text-muted-foreground">Local knowledge & insights</p>
                                                </div>
                                            </div>
                                        </div>
                                        <Link to="/contact">
                                            <Button className="w-full py-6 text-lg font-bold shadow-lg shadow-primary/20">
                                                Enquire Now
                                            </Button>
                                        </Link>
                                    </CardContent>
                                </Card>

                                {/* Related Tours Promo */}
                                <div className="bg-primary/5 rounded-3xl p-8 border border-primary/10">
                                    <h4 className="text-xl font-bold mb-4 italic font-caveat text-primary text-2xl">Explorer's Note</h4>
                                    <p className="text-sm leading-relaxed italic text-muted-foreground">
                                        "Sri Lanka is best experienced slowly. Don't rush; let the rhythm of the island guide your soul. {destination.name} holds secrets that only reveal themselves to the patient traveler."
                                    </p>
                                </div>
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
