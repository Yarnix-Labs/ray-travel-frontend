import { useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { getThingToDoBySlug } from "@/lib/data/thingsToDo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import safariSunset from "@/assets/images/tour-packages/safari-sunset.jpg";

const ThingToDoDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const activity = slug ? getThingToDoBySlug(slug) : undefined;

  if (!activity) {
    return <Navigate to="/things-to-do" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${activity.heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <motion.div
          className="relative z-10 text-center text-white px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 text-coral mb-4">
            <Clock className="w-5 h-5" />
            {activity.duration}
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{activity.title}</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">{activity.tagline || activity.description}</p>
        </motion.div>
      </section>

      {/* Overview Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-6 text-foreground">Overview</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{activity.overview || activity.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12 text-foreground"
          >
            Experience Highlights
          </motion.h2>

          <div className="space-y-24">
            {activity.highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 items-center`}
              >
                {/* Image */}
                <div className="w-full lg:w-1/2 relative">
                  <div className="relative overflow-hidden rounded-2xl shadow-xl">
                    <img
                      src={highlight.image}
                      alt={highlight.title}
                      className="w-full h-[300px] md:h-[400px] object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-coral text-white px-4 py-2 rounded-full text-sm font-semibold">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-coral/10 rounded-full flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-coral" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">{highlight.title}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {highlight.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row gap-12 items-center"
          >
            <div className="w-full lg:w-1/2">
              <img
                src={activity.vision.image}
                alt={activity.vision.title}
                className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
              />
            </div>
            <div className="w-full lg:w-1/2 space-y-6">
              <h2 className="text-3xl font-bold text-foreground">{activity.vision.title}</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {activity.vision.description}
              </p>
              <Button className="bg-coral hover:bg-coral-dark text-white">
                Book This Experience
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-20 px-4">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${safariSunset})` }}
        >
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2 text-white space-y-8"
            >
              <h2 className="text-3xl font-bold">Get in Touch</h2>
              <p className="text-white/80">
                Ready to experience this adventure? Contact us to book your spot or ask any questions.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-coral rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Phone</p>
                    <p className="font-semibold">+94 77 123 4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-coral rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Email</p>
                    <p className="font-semibold">info@ravlankatravels.com</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-coral rounded-full flex items-center justify-center transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-coral rounded-full flex items-center justify-center transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-coral rounded-full flex items-center justify-center transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-coral rounded-full flex items-center justify-center transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold mb-6 text-foreground">Send a Message</h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="Your Name" className="bg-muted/50" />
                    <Input placeholder="Your Email" type="email" className="bg-muted/50" />
                  </div>
                  <Input placeholder="Subject" className="bg-muted/50" />
                  <Textarea placeholder="Your Message" rows={4} className="bg-muted/50" />
                  <Button className="w-full bg-coral hover:bg-coral-dark text-white">
                    Send Message
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ThingToDoDetail;
