import { DayItinerary } from "@/lib/data/tourPackages";

interface ItineraryBriefProps {
    days: DayItinerary[];
}

export const ItineraryBrief = ({ days }: ItineraryBriefProps) => {
    if (!days || days.length === 0) {
        return null;
    }

    return (
        <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Itinerary In Brief</h2>
            <div className="border rounded-lg overflow-hidden">
                {days.map((day, index) => {
                    // Build title from topic and subTopic
                    const title = day.subTopic 
                        ? `${day.topic} - ${day.subTopic}` 
                        : day.topic;
                    
                    // Build accommodation string from hotel details
                    const accommodationText = day.accommodation && day.hotelName
                        ? day.hotelLocation
                            ? `${day.hotelName} - ${day.hotelLocation}`
                            : day.hotelName
                        : null;

                    return (
                        <div
                            key={day.id || day.dayNumber}
                            className={`grid grid-cols-[80px_1fr_auto] gap-4 p-4 border-b last:border-b-0 items-center hover:bg-muted/30 transition-colors ${index % 2 === 0 ? "bg-muted/10" : "bg-white"
                                }`}
                        >
                            <div className="flex flex-col items-center justify-center font-bold text-lg border-r pr-4">
                                <span className="text-muted-foreground text-sm uppercase">Day</span>
                                <span>{day.dayNumber}</span>
                                <span className="text-muted-foreground">:</span>
                            </div>

                            <div className="font-medium text-foreground">
                                {title}
                            </div>

                            <div className="text-sm text-right text-muted-foreground">
                                {accommodationText && (
                                    <div className="flex flex-col items-end">
                                        {accommodationText.split(' - ').map((part, i) => (
                                            <span key={i} className={i === 0 ? "font-medium text-foreground" : ""}>
                                                {part} {i === 0 && accommodationText.includes(' - ') ? '-' : ''}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
