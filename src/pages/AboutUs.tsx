import { motion } from "framer-motion";
import { Users, Award, Globe, Heart } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import heroImage from "@/assets/images/cover_image.jpg";
import travelerBoarding from "@/assets/images/tour-packages/traveler-boarding.jpg";
import imgRiyas from "@/assets/images/team/I.M. Riyas — Managing Director.png";
import imgRamprakash from "@/assets/images/team/S. Ramprakash — Director.png";
import imgSriLatha from "@/assets/images/team/G. Sri Latha — Director.png";
import imgRavina from "@/assets/images/team/R. Ravina — Director.png";
import imgInfaza from "@/assets/images/team/M.I.F. Infaza — Travel Consultant.png";
import imgNuski from "@/assets/images/team/M.N. Nuski Ahamed — Travel Consultant.png";

const values = [
  {
    icon: Heart,
    title: "Passion for Travel",
    description: "We are passionate about sharing the beauty and culture of Sri Lanka with travelers from around the world."
  },
  {
    icon: Users,
    title: "Customer First",
    description: "Your satisfaction is our priority. We craft personalized experiences that exceed expectations."
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in all our services, from accommodation to guided tours."
  },
  {
    icon: Globe,
    title: "Sustainability",
    description: "We are committed to responsible tourism that benefits local communities and preserves nature."
  }
];

const team = [
  {
    name: "I.M. Riyas",
    role: "Managing Director",
    image: imgRiyas
  },
  {
    name: "S. Ramprakash",
    role: "Director",
    image: imgRamprakash
  },
  {
    name: "G. Sri Latha",
    role: "Director",
    image: imgSriLatha,
    objectPosition: "object-top"
  },
  {
    name: "R. Ravina",
    role: "Director",
    image: imgRavina
  },
  {
    name: "M.I.F. Infaza",
    role: "Travel Consultant",
    image: imgInfaza
  },
  {
    name: "M.N. Nuski Ahamed",
    role: "Travel Consultant",
    image: imgNuski
  }
];

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="About Rav Lanka Travels"
        description="Learn more about Rav Lanka Travels, our story, our dedicated team, and our commitment to providing unforgettable Sri Lanka tours."
        url="/about"
        image={heroImage}
      />
      <Header />

      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[260px] sm:min-h-[320px] md:h-[60vh] md:min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="About Rav Lanka Travels" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      </section>

      {/* Page title and intro - same style as Tour packages */}
      <section className="pt-10 sm:pt-14 md:pt-16 pb-4 sm:pb-6 md:pb-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-4 sm:mb-6">
            <h1 className="section-script text-3xl md:text-4xl lg:text-5xl">About us</h1>
            <p className="text-foreground/90 text-sm sm:text-base mt-2 max-w-xl mx-auto">
              Get to know our story, values and team.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="pt-4 sm:pt-6 md:pt-8 pb-10 sm:pb-14 md:pb-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-foreground">Our Story</h2>
            <p className="text-base sm:text-lg text-foreground/90 leading-relaxed mb-4 sm:mb-6 text-justify">
              Founded in 2015, RAV Lanka Travels began with a simple mission: to share the breathtaking beauty 
              and rich cultural heritage of Sri Lanka with travelers from around the globe. What started as a 
              small family business has grown into one of Sri Lanka's most trusted travel agencies.
            </p>
            <p className="text-base sm:text-lg text-foreground/90 leading-relaxed text-justify">
              With over 8 years of experience and thousands of happy travelers, we pride ourselves on creating 
              unforgettable journeys that go beyond typical tourism. Our deep local knowledge, personalized 
              service, and commitment to sustainable travel set us apart.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-10 sm:py-14 md:py-16 px-4 bg-muted/20">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 text-foreground"
          >
            Our Values
          </motion.h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-5 sm:p-6 md:p-8 rounded-2xl bg-background border border-border/60 shadow-md hover:shadow-xl hover:border-coral/20 transition-all duration-300 h-full flex flex-col"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-coral/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shrink-0">
                  <value.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-coral" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1.5 sm:mb-2">{value.title}</h3>
                <p className="text-sm sm:text-base text-foreground/90 flex-1">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-10 sm:py-14 md:py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 text-foreground"
          >
            Meet Our Team
          </motion.h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative mb-4">
                  {/* Outer ring */}
                  <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full p-[3px] bg-gradient-to-br from-coral/60 to-coral/20 shadow-lg group-hover:shadow-coral/30 transition-shadow duration-300">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className={`w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-500 ${member.objectPosition ?? "object-center"}`}
                      />
                    </div>
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">{member.name}</h3>
                <p className="text-xs sm:text-sm text-coral font-medium mt-0.5">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-10 sm:py-14 md:py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-12 items-center"
          >
            <div className="w-full lg:w-1/2">
              <img 
                src={travelerBoarding} 
                alt="Our Vision"
                className="w-full h-[260px] sm:h-[320px] md:h-[360px] lg:h-[400px] object-cover rounded-2xl shadow-xl"
              />
            </div>
            <div className="w-full lg:w-1/2 space-y-4 sm:space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Our Vision</h2>
              <p className="text-foreground/90 leading-relaxed text-base sm:text-lg text-justify">
                To be the leading travel partner for exploring Sri Lanka, known for creating authentic, 
                sustainable, and transformative travel experiences that connect people with the heart and 
                soul of this beautiful island.
              </p>
              <p className="text-foreground/90 leading-relaxed text-base sm:text-lg text-justify">
                We envision a future where every traveler leaves Sri Lanka with not just memories, but 
                a deeper understanding and appreciation for its diverse cultures, stunning landscapes, 
                and warm-hearted people.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;
