import { motion, useScroll, useTransform } from "framer-motion";
import { Users, Award, Globe, Heart, ArrowRight, Quote } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import heroImage from "@/assets/images/cover_image.jpg";
import travelerBoarding from "@/assets/images/tour-packages/traveler-boarding.jpg";
import ourVision from "@/assets/images/team/our-visioon.jpg";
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
    description: "We are passionate about sharing the beauty and culture of Sri Lanka with travelers from around the world.",
    stat: "10+ Years",
    statLabel: "of excellence"
  },
  {
    icon: Users,
    title: "Customer First",
    description: "Your satisfaction is our priority. We craft personalized experiences that exceed expectations.",
    stat: "5,000+",
    statLabel: "happy travelers"
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in all our services, from accommodation to guided tours.",
    stat: "100%",
    statLabel: "satisfaction rate"
  },
  {
    icon: Globe,
    title: "Sustainability",
    description: "We are committed to responsible tourism that benefits local communities and preserves nature.",
    stat: "50+",
    statLabel: "local partners"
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
    role: "Managing Director",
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
      <section className="relative h-[35vh] min-h-[200px] xs:min-h-[240px] sm:min-h-[320px] md:h-[60vh] md:min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="About Rav Lanka Travels"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      </section>

      {/* Page title and intro */}
      <section className="pt-8 sm:pt-14 md:pt-16 pb-3 sm:pb-6 md:pb-8 px-3 sm:px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-3 sm:mb-6">
            <h1 className="section-script text-2xl sm:text-3xl md:text-4xl lg:text-5xl">About us</h1>
            <p className="text-foreground/90 text-xs sm:text-base mt-1.5 max-w-xl mx-auto">
              Get to know our story, values and team.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="pt-3 sm:pt-6 md:pt-8 pb-8 sm:pb-14 md:pb-16 px-3 sm:px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-xl sm:text-3xl font-bold mb-3 sm:mb-6 text-foreground">Our Story</h2>
            <p className="text-sm sm:text-lg text-foreground/90 leading-relaxed mb-3 sm:mb-6 text-justify">
              Founded in 2015, RAV Lanka Travels began with a simple mission: to share the breathtaking beauty
              and rich cultural heritage of Sri Lanka with travelers from around the globe. What started as a
              small family business has grown into one of Sri Lanka's most trusted travel agencies.
            </p>
            <p className="text-sm sm:text-lg text-foreground/90 leading-relaxed text-justify">
              With over 10 years of experience and thousands of happy travelers, we pride ourselves on creating
              unforgettable journeys that go beyond typical tourism. Our deep local knowledge, personalized
              service, and commitment to sustainable travel set us apart.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Our Values Section (ENHANCED) ── */}
      <section className="py-8 sm:py-14 md:py-20 px-3 sm:px-4 bg-muted/20 overflow-hidden">
        <div className="container mx-auto max-w-6xl">

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-7 sm:mb-14"
          >
            <h2 className="text-xl sm:text-3xl font-bold text-foreground">Our Values</h2>
            <p className="text-foreground/60 text-xs sm:text-base mt-1.5 max-w-md mx-auto">
              The principles that guide every journey we craft
            </p>
          </motion.div>

          {/* Value cards — horizontal accent bar design */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 44 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="group relative flex flex-col bg-background rounded-2xl border border-border/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Coral top accent bar */}
                <div className="h-1 w-full bg-coral/20 group-hover:bg-coral transition-colors duration-300" />

                <div className="p-4 sm:p-7 flex flex-col flex-1">
                  {/* Icon */}
                  <div className="w-12 h-12 bg-coral/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-coral/20 transition-colors duration-300">
                    <value.icon className="w-6 h-6 text-coral" />
                  </div>

                  {/* Title + description */}
                  <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-foreground/70 leading-relaxed flex-1">{value.description}</p>

                  {/* Stat pill at bottom */}
                  <div className="mt-5 pt-4 border-t border-border/40 flex items-end justify-between">
                    <div>
                      <span className="text-xl font-bold text-coral">{value.stat}</span>
                      <p className="text-xs text-foreground/50 mt-0.5">{value.statLabel}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-coral/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ArrowRight className="w-4 h-4 text-coral" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-8 sm:py-14 md:py-16 px-3 sm:px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-6 sm:mb-12"
          >
            <h2 className="text-xl sm:text-3xl font-bold text-foreground">Meet Our Team</h2>
            <p className="text-foreground/60 text-xs sm:text-base mt-1.5 max-w-md mx-auto">
              Passionate locals dedicated to crafting your perfect Sri Lanka experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-6 xs:gap-8 sm:gap-10 md:gap-12">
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
                  {/* Soft coral glow on hover — behind the circle */}
                  <div className="absolute inset-0 rounded-full bg-coral/25 blur-2xl scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 -z-10" />
                  {/* Slow spinning dashed ring */}
                  <div
                    className="absolute inset-[-7px] rounded-full border-2 border-dashed border-coral/25 opacity-0 group-hover:opacity-100 transition-opacity duration-400 animate-spin"
                    style={{ animationDuration: "12s" }}
                  />
                  {/* Outer gradient ring — size & shape unchanged */}
                  <div className="w-28 h-28 xs:w-36 xs:h-36 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full p-[3px] bg-gradient-to-br from-coral/60 to-coral/20 shadow-lg group-hover:from-coral/80 group-hover:to-coral/40 group-hover:shadow-2xl transition-all duration-300">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className={`w-full h-full object-cover ${member.objectPosition ?? "object-center"}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Name — shifts to coral on hover */}
                <h3 className="text-sm sm:text-lg font-bold text-foreground leading-snug group-hover:text-coral transition-colors duration-300">
                  {member.name}
                </h3>
                {/* Role — pill badge */}
                <span className="inline-block mt-1 text-[10px] xs:text-xs font-medium text-coral bg-coral/10 border border-coral/20 px-2 xs:px-3 py-0.5 rounded-full group-hover:bg-coral/20 transition-colors duration-300">
                  {member.role}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vision Section (ENHANCED) ── */}
      <section className="py-8 sm:py-14 md:py-20 px-3 sm:px-4 overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-16 items-center"
          >
            {/* Image with decorative frame */}
            <div className="w-full lg:w-1/2 relative shrink-0">
              {/* Coral decorative block behind image */}
              <div className="absolute -bottom-4 -right-4 w-2/3 h-2/3 bg-coral/10 rounded-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-16 sm:w-24 h-16 sm:h-24 border-2 border-coral/20 rounded-2xl -z-10" />
              <div className="relative rounded-2xl overflow-hidden shadow-xl z-10 w-full h-[200px] xs:h-[240px] sm:h-[320px] md:h-[380px] lg:h-[440px]">
                <img
                  src={ourVision}
                  alt="Our Vision"
                  className="w-full h-full object-cover"
                  style={{ filter: "saturate(0.92)" }}
                />
                {/* Subtle teal colour-grade overlay */}
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{ backgroundColor: "#0ea5a4", opacity: 0.06 }}
                />
              </div>
            </div>

            {/* Text content */}
            <div className="w-full lg:w-1/2 space-y-4 sm:space-y-6">
              {/* Label */}
              <span className="inline-block text-[10px] xs:text-xs font-semibold tracking-widest uppercase text-coral bg-coral/10 px-3 py-1 rounded-full">
                Looking Ahead
              </span>

              <h2 className="text-xl sm:text-3xl font-bold text-foreground leading-tight">Our Vision</h2>

              {/* Pull quote */}
              <div className="relative pl-4 sm:pl-5 border-l-2 border-coral/40">
                <Quote className="absolute -left-1.5 -top-1 w-4 h-4 sm:w-5 sm:h-5 text-coral/40" />
                <p className="text-foreground/80 leading-relaxed text-sm sm:text-lg italic">
                  To be the leading travel partner for exploring Sri Lanka — creating authentic,
                  sustainable, and transformative experiences that connect people with the heart
                  and soul of this beautiful island.
                </p>
              </div>

              <p className="text-foreground/70 leading-relaxed text-xs sm:text-base text-justify">
                We envision a future where every traveler leaves Sri Lanka with not just memories, but
                a deeper understanding and appreciation for its diverse cultures, stunning landscapes,
                and warm-hearted people.
              </p>

              {/* Mini stats row */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-1 sm:pt-2">
                {[
                  { num: "2015", label: "Founded" },
                  { num: "10+", label: "Years Active" },
                  { num: "5k+", label: "Travelers" },
                ].map((s, i) => (
                  <div key={i} className="text-center p-2 sm:p-3 rounded-xl bg-muted/50 border border-border/40">
                    <p className="text-sm sm:text-xl font-bold text-coral">{s.num}</p>
                    <p className="text-[10px] xs:text-xs text-foreground/60 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;