
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { 
    Edit, Trash2, Eye, RefreshCcw, Plus, Search, 
    Star, MessageSquare, Clock, CheckCircle2, XCircle,
    ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, MoreVertical
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import { DeleteDialog } from "@/admin/components/ui/DeleteDialog";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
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
                        "h-3 w-3",
                        star <= rating 
                            ? "fill-amber-400 text-amber-400" 
                            : "fill-muted text-muted"
                    )}
                />
            ))}
        </div>
    );
}

export default function CustomerReviews() {
    const navigate = useNavigate();
    const [data, setData] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    // Filter States
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("all");

    // Pagination States
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setLoading(true);
        // Simulate API call
        setData(mockReviews);
        setLoading(false);
    };

    const handleDelete = () => {
        if (deleteId) {
            setData(data.filter(r => r.id !== deleteId));
            toast.success("Review deleted successfully");
            setDeleteId(null);
        }
    };

    const updateReviewStatus = (id: string, status: Review["status"]) => {
        setData(data.map(r => r.id === id ? { ...r, status } : r));
        toast.success(`Review ${status}`);
    };

    const clearFilters = () => {
        setSearchQuery("");
        setStatusFilter("all");
    };

    // Stats calculation
    const stats = useMemo(() => {
        const total = data.length;
        const pending = data.filter(r => r.status === "pending").length;
        const avgRating = total > 0 
            ? (data.reduce((acc, curr) => acc + curr.rating, 0) / total).toFixed(1) 
            : "0.0";
        return { total, pending, avgRating };
    }, [data]);

    // Derived Data
    const filteredData = useMemo(() => {
        return data.filter(item => {
            const matchesSearch = 
                item.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.tourName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.comment.toLowerCase().includes(searchQuery.toLowerCase());
            
            const matchesStatus = statusFilter === "all" || item.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [data, searchQuery, statusFilter]);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, statusFilter]);

    // Paginated data
    const paginatedData = useMemo(() => {
        const start = (currentPage - 1) * pageSize;
        const end = start + pageSize;
        return filteredData.slice(start, end);
    }, [filteredData, currentPage, pageSize]);

    if (loading) {
         return (
            <div className="space-y-6 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-48" />
                        <Skeleton className="h-4 w-64" />
                    </div>
                    <Skeleton className="h-10 w-32" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3].map(i => (
                        <Skeleton key={i} className="h-24 rounded-xl" />
                    ))}
                </div>
                <Skeleton className="h-[400px] w-full rounded-xl" />
            </div>
        ); 
    }

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="p-6 space-y-6 animate-in fade-in duration-500">
                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Customer Reviews</h1>
                        <p className="text-muted-foreground mt-1">
                            Manage feedback and testimonials from your travelers
                        </p>
                    </div>
                    <Button 
                        onClick={() => navigate("/admin/reviews/new")}
                        className="gap-2 bg-primary hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-200"
                    >
                        <Plus className="w-4 h-4" />
                        Add Review
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 md:grid-cols-3 gap-4">
                    <Card className="border border-border bg-white dark:bg-card shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 rounded-lg bg-primary/10">
                                    <MessageSquare className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                                    <p className="text-xs text-muted-foreground">Total Reviews</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border border-border bg-white dark:bg-card shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 rounded-lg bg-amber-500/10">
                                    <Clock className="w-5 h-5 text-amber-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">{stats.pending}</p>
                                    <p className="text-xs text-muted-foreground">Pending Approval</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border border-border bg-white dark:bg-card shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 rounded-lg bg-yellow-500/10">
                                    <Star className="w-5 h-5 text-yellow-600 fill-yellow-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">{stats.avgRating}</p>
                                    <p className="text-xs text-muted-foreground">Average Rating</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Table Section */}
                <div className="bg-white dark:bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                    {/* Filters Toolbar */}
                    <div className="border-b border-border p-4 flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center bg-muted/20">
                        <div className="flex items-center gap-2 w-full max-w-2xl">
                            <div className="relative w-full max-w-md">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input 
                                    placeholder="Search reviews..." 
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 h-10 bg-background border-border focus:border-primary"
                                />
                            </div>
                            <Select value={statusFilter} onValueChange={setStatusFilter}>
                                <SelectTrigger className="w-[150px] h-10 bg-background border-border">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Status</SelectItem>
                                    <SelectItem value="approved">Approved</SelectItem>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="rejected">Rejected</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                            {(searchQuery || statusFilter !== "all") && (
                                <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    onClick={clearFilters} 
                                    className="h-10 px-3 text-muted-foreground hover:text-foreground gap-2"
                                >
                                    <RefreshCcw className="h-3.5 w-3.5" />
                                    Reset
                                </Button>
                            )}

                            {/* Results count */}
                            <div className="text-sm text-muted-foreground ml-auto">
                                Showing <span className="font-medium text-foreground">{filteredData.length}</span> of {data.length}
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-muted/30 border-b border-border">
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[300px]">Customer</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[200px]">Tour / Activity</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[120px]">Rating</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[150px]">Date</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[120px]">Status</th>
                                    <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[120px]">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedData.map((item) => (
                                    <tr key={item.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                                        {/* Customer Column */}
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                                    {item.avatar ? (
                                                        <img src={item.avatar} alt={item.customerName} className="h-full w-full rounded-full object-cover" />
                                                    ) : (
                                                        <span className="text-primary font-semibold text-sm">
                                                            {item.customerName.charAt(0)}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="flex flex-col min-w-0">
                                                    <span className="font-semibold text-sm text-foreground truncate">{item.customerName}</span>
                                                    <span className="text-xs text-muted-foreground truncate">{item.customerEmail}</span>
                                                </div>
                                            </div>
                                        </td>
                                        {/* Tour Column */}
                                        <td className="px-4 py-4">
                                            <span className="text-sm text-foreground">{item.tourName}</span>
                                        </td>
                                        {/* Rating Column */}
                                        <td className="px-4 py-4">
                                            <StarRating rating={item.rating} />
                                        </td>
                                        {/* Date Column */}
                                        <td className="px-4 py-4">
                                            <span className="text-sm text-muted-foreground">{item.createdAt}</span>
                                        </td>
                                        {/* Status Column */}
                                        <td className="px-4 py-4">
                                            {item.status === 'approved' && (
                                                <Badge className="bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25 border-emerald-500/20">
                                                    Approved
                                                </Badge>
                                            )}
                                            {item.status === 'pending' && (
                                                <Badge variant="secondary" className="bg-amber-500/15 text-amber-600 border-amber-500/20">
                                                    Pending
                                                </Badge>
                                            )}
                                            {item.status === 'rejected' && (
                                                <Badge variant="destructive" className="bg-red-500/15 text-red-600 border-red-500/20">
                                                    Rejected
                                                </Badge>
                                            )}
                                        </td>
                                        {/* Actions Column */}
                                        <td className="px-4 py-4 text-right">
                                            <div className="flex items-center justify-end gap-1">
                                                {/* Status Actions */}
                                                {item.status === 'pending' && (
                                                    <>
                                                        <TooltipProvider>
                                                            <Tooltip>
                                                                <TooltipTrigger asChild>
                                                                    <Button 
                                                                        variant="ghost" 
                                                                        size="icon" 
                                                                        className="h-8 w-8 text-emerald-600 hover:bg-emerald-50" 
                                                                        onClick={() => updateReviewStatus(item.id, 'approved')}
                                                                    >
                                                                        <CheckCircle2 className="h-4 w-4" />
                                                                    </Button>
                                                                </TooltipTrigger>
                                                                <TooltipContent>Approve</TooltipContent>
                                                            </Tooltip>
                                                        </TooltipProvider>
                                                        <TooltipProvider>
                                                            <Tooltip>
                                                                <TooltipTrigger asChild>
                                                                    <Button 
                                                                        variant="ghost" 
                                                                        size="icon" 
                                                                        className="h-8 w-8 text-red-600 hover:bg-red-50" 
                                                                        onClick={() => updateReviewStatus(item.id, 'rejected')}
                                                                    >
                                                                        <XCircle className="h-4 w-4" />
                                                                    </Button>
                                                                </TooltipTrigger>
                                                                <TooltipContent>Reject</TooltipContent>
                                                            </Tooltip>
                                                        </TooltipProvider>
                                                    </>
                                                )}
                                                
                                                <TooltipProvider>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <Button 
                                                                variant="ghost" 
                                                                size="icon" 
                                                                className="h-8 w-8 hover:bg-primary/10 hover:text-primary" 
                                                                onClick={() => navigate(`/admin/reviews/${item.id}`)}
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent>Edit</TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>
                                                <TooltipProvider>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <Button 
                                                                variant="ghost" 
                                                                size="icon" 
                                                                className="h-8 w-8 text-destructive/70 hover:text-destructive hover:bg-destructive/10" 
                                                                onClick={() => setDeleteId(item.id)}
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent>Delete</TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/10">
                        <div className="text-sm text-muted-foreground">
                            Showing {Math.min((currentPage - 1) * pageSize + 1, filteredData.length)} to {Math.min(currentPage * pageSize, filteredData.length)} of {filteredData.length} records
                        </div>
                        <div className="flex items-center gap-4">
                            {/* Page Size Selector */}
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">Rows</span>
                                <Select value={String(pageSize)} onValueChange={(val) => { setPageSize(Number(val)); setCurrentPage(1); }}>
                                    <SelectTrigger className="w-[70px] h-8 bg-background">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="5">5</SelectItem>
                                        <SelectItem value="10">10</SelectItem>
                                        <SelectItem value="20">20</SelectItem>
                                        <SelectItem value="50">50</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            
                            {/* Page Info */}
                            <div className="text-sm font-medium">
                                Page {currentPage} of {Math.ceil(filteredData.length / pageSize) || 1}
                            </div>
                            
                            {/* Navigation Buttons */}
                            <div className="flex items-center gap-1">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => setCurrentPage(1)}
                                    disabled={currentPage === 1}
                                >
                                    <ChevronsLeft className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                    disabled={currentPage === 1}
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => setCurrentPage(p => Math.min(Math.ceil(filteredData.length / pageSize), p + 1))}
                                    disabled={currentPage >= Math.ceil(filteredData.length / pageSize)}
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => setCurrentPage(Math.ceil(filteredData.length / pageSize))}
                                    disabled={currentPage >= Math.ceil(filteredData.length / pageSize)}
                                >
                                    <ChevronsRight className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Empty State */}
                    {filteredData.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                                <MessageSquare className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-semibold text-foreground mb-2">No reviews found</h3>
                            <p className="text-muted-foreground text-sm max-w-sm">
                                {searchQuery 
                                    ? "Try adjusting your search to find what you're looking for."
                                    : "Get started by adding your first customer review."
                                }
                            </p>
                            {!searchQuery && (
                                <Button 
                                    onClick={() => navigate("/admin/reviews/new")}
                                    className="mt-4 gap-2"
                                >
                                    <Plus className="w-4 h-4" />
                                    Add Review
                                </Button>
                            )}
                        </div>
                    )}
                </div>

                <DeleteDialog
                    open={!!deleteId}
                    onOpenChange={(open) => !open && setDeleteId(null)}
                    onConfirm={handleDelete}
                    title="Delete Review"
                    description="Are you sure you want to delete this review? This action cannot be undone."
                />
            </div>
        </div>
    );
}
