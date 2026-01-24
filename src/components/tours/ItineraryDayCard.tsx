import { DayItinerary } from "@/lib/data/tourPackages";
import { Building2, Utensils } from "lucide-react";

interface ItineraryDayCardProps {
    day: DayItinerary;
    image: string;
    isLast: boolean;
}

export const ItineraryDayCard = ({ day, image, isLast }: ItineraryDayCardProps) => {
    return (
        <div className="flex gap-3 md:gap-4 relative group">
            {/* Timeline Column */}
            <div className="flex flex-col items-center shrink-0 w-10 md:w-12 pt-2">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white border-4 border-cyan-500 flex items-center justify-center z-10 shadow-sm">
                    {/* Custom icon or map pin */}
                    <div className="w-2 h-2 bg-cyan-500 rounded-full" />
                </div>
                {!isLast && (
                    <div className="w-0.5 grow bg-slate-200 border-l-2 border-dashed border-slate-300 my-2" />
                )}
            </div>

            {/* Card Content */}
            <div className="flex-1 pb-10 w-full min-w-0">
                <div className="relative bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden group hover:shadow-md transition-shadow">

                    {/* Arrow pointing to timeline */}
                    <div className="absolute top-5 -left-2.5 w-5 h-5 bg-white border-l border-b border-slate-100 transform rotate-45 z-0"></div>

                    {/* Header */}
                    <div className="relative z-10 border-b border-slate-50 p-5 flex flex-col md:flex-row md:items-center gap-4 bg-white">
                        <div className="flex items-center gap-3">
                            <span className="bg-red-600 text-white font-bold px-3 py-1 text-sm rounded mx-0 shadow-sm whitespace-nowrap">
                                Day - {day.day}
                            </span>
                            <h3 className="text-xl md:text-2xl font-bold text-blue-900 leading-tight">
                                {day.title}
                            </h3>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="relative z-10 p-5 md:p-8 grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6 md:gap-10">
                        <div className="space-y-4">
                            {day.description && (
                                <p className="text-muted-foreground leading-relaxed text-[15px]">
                                    {day.description}
                                </p>
                            )}

                            {day.activities && (
                                <div className="space-y-4 mt-6">
                                    {day.activities.map((activity, font_index) => (
                                        <div key={font_index} className="bg-muted/30 p-4 rounded-lg">
                                            <h4 className="font-semibold text-blue-900 mb-2">
                                                {activity.title}
                                            </h4>
                                            <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-2">
                                                {activity.items.map((item, i) => (
                                                    <li key={i}>{item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="relative h-64 lg:h-auto min-h-[250px] rounded-lg overflow-hidden">
                            <img
                                src={image}
                                alt={day.title}
                                className="absolute inset-0 w-full h-full object-cover rounded-lg hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>

                    {/* Footer - Accommodation */}
                    <div className="bg-slate-50 border-t p-4 md:p-6">
                        <div className="flex flex-wrap gap-y-4 gap-x-8">
                            {day.accommodation && (
                                <>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                            <Building2 className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground font-semibold uppercase">Accommodation</p>
                                            <p className="text-blue-900 font-medium">{day.accommodation}</p>
                                        </div>
                                    </div>

                                    {/* Hardcoded extras for visual match as requested, or can be dynamic if data exists */}
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                            <Utensils className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground font-semibold uppercase">Meal Plan</p>
                                            <p className="text-blue-900 font-medium">Dinner & Breakfast</p>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
