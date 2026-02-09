import { useParams, Link, useNavigate, Navigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { usePublicDestinationById } from "@/hooks/usePublicData";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, MapPin, Calendar, CheckCircle2, Navigation, Info, Clock, Globe, Sun, ChevronLeft, ChevronRight, Send } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import PageLoader from "@/components/PageLoader";


const DestinationDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    // String ID එක Number එකක් කරන්න
    const destinationId = id ? Number(id) : undefined;

    // ✅ Hook එක use කරනවා
    const { data: destination, isLoading, error } = usePublicDestinationById(destinationId);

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
    
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Header />

            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${destination.title})` }}
                >
                    <div className="absolute inset-0 bg-black/50" />
                </div>
                <motion.div
                    className="relative z-10 text-center text-white px-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">{destination.title}</h1>
                    {destination.title && (
                        <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
                            {destination.title}
                        </p>
                    )}
                </motion.div>
            </section>

            {/* Main Content */}
            <section className="py-20 relative overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -mr-64 -mt-64" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -ml-64 -mb-64" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-3 gap-16">
                        {/* Left Column: Content */}
                        <div className="lg:col-span-2">
                            <Link to="/destinations" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-10 font-bold group">
                                <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                                Back to Destinations
                            </Link>

                            {/* Detailed Description */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="mb-20"
                            >
                                <h2 className="text-4xl md:text-5xl font-bold mb-8 flex items-baseline gap-4">
                                    <span className="text-primary hero-title-script text-6xl">About</span>
                                    {destination.title}
                                </h2>

                                {/* {destination.title ? (
                                    <div className="space-y-12">
                                        {destination.aboutDetailed.map((section, idx) => (
                                            <div key={idx} className="relative pl-8 border-l-2 border-primary/20">
                                                {section.title && (
                                                    <h3 className="text-2xl font-bold mb-4 text-foreground/90">{section.title}</h3>
                                                )}
                                                <div className="space-y-4">
                                                    {section.content.map((para, pIdx) => (
                                                        <p key={pIdx} className="text-muted-foreground leading-relaxed text-lg">
                                                            {para}
                                                        </p>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-muted-foreground leading-relaxed text-xl">
                                        {destination.title}
                                    </p>
                                )} */}
                            </motion.div>

                            {/* Highlights Section */}
                            <div className="mb-20">
                                <h3 className="text-3xl font-bold mb-10 flex items-center gap-3">
                                    <span className="w-12 h-1 bg-primary rounded-full" />
                                    Key Highlights
                                </h3>
                                {/* <div className="grid md:grid-cols-2 gap-6">
                                    {destination.highlights.map((highlight, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.1 }}
                                            className="flex items-start gap-4 p-8 rounded-3xl bg-muted/50 border border-border/50 hover:border-primary/30 hover:bg-card transition-all duration-300 group"
                                        >
                                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                                                <CheckCircle2 className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-xl mb-2">{highlight}</h4>
                                                <p className="text-muted-foreground">One of the most remarkable features that makes {destination.title} a must-visit location.</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div> */}
                            </div>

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

                        {/* Right Column: Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-32 space-y-8">
                                <Card className="p-6 border-none shadow-2xl bg-white/80 backdrop-blur-xl overflow-hidden relative border border-black/[0.03] rounded-[2.5rem]">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl" />
                                    <CardContent className="p-0 relative z-10">
                                        <h3 className="text-2xl font-bold mb-5 text-[#1A2B3B]">Start Your Journey</h3>
                                        <p className="text-muted-foreground mb-6 text-base leading-relaxed">
                                            Ready to experience the magic of {destination.title}? Let our travel experts craft the perfect itinerary for you.
                                        </p>

                                        <div className="space-y-5 mb-8">
                                            {[
                                                { icon: Send, title: "Tailored Itineraries", desc: "Customized just for you" },
                                                { icon: Clock, title: "Best Timing", desc: "Optimized for your schedule" },
                                                { icon: CheckCircle2, title: "Expert Guides", desc: "Local knowledge & insights" }
                                            ].map((item, i) => (
                                                <div key={i} className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-xl bg-[#E6F7F7] flex items-center justify-center text-primary shrink-0 transition-transform hover:scale-105">
                                                        <item.icon className="w-6 h-6" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-[#1A2B3B] text-base">{item.title}</p>
                                                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <Link to="/tour-packages">
                                            <Button className="w-full py-6 text-lg font-bold shadow-xl shadow-primary/20 rounded-2xl bg-primary hover:bg-primary/90 transition-all active:scale-[0.98]">
                                                Explore Packages
                                            </Button>
                                        </Link>
                                    </CardContent>
                                </Card>

                                {/* Explorer's Note */}
                                <div className="bg-primary/10 backdrop-blur-md rounded-[2.5rem] p-8 border border-primary/20 relative overflow-hidden group">
                                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-colors" />
                                    <Sun className="w-10 h-10 text-primary mb-5 animate-pulse" />
                                    <h4 className="text-primary hero-title-script text-3xl mb-3">Explorer's Note</h4>
                                    <p className="text-base leading-relaxed italic text-muted-foreground font-medium">
                                        "Sri Lanka is best experienced slowly. Don't rush; let the rhythm of the island guide your soul. {destination.title} holds secrets that only reveal themselves to the patient traveler."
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
