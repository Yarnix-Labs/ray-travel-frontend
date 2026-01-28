import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

const exploreLinks = [
  { label: "Tour Packages", href: "/tour-packages" },
  { label: "Things to Do", href: "/things-to-do" },
  { label: "Destinations", href: "/destinations" },
];

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: Facebook },
  { label: "Instagram", href: "https://instagram.com", icon: Instagram },
  { label: "Twitter", href: "https://twitter.com", icon: Twitter },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
];

// Footer Component
export const Footer = () => {
  return (
    <footer className="bg-[#1e3a5f] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          
          {/* Main Footer Content */}
          <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
            
            {/* Left Side - Brand Section */}
            <div className="space-y-6 max-w-md">
              {/* Brand Name Only */}
              <Link 
                to="/" 
                className="inline-block group"
              >
                <span className="text-xl font-bold text-white">
                  RAV Lanka
                </span>
              </Link>

              {/* Description */}
              <p className="text-white/70 text-sm leading-relaxed">
                RAV Lanka empowers travelers to explore Sri Lanka through clear, compelling experiences — making adventures easier to share, understand, and act on.
              </p>

              {/* Social Media Icons */}
              <div className="flex items-center gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#28a9b5] text-white/70 hover:text-white flex items-center justify-center transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Side - Link Columns */}
            <div className="flex flex-wrap gap-12 lg:gap-16">
              
              {/* Company Links */}
              <div>
                <h3 className="text-sm font-semibold text-white mb-4">
                  Company
                </h3>
                <ul className="space-y-3">
                  {companyLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-sm text-white/70 hover:text-[#28a9b5] transition-colors inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Explore Links */}
              <div>
                <h3 className="text-sm font-semibold text-white mb-4">
                  Explore
                </h3>
                <ul className="space-y-3">
                  {exploreLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-sm text-white/70 hover:text-[#28a9b5] transition-colors inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social Media Links */}
              <div>
                <h3 className="text-sm font-semibold text-white mb-4">
                  Follow Us
                </h3>
                <ul className="space-y-3">
                  {socialLinks.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white/70 hover:text-[#28a9b5] transition-colors inline-block"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/60">
              <p>© {new Date().getFullYear()} RAV Lanka. All rights reserved.</p>
              <div className="flex items-center gap-6">
                <Link to="/privacy" className="hover:text-[#28a9b5] transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="hover:text-[#28a9b5] transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
  );
};
