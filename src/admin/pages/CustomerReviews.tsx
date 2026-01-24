
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MoreVertical, Check, X, Clock } from "lucide-react";
import { useState } from "react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Review {
    id: string;
    customerName: string;
    customerEmail: string;
    tourName: string;
    rating: number;
    comment: string;
    status: "pending" | "approved" | "rejected";
    createdAt: string;
    avatar?: string;
}

const mockReviews: Review[] = [
    {
        id: "1",
        customerName: "John Smith",
        customerEmail: "john@example.com",
        tourName: "Kandy Cultural Experience",
        rating: 5,
        comment: "Absolutely amazing experience! The guide was knowledgeable and friendly. Highly recommend!",
        status: "approved",
        createdAt: "2024-01-20",
    },
    {
        id: "2",
        customerName: "Sarah Johnson",
        customerEmail: "sarah@example.com",
        tourName: "Sigiriya Day Trip",
        rating: 4,
        comment: "Great tour overall. The views from the top were breathtaking. Would've appreciated more time at the site.",
        status: "approved",
        createdAt: "2024-01-18",
    },
    {
        id: "3",
        customerName: "Michael Brown",
        customerEmail: "michael@example.com",
        tourName: "Beach Paradise Tour",
        rating: 5,
        comment: "Perfect beach getaway. Clean beaches, great food, and excellent service throughout.",
        status: "pending",
        createdAt: "2024-01-22",
    },
    {
        id: "4",
        customerName: "Emily Davis",
        customerEmail: "emily@example.com",
        tourName: "Wildlife Safari",
        rating: 3,
        comment: "Good experience but the timing could be better. Saw some elephants which was nice.",
        status: "pending",
        createdAt: "2024-01-21",
    },
];

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    className={cn(
                        "h-4 w-4",
                        star <= rating 
                            ? "fill-amber-400 text-amber-400" 
                            : "fill-muted text-muted"
                    )}
                />
            ))}
        </div>
    );
}

function getStatusBadge(status: Review["status"]) {
    switch (status) {
        case "approved":
            return (
                <Badge className="bg-emerald-500 hover:bg-emerald-600">
                    <Check className="h-3 w-3 mr-1" />
                    Approved
                </Badge>
            );
        case "rejected":
            return (
                <Badge variant="destructive">
                    <X className="h-3 w-3 mr-1" />
                    Rejected
                </Badge>
            );
        case "pending":
            return (
                <Badge variant="secondary" className="text-amber-600 bg-amber-100 dark:bg-amber-500/20">
                    <Clock className="h-3 w-3 mr-1" />
                    Pending
                </Badge>
            );
    }
}

export default function CustomerReviews() {
    const [reviews, setReviews] = useState<Review[]>(mockReviews);

    const updateReviewStatus = (id: string, status: Review["status"]) => {
        setReviews(reviews.map(r => r.id === id ? { ...r, status } : r));
        toast.success(`Review ${status}`);
    };

    const pendingCount = reviews.filter(r => r.status === "pending").length;

    return (
        <div className="space-y-6">
            <AdminPageHeader
                heading="Customer Reviews"
                description={`Manage customer feedback and testimonials. ${pendingCount} pending review${pendingCount !== 1 ? 's' : ''}.`}
            />

            <div className="grid gap-4">
                {reviews.map((review) => (
                    <Card key={review.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-5">
                            <div className="flex items-start justify-between gap-4">
                                {/* Avatar and Info */}
                                <div className="flex items-start gap-4">
                                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                        <span className="text-primary font-semibold text-lg">
                                            {review.customerName.charAt(0)}
                                        </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-3 mb-1">
                                            <h3 className="font-semibold">{review.customerName}</h3>
                                            {getStatusBadge(review.status)}
                                        </div>
                                        <p className="text-sm text-muted-foreground mb-2">
                                            {review.tourName} • {review.createdAt}
                                        </p>
                                        <StarRating rating={review.rating} />
                                        <p className="mt-3 text-sm text-foreground/80 leading-relaxed">
                                            "{review.comment}"
                                        </p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="shrink-0">
                                            <MoreVertical className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem onClick={() => updateReviewStatus(review.id, "approved")}>
                                            <Check className="h-4 w-4 mr-2 text-emerald-500" />
                                            Approve
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => updateReviewStatus(review.id, "rejected")}>
                                            <X className="h-4 w-4 mr-2 text-destructive" />
                                            Reject
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {reviews.length === 0 && (
                    <Card className="border-dashed">
                        <CardContent className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                            <Star className="h-12 w-12 mb-4 opacity-50" />
                            <p className="font-medium">No reviews yet</p>
                            <p className="text-sm">Customer reviews will appear here.</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
