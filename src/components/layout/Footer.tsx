import { Link } from "react-router-dom";
import { Facebook, Instagram } from "lucide-react";

// TikTok and Pinterest icons (not in lucide-react)
const TiktokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);
const PinterestIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
  </svg>
);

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
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61587378937862", icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/ravlanka_travels/", icon: Instagram },
  { label: "TikTok", href: "https://www.tiktok.com/@ravlankatravels?is_from_webapp=1&sender_device=pc", icon: TiktokIcon },
  { label: "Pinterest", href: "https://www.pinterest.com/ravlanka/", icon: PinterestIcon },
];

// Footer Component
export const Footer = () => {
  return (
    <footer className="bg-[#1e3a5f] text-white">
        <div className="container mx-auto px-3 sm:px-6 lg:px-8 py-12 lg:py-16">
          
          {/* Main Footer Content */}
          <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-12">
            
            {/* Left Side - Brand Section */}
            <div className="space-y-6 max-w-md w-full lg:w-auto">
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
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#28a9b5] text-white/70 hover:text-white flex items-center justify-center transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Side - 3 columns, full width so no empty space on right */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-16 w-full min-w-0 flex-1 lg:flex-1">
              
              {/* Company Links */}
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-semibold text-white mb-2 sm:mb-3 md:mb-4 uppercase tracking-wide">
                  Company
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {companyLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-sm sm:text-base text-white/70 hover:text-[#28a9b5] transition-colors inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Explore Links */}
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-semibold text-white mb-2 sm:mb-3 md:mb-4 uppercase tracking-wide">
                  Explore
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {exploreLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-sm sm:text-base text-white/70 hover:text-[#28a9b5] transition-colors inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social Media Links */}
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-semibold text-white mb-2 sm:mb-3 md:mb-4 uppercase tracking-wide">
                  Follow Us
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {socialLinks.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm sm:text-base text-white/70 hover:text-[#28a9b5] transition-colors inline-block"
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
          <div className="container mx-auto px-3 sm:px-6 lg:px-8 py-6">
            <p className="text-center text-sm sm:text-base text-white/60">
              © {new Date().getFullYear()} RAV Lanka. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
  );
};
