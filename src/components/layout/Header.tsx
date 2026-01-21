import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { User, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import logoImage from "@/assets/images/ray_logo.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const tourPackagesDropdown = [
  { label: "Best of Sri Lanka", href: "/tour-packages/best-of-sri-lanka" },
  { label: "Cultural Triangle", href: "/tour-packages/cultural-triangle" },
  { label: "Beach Paradise", href: "/tour-packages/beach-paradise" },
];

const thingsToDoDropdown = [
  { label: "Whale Watching", href: "/things-to-do/whale-watching" },
  { label: "Safari Adventure", href: "/things-to-do/safari-adventure" },
  { label: "Tea Plantation Tour", href: "/things-to-do/tea-plantation-tour" },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Tour Packages", href: "/tour-packages", hasDropdown: true, dropdownItems: tourPackagesDropdown },
  { label: "Things to Do", href: "/things-to-do", hasDropdown: true, dropdownItems: thingsToDoDropdown },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Blog", href: "/blog" },
];

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState<string | null>(null);
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logoImage} alt="RAV Lanka Travels" className="h-36 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              link.hasDropdown ? (
                <DropdownMenu key={link.label}>
                  <DropdownMenuTrigger asChild>
                    <button
                      className={`relative flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary ${
                        isActive(link.href)
                          ? "text-foreground after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary" 
                          : "text-muted-foreground"
                      }`}
                    >
                      {link.label}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56 bg-background border border-border shadow-lg">
                    {link.dropdownItems?.map((item) => (
                      <DropdownMenuItem key={item.label} asChild>
                        <Link
                          to={item.href}
                          className="w-full cursor-pointer"
                        >
                          {item.label}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`relative text-sm font-medium transition-colors hover:text-primary ${
                    isActive(link.href)
                      ? "text-foreground after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary" 
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              )
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-muted hover:bg-muted/80"
            >
              <User className="h-5 w-5" />
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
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
                link.hasDropdown ? (
                  <div key={link.label}>
                    <button
                      onClick={() => setMobileDropdownOpen(mobileDropdownOpen === link.label ? null : link.label)}
                      className={`flex items-center justify-between w-full py-3 px-4 rounded-lg transition-colors ${
                        isActive(link.href) ? "bg-primary/10 text-primary" : "hover:bg-muted"
                      }`}
                    >
                      {link.label}
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileDropdownOpen === link.label ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {mobileDropdownOpen === link.label && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="ml-4 mt-1 space-y-1"
                        >
                          {link.dropdownItems?.map((item) => (
                            <Link
                              key={item.label}
                              to={item.href}
                              className="block py-2 px-4 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                              onClick={() => {
                                setIsMobileMenuOpen(false);
                                setMobileDropdownOpen(null);
                              }}
                            >
                              {item.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`flex items-center py-3 px-4 rounded-lg transition-colors ${
                      isActive(link.href) ? "bg-primary/10 text-primary" : "hover:bg-muted"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                )
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
