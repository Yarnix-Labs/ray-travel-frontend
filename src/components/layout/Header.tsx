import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import logoImage from "@/assets/images/ray_logo.png";
import { TopBar } from "./TopBar";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Tour Packages", href: "/tour-packages" },
  { label: "Things to Do", href: "/things-to-do" },
  { label: "Destinations", href: "/destinations" },
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Gallery", href: "/gallery" },
];

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      // isScrolled will trigger the solid background and hide TopBar
      setIsScrolled(window.scrollY > 40);
    };

    // Check initial scroll position
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 z-50 w-full">
      <TopBar isScrolled={isScrolled} />

      <div
        className={`w-full transition-all duration-300 ease-in-out ${isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border/50 shadow-sm py-0"
          : "bg-transparent border-transparent py-2"
          }`}
      >
        <div className="container mx-auto">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img
                src={logoImage}
                alt="RAV Lanka Travels"
                className={`transition-all duration-300 ${isScrolled ? "h-16 lg:h-28" : "h-20 lg:h-36"}`}
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`relative text-sm font-medium transition-colors ${isActive(link.href)
                    ? `after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 ${isScrolled ? "after:bg-primary text-foreground" : "after:bg-white text-white"}`
                    : isScrolled ? "text-muted-foreground hover:text-primary" : "text-white/90 hover:text-white"
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <Link to="/contact">
                <Button
                  className={`hidden md:flex rounded-full px-6 font-semibold transition-all duration-300 ${isScrolled
                    ? "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20"
                    : "bg-white text-primary hover:bg-white/90"
                    }`}
                >
                  Contact Us
                </Button>
              </Link>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className={`lg:hidden ${isScrolled ? "text-foreground" : "text-white"}`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-border bg-background"
            >
              <nav className="container py-4 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`flex items-center py-3 px-4 rounded-lg transition-colors ${isActive(link.href) ? "bg-primary/10 text-primary" : "hover:bg-muted text-foreground"
                      }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

