import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Community Blog", href: "/blog" },
  { label: "Rewards", href: "/rewards" },
  { label: "Work with Us", href: "/careers" },
  { label: "Meet the Team", href: "/team" },
];

const exploreLinks = [
  { label: "Account", href: "/account" },
  { label: "Legal", href: "/legal" },
  { label: "Contact", href: "/contact" },
  { label: "Affiliate Program", href: "/affiliates" },
  { label: "Privacy Policy", href: "/privacy" },
];

export const Footer = () => {
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-full bg-coral/20"></div>
                <svg viewBox="0 0 40 40" className="w-10 h-10">
                  <path 
                    d="M20 8 C 8 8, 5 20, 10 26 C 15 32, 25 32, 30 26 C 35 20, 32 8, 20 8" 
                    fill="hsl(14 87% 63%)" 
                  />
                  <path 
                    d="M12 18 L 28 18 L 32 20 L 28 22 L 12 22 Z" 
                    fill="white" 
                  />
                </svg>
              </div>
              <span className="text-2xl font-bold">Tevily</span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Welcome to our Trip and Tour Agency. Lorem simply text amet cing elit.
            </p>
            <div className="h-px bg-primary-foreground/20" />
            <div className="space-y-4">
              <a href="tel:+926668880000" className="flex items-center gap-3 text-sm hover:text-primary transition-colors">
                <Phone className="h-4 w-4 text-primary" />
                <span>+92 666 888 0000</span>
              </a>
              <a href="mailto:needhelp@company.com" className="flex items-center gap-3 text-sm hover:text-primary transition-colors">
                <Mail className="h-4 w-4 text-primary" />
                <span>needhelp@company.com</span>
              </a>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span className="text-primary-foreground/70">666 road, broklyn street new york</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-4">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Explore</h3>
            <ul className="space-y-4">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Newsletter</h3>
            <div className="space-y-4">
              <Input 
                type="email" 
                placeholder="Email Address"
                className="bg-navy-light border-navy-light text-primary-foreground placeholder:text-primary-foreground/50 h-12"
              />
              <Button variant="coral" className="w-full h-12">
                SUBSCRIBE
              </Button>
              <div className="flex items-center gap-2">
                <Checkbox id="terms" className="border-primary-foreground/50" />
                <label htmlFor="terms" className="text-sm text-primary-foreground/70">
                  I agree to all terms and policies
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Tevily. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/terms" className="hover:text-primary transition-colors">Terms</Link>
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
            <Link to="/support" className="hover:text-primary transition-colors">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
