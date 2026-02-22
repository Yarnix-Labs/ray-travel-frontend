import { DayItinerary } from "@/lib/data/tourPackages";
import { ShieldCheck, Car, MapPin, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

interface ItineraryDayCardProps {
    day: DayItinerary;
    image: string;
    isLast: boolean;
    fallbackImage: string;
}

export const ItineraryDayCard = ({ day, image, isLast, fallbackImage }: ItineraryDayCardProps) => {
    const [imgSrc, setImgSrc] = useState(image || fallbackImage);
    const [imgFailed, setImgFailed] = useState(false);
    const destinations = day.destinations ?? [];
    const thingsToDo = day.thingsToDo ?? [];

    // Build title from topic and subTopic
    const topic = (day.topic || "").trim();
    const subTopic = (day.subTopic || "").trim();
    const title = topic
        ? (subTopic ? `${topic} - ${subTopic}` : topic)
        : "Journey details will be updated soon";
    const location = (day.location || "").trim();
    const safeDayNumber = typeof day.dayNumber === "number" && day.dayNumber > 0 ? day.dayNumber : 1;
    const descriptionHtml = (day.description || "").trim();

    return (
        <div className="flex gap-1.5 sm:gap-3 md:gap-4 relative group">
            {/* Timeline Column - slimmer on small screens to give more room to content */}
            <div className="flex flex-col items-center shrink-0 w-6 sm:w-10 md:w-12 pt-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-white border-2 sm:border-4 border-cyan-500 flex items-center justify-center z-10 shadow-sm">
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
                    <div className="absolute top-4 sm:top-5 -left-1.5 sm:-left-2.5 w-3 h-3 sm:w-5 sm:h-5 bg-white border-l border-b border-slate-100 transform rotate-45 z-0" />

                    {/* Header - tighter padding on small screens */}
                    <div className="relative z-10 border-b border-slate-50 p-3 sm:p-5 flex flex-col md:flex-row md:items-center gap-3 sm:gap-4 bg-white">
                        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 flex-wrap">
                            <span className="bg-red-600 text-white font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 text-xs sm:text-sm rounded shadow-sm whitespace-nowrap shrink-0">
                                Day - {safeDayNumber}
                            </span>
                            <h3 className="text-base sm:text-xl md:text-2xl font-bold text-blue-900 leading-tight min-w-0 break-words">
                                {title}
                            </h3>
                        </div>
                        {location && (
                            <div className="flex items-center gap-2 text-muted-foreground shrink-0">
                                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground" />
                                <span className="text-xs sm:text-sm truncate max-w-[180px] sm:max-w-[220px]">{location}</span>
                            </div>
                        )}
                    </div>

                    {/* Body - tighter padding on small screens for wider text area */}
                    <div className="relative z-10 p-3 sm:p-5 md:p-8 grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-4 sm:gap-6 md:gap-10">
                        <div className="space-y-3 sm:space-y-4 min-w-0">
                            {descriptionHtml ? (
                                <div className="max-h-64 overflow-y-auto pr-0.5 sm:pr-1">
                                    <div
                                        className="prose prose-sm sm:prose-base max-w-none text-muted-foreground leading-relaxed text-justify [text-align-last:left] [hyphens:auto] break-words [overflow-wrap:anywhere] [&_strong]:font-semibold [&_p]:mb-3 [&_p:last-child]:mb-0 [&_a]:text-primary [&_a]:underline [&_a]:cursor-pointer hover:[&_a]:text-primary/80"
                                        dangerouslySetInnerHTML={{ __html: descriptionHtml }}
                                    />
                                </div>
                            ) : (
                                <p className="text-muted-foreground">Description will be updated soon.</p>
                            )}

                            <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                                <div>
                                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Destinations</span>
                                    <div className="flex flex-wrap gap-2 mt-1.5">
                                        {destinations.length > 0 ? (
                                            destinations.map((dest) => (
                                                <Link
                                                    key={dest.id}
                                                    to={`/destinations/${dest.slug}`}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold hover:bg-blue-100 transition-colors border border-blue-100 min-w-0 max-w-full"
                                                >
                                                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                                                    <span className="truncate max-w-[220px]">{dest.title}</span>
                                                </Link>
                                            ))
                                        ) : (
                                            <span className="text-sm text-muted-foreground">No destinations available.</span>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Things to Do</span>
                                    <div className="flex flex-wrap gap-2 mt-1.5">
                                        {thingsToDo.length > 0 ? (
                                            thingsToDo.map((act) => (
                                                <Link
                                                    key={act.id}
                                                    to={`/things-to-do/${act.slug}`}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs font-semibold hover:bg-green-100 transition-colors border border-green-100 min-w-0 max-w-full"
                                                >
                                                    <Activity className="w-3.5 h-3.5 shrink-0" />
                                                    <span className="truncate max-w-[220px]">{act.title}</span>
                                                </Link>
                                            ))
                                        ) : (
                                            <span className="text-sm text-muted-foreground">No activities available.</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative h-48 sm:h-56 md:h-64 lg:h-64 lg:min-h-0 shrink-0 rounded-lg overflow-hidden">
                            {imgFailed ? (
                                <div className="absolute inset-0 w-full h-full bg-slate-100 text-slate-500 flex items-center justify-center text-sm">
                                    Image not available
                                </div>
                            ) : (
                                <img
                                    src={imgSrc}
                                    alt={title}
                                    className="absolute inset-0 w-full h-full object-cover rounded-lg hover:scale-105 transition-transform duration-500"
                                    onError={() => {
                                        if (imgSrc !== fallbackImage) {
                                            setImgSrc(fallbackImage);
                                            return;
                                        }
                                        setImgFailed(true);
                                    }}
                                />
                            )}
                        </div>
                    </div>

                    {/* Footer - Driver & vehicle (common for all tours) - compact on small screens */}
                    <div className="bg-slate-50 border-t p-2.5 sm:p-4 md:p-6">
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

        </div>
    );
};
