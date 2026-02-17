import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Send, Sparkles } from "lucide-react";
import { useSubscribeNewsletter } from "@/hooks/usePublicData";
import { AxiosError } from "axios";

const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) return "Email is required";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return "Please enter a valid email address";
  return undefined;
};

export const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const { mutate, isPending, isSuccess, isError, error } = useSubscribeNewsletter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setEmailError(err);
      return;
    }
    setEmailError(undefined);
    mutate(
      { email: email.trim() },
      {
        onSuccess: () => {
          setEmail("");
          setEmailError(undefined);
        },
        onError: () => {
          setEmailError(undefined);
        },
      }
    );
  };

  const getErrorMessage = () => {
    if (!error) return "";
    const axiosError = error as AxiosError<{ message?: string; error?: string }>;
    const data = axiosError.response?.data;
    return data?.message || (typeof data?.error === "string" ? data.error : axiosError.message) || "Subscription failed. Please try again.";
  };

  return (
    <section className="relative py-8 sm:py-10 lg:py-14 overflow-hidden">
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
            
            <div className="relative z-10 px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10 lg:px-12 lg:py-12">
              <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
                
                {/* Left Side - Content */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="space-y-3 sm:space-y-4"
                >
                  {/* Badge */}
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-primary/10 text-primary px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full">
                    <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    <span className="text-[10px] sm:text-xs font-semibold">Stay Connected</span>
                  </div>
                  
                  {/* Heading */}
                  <div className="space-y-1 sm:space-y-2">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                      Never Miss an
                      <span className="block text-primary font-script text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-0.5 sm:mt-1">
                        Adventure
                      </span>
                    </h2>
                  </div>
                  
                  {/* Description */}
                  <p className="text-muted-foreground text-xs sm:text-sm md:text-base leading-relaxed">
                    Join our community of passionate travelers and get exclusive access to deals, insider tips, and destination inspiration delivered to your inbox.
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-primary to-coral-light border-2 border-white"></div>
                      <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-coral to-gold border-2 border-white"></div>
                      <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-navy to-primary border-2 border-white"></div>
                    </div>
                    <div>
                      <p className="text-base sm:text-lg md:text-xl font-bold text-foreground">2,000+</p>
                      <p className="text-[10px] sm:text-xs text-muted-foreground">Happy Subscribers</p>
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
                  <div className="bg-gradient-to-br from-primary/5 to-coral-light/5 rounded-2xl p-4 sm:p-5 md:p-6 border border-primary/20 shadow-xl">
                    <div className="space-y-3 sm:space-y-4">
                      {/* Icon */}
                      <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Mail className="w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 text-primary" />
                      </div>

                      {/* Title */}
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-foreground mb-0.5 sm:mb-1">
                          Subscribe Now
                        </h3>
                        <p className="text-[10px] sm:text-xs text-muted-foreground">
                          Get weekly updates on travel deals and destinations
                        </p>
                      </div>

                      {/* Form */}
                      <form onSubmit={handleSubmit} className="space-y-3">
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (emailError) setEmailError(undefined);
                            }}
                            disabled={isPending}
                            className={`pl-9 sm:pl-10 h-10 sm:h-11 bg-white text-xs sm:text-sm rounded-lg ${emailError ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/20" : "border-primary/20 focus-visible:border-primary focus-visible:ring-primary/20"}`}
                          />
                          {emailError && (
                            <p className="text-xs text-red-600 mt-1">{emailError}</p>
                          )}
                        </div>

                        {isSuccess && (
                          <p className="text-sm font-medium text-green-600">
                            Thank you! You’re subscribed. Check your inbox for updates.
                          </p>
                        )}
                        {isError && getErrorMessage() && (
                          <p className="text-sm text-red-600">
                            ❌ {getErrorMessage()}
                          </p>
                        )}
                        
                        <Button 
                          type="submit"
                          disabled={isPending}
                          className="w-full h-10 sm:h-11 bg-primary hover:bg-coral-dark text-white text-sm font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl group disabled:opacity-70"
                        >
                          <span>{isPending ? "Subscribing…" : "Subscribe to Newsletter"}</span>
                          {!isPending && <Send className="ml-1.5 sm:ml-2 w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform group-hover:translate-x-1" />}
                        </Button>
                      </form>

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
