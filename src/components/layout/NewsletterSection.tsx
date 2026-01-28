import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Send, Sparkles } from "lucide-react";

export const NewsletterSection = () => {
  return (
    <section className="relative py-10 lg:py-14 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-muted/30"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-coral-light/10 rounded-full blur-3xl"></div>
      
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-primary/10">
            {/* Decorative corner accents */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl transform translate-x-20 -translate-y-20"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-coral-light/10 to-transparent rounded-full blur-2xl transform -translate-x-20 translate-y-20"></div>
            
            <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                
                {/* Left Side - Content */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="space-y-4"
                >
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span className="text-xs font-semibold">Stay Connected</span>
                  </div>
                  
                  {/* Heading */}
                  <div className="space-y-2">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                      Never Miss an
                      <span className="block text-primary font-script text-4xl sm:text-5xl lg:text-6xl mt-1">
                        Adventure
                      </span>
                    </h2>
                  </div>
                  
                  {/* Description */}
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    Join our community of passionate travelers and get exclusive access to deals, insider tips, and destination inspiration delivered to your inbox.
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 pt-2">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-coral-light border-2 border-white"></div>
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-coral to-gold border-2 border-white"></div>
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-navy to-primary border-2 border-white"></div>
                    </div>
                    <div>
                      <p className="text-xl font-bold text-foreground">2,000+</p>
                      <p className="text-xs text-muted-foreground">Happy Subscribers</p>
                    </div>
                  </div>
                </motion.div>

                {/* Right Side - Form */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="lg:pl-6"
                >
                  <div className="bg-gradient-to-br from-primary/5 to-coral-light/5 rounded-2xl p-6 border border-primary/20 shadow-xl">
                    <div className="space-y-4">
                      {/* Icon */}
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>

                      {/* Title */}
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-1">
                          Subscribe Now
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Get weekly updates on travel deals and destinations
                        </p>
                      </div>

                      {/* Form */}
                      <div className="space-y-3">
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            type="email"
                            placeholder="Enter your email address"
                            className="pl-10 h-11 bg-white border-primary/20 focus-visible:border-primary focus-visible:ring-primary/20 text-sm rounded-lg"
                          />
                        </div>
                        
                        <Button 
                          className="w-full h-11 bg-primary hover:bg-coral-dark text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl group"
                        >
                          <span>Subscribe to Newsletter</span>
                          <Send className="ml-2 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </div>

                      {/* Privacy */}
                      <p className="text-xs text-muted-foreground text-center leading-relaxed pt-1">
                        We respect your privacy. Read our{" "}
                        <Link 
                          to="/privacy" 
                          className="text-primary font-semibold hover:underline underline-offset-2"
                        >
                          Privacy Policy
                        </Link>
                      </p>

                      {/* Features */}
                      <div className="pt-2 space-y-1.5">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <div className="w-1 h-1 rounded-full bg-primary"></div>
                          <span>Weekly travel inspiration</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <div className="w-1 h-1 rounded-full bg-primary"></div>
                          <span>Exclusive discounts & deals</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <div className="w-1 h-1 rounded-full bg-primary"></div>
                          <span>Expert travel tips</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
