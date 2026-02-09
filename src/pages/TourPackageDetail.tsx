import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { usePublicTourBySlug } from "@/hooks/usePublicData";
import { ItineraryBrief } from "@/components/tours/ItineraryBrief";
import { PackageDescription } from "@/components/tours/PackageDescription";
import { TourDetailsSidebar } from "@/components/tours/TourDetailsSidebar";
import { ItineraryDayCard } from "@/components/tours/ItineraryDayCard";
import PageLoader from "@/components/PageLoader";

// Import images
import heroImage from "@/assets/images/tour-packages/best-of-srilanka-hero.jpg";
import negomboBeach from "@/assets/images/tour-packages/negombo-beach.jpg";
import fishingBoat from "@/assets/images/tour-packages/fishing-boat.jpg";
import dambullaTemple from "@/assets/images/tour-packages/dambulla-temple.jpg";
import buddhaStatue from "@/assets/images/tour-packages/buddha-statue.jpg";
import elephantRide from "@/assets/images/tour-packages/elephant-ride.jpg";
import sigiriyaRock from "@/assets/images/tour-packages/sigiriya-rock.jpg";
import teaEstate from "@/assets/images/tour-packages/tea-estate.jpg";
import waterfall from "@/assets/images/tour-packages/waterfall.jpg";
import leopardYala from "@/assets/images/tour-packages/leopard-yala.jpg";
import safariSunset from "@/assets/images/tour-packages/safari-sunset.jpg";
import travelerBoarding from "@/assets/images/tour-packages/traveler-boarding.jpg";
import mountainHiker from "@/assets/images/tour-packages/mountain-hiker.jpg";

// Map day to images
const dayImages: Record<number, { main: string; secondary: string }> = {
  1: { main: negomboBeach, secondary: fishingBoat },
  2: { main: dambullaTemple, secondary: buddhaStatue },
  3: { main: elephantRide, secondary: sigiriyaRock },
  4: { main: teaEstate, secondary: waterfall },
  5: { main: leopardYala, secondary: safariSunset },
  6: { main: negomboBeach, secondary: fishingBoat },
};

const TourPackageDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: tourPackage, isLoading, error } = usePublicTourBySlug(slug);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <PageLoader />
      </div>
    );
  }

  if (error || !tourPackage) {
    return <Navigate to="/tour-packages" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px]">
        <div className="absolute inset-0">
          <img
            src={tourPackage.heroImage}
            alt={tourPackage.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase tracking-wide"
          >
            {tourPackage.name}
          </motion.h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12">

            {/* Left Column - Main Content */}
            <div>
              <ItineraryBrief days={tourPackage.itinerary} />
              <PackageDescription packageData={tourPackage} />
            </div>

            {/* Right Column - Sidebar */}
            <div className="relative">
              <div className="space-y-8">
                <TourDetailsSidebar packageData={tourPackage} />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 md:py-24 bg-sky-50 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col items-center mb-12 md:mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-4">
              Highlights Of Your Journey
            </h2>
            <div className="flex gap-1.5">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              ))}
            </div>
          </div>

          <div className="max-w-6xl mx-auto space-y-8">
            {tourPackage.itinerary.map((day, index) => {
              const images = dayImages[day.day] || dayImages[1];
              // Using main image for the card
              return (
                <ItineraryDayCard
                  key={day.day}
                  day={day}
                  image={images.main}
                  isLast={index === tourPackage.itinerary.length - 1}
                />
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center mt-12 md:mt-16"
          >
            <Link
              to={`/book/${tourPackage.slug}`}
              className="group relative inline-flex items-center gap-3 px-6 py-2.5 bg-blue-600 text-white rounded-full font-bold text-base hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Book This Package
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 md:py-24 bg-muted/30 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row gap-12 items-center"
          >
            <div className="flex-1">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={travelerBoarding}
                  alt="Our Vision"
                  className="w-full h-80 md:h-96 object-cover"
                />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                {tourPackage.vision.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {tourPackage.vision.description}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-24 md:py-32">
        <div className="absolute inset-0">
          <img
            src={mountainHiker}
            alt="Contact background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative container mx-auto max-w-6xl px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-white/80 uppercase tracking-widest text-sm mb-2">
                WE'D LOVE TO HEAR FROM YOU
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Contact Us
              </h2>
              <div className="w-16 h-1 bg-red-500 mb-6" />
              <p className="text-white/80 leading-relaxed mb-8">
                For inquiries, assistance, or travel-related questions, reach out to RAV Lanka Travels Help Center. Connect via email or visit our office. We're here to make your Sri Lankan adventure seamless.
              </p>
              <div>
                <p className="text-white/80 uppercase tracking-widest text-sm mb-4">
                  SOCIAL NETWORKS
                </p>
                <div className="space-y-3">
                  <a href="#" className="flex items-center gap-3 text-white hover:text-primary transition-colors">
                    <span className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm">f</span>
                    RAVLankaTravels
                  </a>
                  <a href="#" className="flex items-center gap-3 text-white hover:text-primary transition-colors">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 flex items-center justify-center text-sm">📷</span>
                    RAVLankaTravels
                  </a>
                  <a href="#" className="flex items-center gap-3 text-white hover:text-primary transition-colors">
                    <span className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-sm">🦉</span>
                    RAVLankaTravels
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">
                Send Us A Message
              </h3>
              <div className="w-16 h-1 bg-red-500 mb-6" />
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 bg-white/90 rounded-lg border-0 focus:ring-2 focus:ring-primary"
                />
                <input
                  type="email"
                  placeholder="someone@example.com"
                  className="w-full px-4 py-3 bg-white/90 rounded-lg border-0 focus:ring-2 focus:ring-primary"
                />
                <textarea
                  placeholder="Message"
                  rows={4}
                  className="w-full px-4 py-3 bg-white/90 rounded-lg border-0 focus:ring-2 focus:ring-primary resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-foreground text-background rounded-full font-medium hover:bg-foreground/90 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TourPackageDetail;
