import { TourPackage } from "@/lib/data/tourPackages";
import { Check, X } from "lucide-react";

interface PackageDescriptionProps {
    packageData: TourPackage;
}

export const PackageDescription = ({ packageData }: PackageDescriptionProps) => {
    // Use description or packageDescription (for backward compatibility)
    const description = packageData.description || packageData.packageDescription;
    
    return (
        <div className="mb-16">
            {description && (
                <>
                    <h2 className="text-3xl font-bold text-foreground mb-6">
                        Package Description
                    </h2>
                    <div className="bg-white rounded-xl shadow-sm border p-6 md:p-8 mb-12">
                        <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed whitespace-pre-line">
                            {description}
                        </div>
                    </div>
                </>
            )}

            {(packageData.includes || packageData.excludes) && (
                <div className="bg-white rounded-xl shadow-sm border p-6 md:p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Includes */}
                        {packageData.includes && (
                            <div>
                                <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                        <Check className="w-5 h-5" />
                                    </span>
                                    Includes
                                </h3>
                                <ul className="space-y-4">
                                    {packageData.includes.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3 text-muted-foreground">
                                            <Check className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Excludes */}
                        {packageData.excludes && (
                            <div>
                                <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                                        <X className="w-5 h-5" />
                                    </span>
                                    Excludes
                                </h3>
                                <ul className="space-y-4">
                                    {packageData.excludes.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3 text-muted-foreground">
                                            <X className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
