import { Phone, Mail } from "lucide-react";

export const NeedHelpSidebar = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-xl font-bold text-foreground mb-6">
                Need Help?
            </h3>
            <div className="w-full h-px bg-muted mb-6" />

            <p className="text-muted-foreground mb-6 leading-relaxed">
                If you have any questions to ask or need help to decide which tour is best for you, we are always happy to help.
            </p>

            <div className="space-y-4">
                <a href="tel:+94762866748" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group">
                    <Phone className="w-5 h-5 text-blue-500 group-hover:text-primary transition-colors" />
                    <span>+94 76 2866 748</span>
                </a>

                <a href="mailto:hello@ravlankatravels.com" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group">
                    <Mail className="w-5 h-5 text-blue-500 group-hover:text-primary transition-colors" />
                    <span className="text-sm">hello@ravlankatravels.com</span>
                </a>
            </div>
        </div>
    );
};
