import { TourPackage } from "@/lib/data/tourPackages";
import { Check, X } from "lucide-react";

interface PackageDescriptionProps {
    packageData: TourPackage;
}

export const PackageDescription = ({ packageData }: PackageDescriptionProps) => {
    // Use description or packageDescription (for backward compatibility)
    const rawDescription = packageData.description || packageData.packageDescription || packageData.shortDescription;
    const description = rawDescription
        ? rawDescription
            .replace(/<br\s*\/?>/gi, "\n")
            .replace(/<\/p>/gi, "\n\n")
            .replace(/<li>/gi, "• ")
            .replace(/<\/li>/gi, "\n")
            .replace(/<[^>]*>/g, "")
            .replace(/[ \t]+\n/g, "\n")
            .replace(/\n{3,}/g, "\n\n")
            .replace(/[ \t]{2,}/g, " ")
            .trim()
        : "";
    const includes = (packageData.includes || []).map((item) => item?.trim()).filter(Boolean);
    const excludes = (packageData.excludes || []).map((item) => item?.trim()).filter(Boolean);
    const hasIncludeExclude = includes.length > 0 || excludes.length > 0;

    return (
        <div className="mb-12 md:mb-16">
            {description && (
                <>
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">
                        Package Description
                    </h2>
                    <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-6 md:p-8 mb-8 sm:mb-12">
                        <p className="text-muted-foreground leading-relaxed text-justify [text-align-last:left] [hyphens:auto] break-words [overflow-wrap:anywhere] whitespace-pre-line">
                            {description}
                        </p>
                    </div>
                </>
            )}

            {hasIncludeExclude && (
                <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-6 md:p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                        {/* Includes */}
                        <div className="min-w-0">
                                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                        <Check className="w-5 h-5" />
                                    </span>
                                    Includes
                                </h3>
                                {includes.length > 0 ? (
                                    <ul className="space-y-4">
                                        {includes.map((item, index) => (
                                            <li key={index} className="flex items-start gap-3 text-muted-foreground min-w-0">
                                            <Check className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                                            <span className="break-words [overflow-wrap:anywhere]">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                ) : (
                                    <p className="text-muted-foreground">No inclusions available.</p>
                                )}
                            </div>

                        {/* Excludes */}
                        <div className="min-w-0">
                                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                                        <X className="w-5 h-5" />
                                    </span>
                                    Excludes
                                </h3>
                                {excludes.length > 0 ? (
                                    <ul className="space-y-4">
                                        {excludes.map((item, index) => (
                                            <li key={index} className="flex items-start gap-3 text-muted-foreground min-w-0">
                                            <X className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                                            <span className="break-words [overflow-wrap:anywhere]">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                ) : (
                                    <p className="text-muted-foreground">No exclusions available.</p>
                                )}
                            </div>
                    </div>
                </div>
            )}
        </div>
    );
};
