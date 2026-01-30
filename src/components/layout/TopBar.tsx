import { Phone, Mail, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const socialLinks = [
    { label: "Facebook", href: "https://facebook.com", icon: Facebook },
    { label: "Instagram", href: "https://instagram.com", icon: Instagram },
    { label: "Twitter", href: "https://twitter.com", icon: Twitter },
    { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
];

interface TopBarProps {
    isScrolled: boolean;
}

export const TopBar = ({ isScrolled }: TopBarProps) => {
    return (
        <div
            className={`w-full transition-all duration-300 overflow-hidden ${isScrolled
                ? "opacity-0 -translate-y-full h-0 py-0 border-none pointer-events-none"
                : "bg-black/10 backdrop-blur-sm border-white/10 py-2.5 border-b"
                }`}
        >
            <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-[12px] lg:text-[13px] font-medium text-white/90">
                <div className="flex items-center gap-4 lg:gap-8">
                    <div className="flex items-center gap-2 lg:gap-2.5">
                        <Phone className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        <span>+94 76 2866748</span>
                    </div>
                    <div className="hidden md:flex items-center gap-2.5">
                        <Mail className="w-4 h-4" />
                        <span>hello@ravlankatravels.com</span>
                    </div>
                </div>

                <div className="flex items-center gap-3 lg:gap-6">
                    <div className="flex items-center gap-3 lg:gap-4 lg:border-r border-white/20 lg:pr-6 lg:mr-1">
                        {socialLinks.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-primary transition-colors duration-200"
                                aria-label={social.label}
                            >
                                <social.icon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                            </a>
                        ))}
                    </div>
                    <div className="hidden sm:flex items-center gap-2.5">
                        <img
                            src="https://flagcdn.com/w20/lk.png"
                            alt="Sri Lanka Flag"
                            className="w-5 h-auto opacity-80"
                        />
                        <span className="uppercase opacity-80">LK</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
