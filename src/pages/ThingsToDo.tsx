import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { usePublicThingsToDoList } from "@/hooks/usePublicData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, Activity } from "lucide-react";
import heroImage from "@/assets/images/tour-packages/best-of-srilanka-hero.jpg";
import PageLoader from "@/components/PageLoader";

const ThingsToDo = () => {

    const { data, isLoading, error } = usePublicThingsToDoList();

    // Extract items from nested structure
    const thingsToDo = data?.items || [];
    // const meta = data.meta;


    if (isLoading) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <PageLoader />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={heroImage}
                        alt="Things to Do"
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
                        Memorable Experiences
                    </motion.p>
                    <motion.h1
                        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Things to Do
                    </motion.h1>
                    <motion.p
                        className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Discover the best activities and experiences Sri Lanka has to offer, from wildlife safaris to cultural tours
                    </motion.p>
                </div>
            </section>

            {/* Activities Grid */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {thingsToDo.length > 0 ? (
                            thingsToDo.map((activity, index) => (
                                <motion.div
                                    key={activity.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                    <Card className="overflow-hidden h-full flex flex-col group hover:shadow-xl transition-shadow duration-300">
                                        <div className="relative overflow-hidden">
                                            <img
                                                src={activity.heroImage}
                                                alt={activity.title}
                                                className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute top-4 left-4">
                                                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                                                    <Activity className="w-4 h-4" />
                                                    {activity.purpose}
                                                </span>
                                            </div>
                                        </div>
                                        <CardContent className="flex-1 flex flex-col p-6">
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                                                <div className="flex items-center gap-1">
                                                    <Clock className="w-4 h-4 text-primary" />
                                                    <span>{activity.duration}</span>
                                                </div>
                                            </div>
                                            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                                {activity.title}
                                            </h3>
                                            <p className="text-muted-foreground mb-4 flex-1 line-clamp-3">
                                                {activity.excerpt}
                                            </p>
                                            <div className="flex items-center justify-between mt-auto pt-4 border-t">
                                                <Link to={`/things-to-do/${activity.id}`} className="w-full">
                                                    <Button variant="ghost" size="sm" className="w-full group/btn text-primary hover:text-primary-foreground justify-between">
                                                        Explore Experience
                                                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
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
                                        <Activity className="w-10 h-10 text-muted-foreground" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">No Experiences Found</h3>
                                    <p className="text-muted-foreground mb-8">
                                        We are currently updating our experiences. Please check back later for exciting new activities in Sri Lanka.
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

export default ThingsToDo;
