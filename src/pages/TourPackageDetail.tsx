import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { usePublicTourPackageBySlug } from "@/hooks/usePublicData";
import { htmlToPlainText } from "@/lib/utils";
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


  // ✅ Hook එක use කරනවා
  const { data: tourPackage, isLoading, error } = usePublicTourPackageBySlug(slug);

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

  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": tourPackage.name,
    "description": tourPackage.shortDescription ? htmlToPlainText(tourPackage.shortDescription).substring(0, 160) : "",
    "image": tourPackage.heroImage,
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title={`${tourPackage.name} Tour Package`}
        description={tourPackage.shortDescription ? htmlToPlainText(tourPackage.shortDescription).substring(0, 160) : `Check out the ${tourPackage.name} tour package.`}
        image={tourPackage.heroImage}
        url={`/tour-packages/${tourPackage.slug}`}
        schema={schema}
      />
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
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-7xl">
          <Link
            to="/tour-packages"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6 sm:mb-8 md:mb-10 font-bold text-sm sm:text-base group"
            aria-label="Back to Tour Packages"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:-translate-x-1 shrink-0" />
            Back to Tour Packages
          </Link>

          {/* Package title - plain blue style like Back to Tour Packages */}
          <div className="text-center mb-10 sm:mb-12 md:mb-14">
            <h1 className="text-primary font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl">
              {tourPackage.name}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12">

            {/* Left Column - Main Content */}
            <div>
              <ItineraryBrief days={tourPackage.days} />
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

      {/* Highlights Section - reduced padding on small screens for wider content */}
      {tourPackage.days && tourPackage.days.length > 0 && (
        <section className="py-10 sm:py-12 md:py-16 lg:py-24 bg-sky-50 px-2 sm:px-4 md:px-6">
          <div className="container mx-auto max-w-7xl w-full">
            <div className="flex flex-col items-center mb-8 sm:mb-10 md:mb-12 lg:mb-16 text-center">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-blue-950 mb-3 sm:mb-4 max-w-xl mx-auto leading-tight">
                Highlights Of Your Journey
              </h2>
              <div className="flex gap-1 sm:gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-blue-500" />
                ))}
              </div>
            </div>

            <div className="max-w-6xl mx-auto w-full space-y-6 sm:space-y-8">
              {tourPackage.days.map((day, index) => {
                const dayImage = day.image || (dayImages[day.dayNumber]?.main) || dayImages[1]?.main || heroImage;
                return (
                  <ItineraryDayCard
                    key={day.id || `${day.dayNumber}-${index}`}
                    day={day}
                    image={dayImage}
                    isLast={index === tourPackage.days.length - 1}
                    fallbackImage={heroImage}
                  />
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center mt-10 sm:mt-12 md:mt-16 px-2"
            >
              <Link
                to={`/book/${tourPackage.slug}`}
                className="group relative inline-flex items-center justify-center gap-2 sm:gap-3 w-full sm:w-auto min-w-0 px-5 py-3.5 sm:px-6 sm:py-2.5 bg-blue-600 text-white rounded-full font-bold text-sm sm:text-base hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 sm:hover:-translate-y-1 max-w-xs sm:max-w-none"
              >
                Book now
                <span className="group-hover:translate-x-1 transition-transform duration-300 shrink-0">
                  <svg width="18" height="18" className="sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </span>
              </Link>
            </motion.div>
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
};

export default TourPackageDetail;
