import { DayItinerary } from "@/lib/data/tourPackages";

interface ItineraryBriefProps {
    days: DayItinerary[];
}

export const ItineraryBrief = ({ days }: ItineraryBriefProps) => {
    return (
        <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Itinerary In Brief</h2>
            <div className="border rounded-lg overflow-hidden">
                {days.map((day, index) => (
                    <div
                        key={day.day}
                        className={`grid grid-cols-[80px_1fr_auto] gap-4 p-4 border-b last:border-b-0 items-center hover:bg-muted/30 transition-colors ${index % 2 === 0 ? "bg-muted/10" : "bg-white"
                            }`}
                    >
                        <div className="flex flex-col items-center justify-center font-bold text-lg border-r pr-4">
                            <span className="text-muted-foreground text-sm uppercase">Day</span>
                            <span>{day.day}</span>
                            <span className="text-muted-foreground">:</span>
                        </div>

                        <div className="font-medium text-foreground">
                            {day.title}
                        </div>

                        <div className="text-sm text-right text-muted-foreground">
                            {day.accommodation && (
                                <div className="flex flex-col items-end">
                                    {day.accommodation.split(' - ').map((part, i) => (
                                        <span key={i} className={i === 0 ? "font-medium text-foreground" : ""}>
                                            {part} {i === 0 && day.accommodation && day.accommodation.includes(' - ') ? '-' : ''}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
