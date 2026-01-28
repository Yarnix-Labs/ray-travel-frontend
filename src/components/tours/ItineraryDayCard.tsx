import { DayItinerary } from "@/lib/data/tourPackages";
import { Building2, Utensils, MapPin, Activity, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { destinations } from "@/lib/data/destinations";
import { thingsToDo } from "@/lib/data/thingsToDo";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ItineraryDayCardProps {
    day: DayItinerary;
    image: string;
    isLast: boolean;
}

export const ItineraryDayCard = ({ day, image, isLast }: ItineraryDayCardProps) => {
    const [selectedEntity, setSelectedEntity] = useState<{
        type: 'destination' | 'activity';
        data: any;
    } | null>(null);

    const relatedDestinations = day.destinationSlugs?.map(slug =>
        destinations.find(d => d.slug === slug)
    ).filter(Boolean) || [];

    const relatedActivities = day.activitySlugs?.map(slug =>
        thingsToDo.find(a => a.slug === slug)
    ).filter(Boolean) || [];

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

                            {(relatedDestinations.length > 0 || relatedActivities.length > 0) && (
                                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-100">
                                    {relatedDestinations.map((dest: any) => (
                                        <button
                                            key={dest.slug}
                                            onClick={() => setSelectedEntity({ type: 'destination', data: dest })}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold hover:bg-blue-100 transition-colors border border-blue-100"
                                        >
                                            <MapPin className="w-3.5 h-3.5" />
                                            {dest.name}
                                        </button>
                                    ))}
                                    {relatedActivities.map((act: any) => (
                                        <button
                                            key={act.slug}
                                            onClick={() => setSelectedEntity({ type: 'activity', data: act })}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs font-semibold hover:bg-green-100 transition-colors border border-green-100"
                                        >
                                            <Activity className="w-3.5 h-3.5" />
                                            {act.name}
                                        </button>
                                    ))}
                                </div>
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

            {/* Quick View Dialog */}
            <Dialog open={!!selectedEntity} onOpenChange={(open) => !open && setSelectedEntity(null)}>
                <DialogContent className="sm:max-w-xl overflow-hidden p-0 gap-0">
                    {selectedEntity && (
                        <>
                            <div className="relative h-64 w-full">
                                <img
                                    src={selectedEntity.data.image || selectedEntity.data.heroImage}
                                    alt={selectedEntity.data.name}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-6 left-6 right-6">
                                    <h2 className="text-3xl font-bold text-white mb-1">
                                        {selectedEntity.data.name}
                                    </h2>
                                    <p className="text-white/80 text-sm font-medium">
                                        {selectedEntity.data.subtitle || selectedEntity.data.tagline}
                                    </p>
                                </div>
                            </div>
                            <div className="p-8">
                                <DialogHeader>
                                    <DialogTitle className="sr-only">{selectedEntity.data.name}</DialogTitle>
                                    <DialogDescription className="text-base text-muted-foreground leading-relaxed">
                                        {selectedEntity.data.description || selectedEntity.data.overview}
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="mt-8 flex justify-end gap-3">
                                    <Button variant="outline" onClick={() => setSelectedEntity(null)}>
                                        Close
                                    </Button>
                                    <Link
                                        to={`/${selectedEntity.type === 'destination' ? 'destinations' : 'things-to-do'}/${selectedEntity.data.slug}`}
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition-colors"
                                    >
                                        View Full Details
                                        <ExternalLink className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
};
