import { DayItinerary } from "@/lib/data/tourPackages";
import { ShieldCheck } from "lucide-react";

interface ItineraryBriefProps {
    days: DayItinerary[];
}

export const ItineraryBrief = ({ days }: ItineraryBriefProps) => {
    if (!days || days.length === 0) {
        return null;
    }

    return (
        <div className="mb-12">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-foreground">
                Itinerary In Brief
            </h2>
            <div className="border border-border/60 rounded-xl overflow-hidden shadow-sm">
                {days.map((day, index) => {
                    const topic = (day.topic || "").trim();
                    const subTopic = (day.subTopic || "").trim();
                    const title = topic
                        ? (subTopic ? `${topic} - ${subTopic}` : topic)
                        : "Itinerary details will be updated soon";
                    const dayNumber = typeof day.dayNumber === "number" && day.dayNumber > 0
                        ? day.dayNumber
                        : index + 1;

                    return (
                        <div
                            key={day.id || day.dayNumber}
                            className={`p-4 sm:p-5 border-b border-border/60 last:border-b-0 transition-colors ${
                                index % 2 === 0 ? "bg-muted/10" : "bg-background"
                            }`}
                        >
                            {/* Mobile: stacked; Desktop: 3-column (Day | Activity | Safe driver) */}
                            <div className="flex flex-col sm:grid sm:grid-cols-[minmax(0,72px)_1fr_minmax(0,180px)] sm:gap-4 md:gap-5 gap-3 items-stretch sm:items-center">
                                {/* Day badge */}
                                <div className="flex items-center gap-2 sm:flex-col sm:border-r sm:border-border/60 sm:pr-4 md:pr-5 sm:justify-center sm:self-center">
                                    <span className="text-muted-foreground text-xs sm:text-sm uppercase tracking-wide font-medium">
                                        Day
                                    </span>
                                    <span className="text-2xl sm:text-3xl font-bold text-foreground tabular-nums">
                                        {dayNumber}
                                    </span>
                                    <span className="hidden sm:inline text-muted-foreground text-sm">:</span>
                                </div>

                                {/* Activity */}
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm sm:text-base font-medium text-foreground leading-snug truncate whitespace-nowrap">
                                        {title}
                                    </p>
                                </div>

                                {/* Safe & professional driver (common for all) */}
                                <div className="min-w-0 pt-1 sm:pt-0 border-t border-border/40 sm:border-t-0 flex items-center gap-2 justify-start sm:justify-end">
                                    <span className="w-7 h-7 sm:w-6 sm:h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                                        <ShieldCheck className="w-3.5 h-3.5 sm:w-3.5 sm:h-3.5" />
                                    </span>
                                    <p className="text-xs sm:text-sm font-medium text-foreground">
                                        Safe & professional driver
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
