import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import mountainHiker from "@/assets/images/tour-packages/mountain-hiker.jpg";
import sigiriyaRock from "@/assets/images/tour-packages/sigiriya-rock.jpg";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+94 77 123 4567", "+94 11 234 5678"]
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@ravlankatravels.com", "bookings@ravlankatravels.com"]
  },
  {
    icon: MapPin,
    title: "Address",
    details: ["123 Galle Road", "Colombo 03, Sri Lanka"]
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 9:00 AM - 2:00 PM"]
  }
];

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${sigiriyaRock})` }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <motion.div 
          className="relative z-10 text-center text-white px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            We'd love to hear from you. Get in touch with us today.
          </p>
        </motion.div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-background rounded-2xl p-6 shadow-lg text-center"
              >
                <div className="w-14 h-14 bg-coral/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-7 h-7 text-coral" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-muted-foreground text-sm">{detail}</p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative py-20 px-4">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${mountainHiker})` }}
        >
          <div className="absolute inset-0 bg-black/70" />
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2 text-white space-y-8"
            >
              <div>
                <p className="text-white/80 uppercase tracking-widest text-sm mb-2">
                  WE'D LOVE TO HEAR FROM YOU
                </p>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
                <div className="w-16 h-1 bg-coral mb-6" />
                <p className="text-white/80 leading-relaxed">
                  For inquiries, assistance, or travel-related questions, reach out to RAV Lanka Travels Help Center. 
                  Connect via email, phone, or visit our office. We're here to make your Sri Lankan adventure seamless.
                </p>
              </div>

              <div>
                <p className="text-white/80 uppercase tracking-widest text-sm mb-4">
                  SOCIAL NETWORKS
                </p>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 bg-white/10 hover:bg-coral rounded-full flex items-center justify-center transition-colors">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-white/10 hover:bg-coral rounded-full flex items-center justify-center transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-white/10 hover:bg-coral rounded-full flex items-center justify-center transition-colors">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-white/10 hover:bg-coral rounded-full flex items-center justify-center transition-colors">
                    <Youtube className="w-5 h-5" />
                  </a>
                </div>
              </div>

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
            </motion.div>

            {/* Right Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold mb-6 text-foreground">Send Us A Message</h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="Your Name" className="bg-muted/50" />
                    <Input placeholder="Your Email" type="email" className="bg-muted/50" />
                  </div>
                  <Input placeholder="Phone Number" type="tel" className="bg-muted/50" />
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

      {/* Map Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-center mb-8 text-foreground">Find Us</h2>
            <div className="rounded-2xl overflow-hidden shadow-xl h-[400px] bg-muted">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.63167566095!2d79.7861641!3d6.9218374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2s!4v1705000000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="RAV Lanka Travels Location"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactUs;
