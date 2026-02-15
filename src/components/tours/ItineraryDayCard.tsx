import { DayItinerary } from "@/lib/data/tourPackages";
import { ShieldCheck, Car, MapPin, Activity, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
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

    // Build title from topic and subTopic
    const title = day.subTopic
        ? `${day.topic} - ${day.subTopic}`
        : day.topic;

    // Note: destinations and thingsToDo are now arrays of IDs, not slugs
    // For now, we'll skip displaying them until we have a way to fetch by ID
    // TODO: Implement fetching destinations/thingsToDo by ID if needed
    const relatedDestinations: any[] = [];
    const relatedActivities: any[] = [];

    return (
        <div className="flex gap-2 sm:gap-3 md:gap-4 relative group">
            {/* Timeline Column */}
            <div className="flex flex-col items-center shrink-0 w-8 sm:w-10 md:w-12 pt-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-white border-2 sm:border-4 border-cyan-500 flex items-center justify-center z-10 shadow-sm">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-cyan-500 rounded-full" />
                </div>
                {!isLast && (
                    <div className="w-0.5 grow bg-slate-200 border-l-2 border-dashed border-slate-300 my-1.5 sm:my-2" />
                )}
            </div>

            {/* Card Content */}
            <div className="flex-1 pb-6 sm:pb-8 md:pb-10 w-full min-w-0">
                <div className="relative bg-white rounded-lg sm:rounded-xl shadow-sm border border-slate-100 overflow-hidden group hover:shadow-md transition-shadow">

                    {/* Arrow pointing to timeline */}
                    <div className="absolute top-4 sm:top-5 -left-2 sm:-left-2.5 w-4 h-4 sm:w-5 sm:h-5 bg-white border-l border-b border-slate-100 transform rotate-45 z-0" />

                    {/* Header */}
                    <div className="relative z-10 border-b border-slate-50 p-4 sm:p-5 flex flex-col md:flex-row md:items-center gap-3 sm:gap-4 bg-white">
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
                            <span className="bg-red-600 text-white font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 text-xs sm:text-sm rounded shadow-sm whitespace-nowrap shrink-0">
                                Day - {day.dayNumber}
                            </span>
                            <h3 className="text-base sm:text-xl md:text-2xl font-bold text-blue-900 leading-tight break-words min-w-0">
                                {title}
                            </h3>
                        </div>
                        {day.location && (
                            <div className="flex items-center gap-2 text-muted-foreground shrink-0">
                                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground" />
                                <span className="text-xs sm:text-sm truncate">{day.location}</span>
                            </div>
                        )}
                    </div>

                    {/* Body */}
                    <div className="relative z-10 p-4 sm:p-5 md:p-8 grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-4 sm:gap-6 md:gap-10">
                        <div className="space-y-3 sm:space-y-4 min-w-0">
                            {day.description && (
                                <div
                                    className="prose prose-sm sm:prose-base max-w-none text-muted-foreground leading-relaxed [&_strong]:font-semibold [&_p]:mb-3 [&_p:last-child]:mb-0 [&_a]:text-primary [&_a]:underline [&_a]:cursor-pointer hover:[&_a]:text-primary/80"
                                    dangerouslySetInnerHTML={{ __html: day.description }}
                                />
                            )}

                            {(relatedDestinations.length > 0 || relatedActivities.length > 0) && (
                                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-100">
                                    {relatedDestinations.map((dest: any) => (
                                        <button
                                            key={dest.slug || dest.id}
                                            onClick={() => setSelectedEntity({ type: 'destination', data: dest })}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold hover:bg-blue-100 transition-colors border border-blue-100"
                                        >
                                            <MapPin className="w-3.5 h-3.5" />
                                            {dest.name}
                                        </button>
                                    ))}
                                    {relatedActivities.map((act: any) => (
                                        <button
                                            key={act.slug || act.id}
                                            onClick={() => setSelectedEntity({ type: 'activity', data: act })}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs font-semibold hover:bg-green-100 transition-colors border border-green-100"
                                        >
                                            <Activity className="w-3.5 h-3.5" />
                                            {act.name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="relative h-48 sm:h-56 md:h-64 lg:h-64 lg:min-h-0 shrink-0 rounded-lg overflow-hidden">
                            <img
                                src={image}
                                alt={title}
                                className="absolute inset-0 w-full h-full object-cover rounded-lg hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>

                    {/* Footer - Driver & vehicle (common for all tours) */}
                    <div className="bg-slate-50 border-t p-3 sm:p-4 md:p-6">
                        <div className="flex flex-wrap gap-y-3 sm:gap-y-4 gap-x-6 sm:gap-x-8">
                            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                                    <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                </div>
                                <p className="text-blue-900 font-medium text-sm sm:text-base">Safe & professional driver</p>
                            </div>
                            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                                    <Car className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                </div>
                                <p className="text-blue-900 font-medium text-sm sm:text-base">Quality, comfortable vehicle</p>
                            </div>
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
