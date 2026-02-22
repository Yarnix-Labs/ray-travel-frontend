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
            {/* Three columns: equal gaps, middle column gets more space for title */}
            <div className="max-w-3xl rounded-2xl border border-border/50 bg-card shadow-sm overflow-hidden">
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
                            className={`grid grid-cols-1 sm:grid-cols-[auto_1fr_auto] sm:gap-x-8 sm:items-center p-4 sm:p-5 gap-3 ${
                                index < days.length - 1 ? "border-b border-border/40" : ""
                            } ${index % 2 === 0 ? "bg-muted/5 sm:bg-transparent" : "bg-muted/5"}`}
                        >
                            {/* Column 1: Day pill - narrow, fixed to content */}
                            <div className="flex items-center gap-2 shrink-0">
                                <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-primary/10 text-primary font-bold text-sm sm:text-base tabular-nums">
                                    {dayNumber}
                                </span>
                                <span className="text-muted-foreground text-xs uppercase tracking-wide font-medium sm:sr-only">
                                    Day
                                </span>
                            </div>

                            {/* Column 2: Activity/title - more space, shifted right from day number */}
                            <div className="min-w-0 pl-4 sm:pl-7">
                                <p className="text-sm sm:text-base font-medium text-foreground leading-snug break-words">
                                    {title}
                                </p>
                            </div>

                            {/* Column 3: Driver - narrow, fixed to content */}
                            <div className="flex items-center gap-2 pt-2 sm:pt-0 border-t border-border/40 sm:border-t-0 shrink-0">
                                <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                    <ShieldCheck className="w-3.5 h-3.5" />
                                </span>
                                <span className="text-xs sm:text-sm font-medium text-muted-foreground whitespace-nowrap">
                                    Safe & professional driver
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
