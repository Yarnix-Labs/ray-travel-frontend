import { Link } from "react-router-dom";
import { TourPackage } from "@/lib/data/tourPackages";
import { Tag, Clock, Users, ArrowRight, Phone, Mail, CalendarCheck } from "lucide-react";

interface TourDetailsSidebarProps {
    packageData: TourPackage;
}

export const TourDetailsSidebar = ({ packageData }: TourDetailsSidebarProps) => {
    const tourRef = (packageData.tourRefNumber || (packageData as any).refNo || "").trim() || "Not specified";
    const packageType = (packageData.packageType || (packageData as any).category || "").trim() || "Not specified";
    const packageDuration = (packageData.packageDuration || `${packageData.totalDays || 0} Days` || "").trim() || "Not specified";
    const minPeopleText = typeof packageData.minPeople === "number" && packageData.minPeople > 0
        ? `${packageData.minPeople} Adult${packageData.minPeople > 1 ? "s" : ""}`
        : "Not specified";

    return (
        <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Tour Details</h2>
            <div className="bg-white rounded-xl shadow-sm border p-6">
                {/* Book now - matching the tour detail box style */}
                <Link
                    to={`/book/${packageData.slug}`}
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-primary text-primary-foreground font-semibold text-sm sm:text-base hover:bg-primary/90 transition-colors mb-6 border border-primary/20"
                >
                    <CalendarCheck className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    Book now
                </Link>
                <div className="space-y-6">
                    <div className="flex gap-4 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                            <Tag className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Tour Ref No:</p>
                            <p className="font-bold text-foreground break-words [overflow-wrap:anywhere]">{tourRef}</p>
                        </div>
                    </div>

                    <div className="flex gap-4 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                            <ArrowRight className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Package Type:</p>
                            <p className="font-bold text-foreground break-words [overflow-wrap:anywhere]">{packageType}</p>
                        </div>
                    </div>

                    <div className="flex gap-4 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                            <Clock className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Package Duration:</p>
                            <p className="font-bold text-foreground break-words [overflow-wrap:anywhere]">{packageDuration}</p>
                        </div>
                    </div>

                    <div className="flex gap-4 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                            <Users className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Min no. of people:</p>
                            <p className="font-bold text-foreground uppercase break-words [overflow-wrap:anywhere]">{minPeopleText}</p>
                        </div>
                    </div>
                </div>

                <div className="border-t pt-6 mt-6">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                        If you have any questions to ask or need help to decide which tour is best for you, we are always happy to help.
                    </p>

                    <div className="space-y-4">
                        <a href="tel:+94712291818" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group">
                            <div className="w-5 h-5 flex items-center justify-center">
                                <Phone className="w-4 h-4 text-blue-500 group-hover:text-primary transition-colors" />
                            </div>
                            <span>+94 71 229 1818</span>
                        </a>

                        <a href="mailto:hello@ravlankatravels.com" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group">
                            <div className="w-5 h-5 flex items-center justify-center">
                                <Mail className="w-4 h-4 text-blue-500 group-hover:text-primary transition-colors" />
                            </div>
                            <span className="text-sm">hello@ravlankatravels.com</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
