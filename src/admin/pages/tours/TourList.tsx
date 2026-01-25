
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { DataTable, Column } from "@/admin/components/ui/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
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
import { Edit, Trash2, Eye, Filter, RefreshCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import { tourService, AdminTourPackage } from "@/admin/services/tourService";
import { DeleteDialog } from "@/admin/components/ui/DeleteDialog";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

export default function TourList() {
    const navigate = useNavigate();
    const [data, setData] = useState<AdminTourPackage[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    // Filter States
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [typeFilter, setTypeFilter] = useState("all");

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setLoading(true);
        setData(tourService.getAll());
        setLoading(false);
    };

    const handleDelete = () => {
        if (deleteId) {
            tourService.delete(deleteId);
            toast.success("Tour package deleted successfully");
            setDeleteId(null);
            loadData();
        }
    };

    const handleTogglePublish = (id: string, currentStatus: boolean) => {
        // Optimistic Update
        setData(prev => prev.map(item => 
            item.id === id ? { ...item, published: !currentStatus } : item
        ));

        // Call API
        try {
            tourService.update(id, { published: !currentStatus });
            toast.success(currentStatus 
                ? "Package unpublished successfully" 
                : "Package published successfully"
            );
        } catch (error) {
            // Revert on error
            setData(prev => prev.map(item => 
                item.id === id ? { ...item, published: currentStatus } : item
            ));
            toast.error("Failed to update status");
        }
    };

    const clearFilters = () => {
        setSearchQuery("");
        setStatusFilter("all");
        setTypeFilter("all");
    };

    // Derived Data
    const filteredData = useMemo(() => {
        return data.filter(item => {
            // Search Filter
            const matchesSearch = 
                item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.itinerary.some(day => 
                    day.location.toLowerCase().includes(searchQuery.toLowerCase())
                );

            // Status Filter
            const matchesStatus = 
                statusFilter === "all" ? true :
                statusFilter === "published" ? item.published :
                statusFilter === "draft" ? !item.published : true;

            // Type Filter
            const matchesType = 
                typeFilter === "all" ? true :
                item.type === typeFilter;

            return matchesSearch && matchesStatus && matchesType;
        });
    }, [data, searchQuery, statusFilter, typeFilter]);

    const uniqueTypes = useMemo(() => {
        const types = new Set(data.map(item => item.type).filter(Boolean));
        return Array.from(types);
    }, [data]);

    const columns: Column<AdminTourPackage>[] = [
        {
            key: "name",
            header: "Package",
            render: (item) => (
                <div className={`flex items-center gap-4 ${!item.published ? 'opacity-70' : ''}`}>
                    <div className="h-12 w-20 flex-shrink-0 overflow-hidden rounded-md border bg-muted">
                        <img 
                            src={item.heroImage} 
                            alt={item.name} 
                            className="h-full w-full object-cover transition-transform hover:scale-105" 
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-semibold text-foreground">{item.name}</span>
                        <span className="text-xs text-muted-foreground">REF: {item.slug}</span>
                    </div>
                </div>
            ),
            width: "w-[300px]"
        },
        {
            key: "duration",
            header: "Duration",
            render: (item) => (
                <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium">{item.duration}</span>
                    {item.type && (
                        <Badge variant="secondary" className="w-fit text-[10px] px-1.5 py-0 h-5 font-normal">
                             {item.type}
                        </Badge>
                    )}
                </div>
            ),
            width: "w-[180px]"
        },
        {
            key: "price",
            header: "Price",
            render: (item) => {
                const currency = item.price?.currency || "USD";
                const amount = item.price?.amount || 0;
                const discounted = item.price?.discountedAmount;

                return (
                    <div className="flex flex-col">
                        {discounted ? (
                            <>
                                <span className="text-xs text-muted-foreground line-through">
                                    {currency} {amount.toLocaleString()}
                                </span>
                                <span className="font-bold text-foreground">
                                    {currency} {discounted.toLocaleString()} <span className="text-[10px] font-normal text-muted-foreground">PP</span>
                                </span>
                            </>
                        ) : (
                            <span className="font-bold text-foreground">
                                {currency} {amount.toLocaleString()} <span className="text-[10px] font-normal text-muted-foreground">PP</span>
                            </span>
                        )}
                    </div>
                );
            },
            width: "w-[120px]"
        },
        {
            key: "published",
            header: "Status",
            render: (item) => (
                <div className="flex items-center gap-2">
                    <Switch
                        checked={item.published}
                        onCheckedChange={() => handleTogglePublish(item.id, !!item.published)}
                        aria-label="Toggle publish"
                    />
                    <Badge variant={item.published ? "default" : "secondary"} className={item.published ? "bg-green-600 hover:bg-green-700" : ""}>
                        {item.published ? "Published" : "Draft"}
                    </Badge>
                </div>
            ),
            width: "w-[150px]"
        }
    ];

    if (loading) {
        return (
            <div className="space-y-6">
                 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-48" />
                        <Skeleton className="h-4 w-64" />
                    </div>
                    <Skeleton className="h-10 w-32" />
                 </div>
                 <div className="space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-[400px] w-full rounded-lg" />
                 </div>
            </div>
        ); 
    }

    return (
        <div className="animate-in fade-in duration-500">
            <AdminPageHeader
                heading="Tour Packages"
                description="Manage your travel packages and itineraries."
                action={{
                    label: "Add New Package",
                    onClick: () => navigate("/admin/tours/new")
                }}
            />

            <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
                {/* Custom Toolbar */}
                <div className="border-b p-4 flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center bg-muted/20">
                    <div className="relative w-full max-w-sm">
                        <Input 
                            placeholder="Search by package, ref, destination..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 h-10 bg-background"
                        />
                        <div className="absolute left-3 top-2.5 text-muted-foreground">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                        </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-[140px] h-10 bg-background">
                                <div className="flex items-center gap-2">
                                    <Filter className="h-3.5 w-3.5 text-muted-foreground" />
                                    <SelectValue placeholder="Status" />
                                </div>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="published">Published</SelectItem>
                                <SelectItem value="draft">Unpublished</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select value={typeFilter} onValueChange={setTypeFilter}>
                            <SelectTrigger className="w-[140px] h-10 bg-background">
                                <SelectValue placeholder="All Types" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Types</SelectItem>
                                {uniqueTypes.map(type => (
                                    <SelectItem key={type as string} value={type as string}>{type}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        {(searchQuery || statusFilter !== "all" || typeFilter !== "all") && (
                             <Button variant="ghost" size="sm" onClick={clearFilters} className="h-10 px-3 text-muted-foreground hover:text-foreground">
                                <RefreshCcw className="mr-2 h-3.5 w-3.5" />
                                Reset
                             </Button>
                        )}
                    </div>
                </div>

                <DataTable
                    data={filteredData}
                    columns={columns}
                    // We handle search externally now, so we don't pass searchKey
                    actions={(item) => (
                        <div className="flex items-center justify-end gap-1">
                             <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted" onClick={() => window.open(`/tour-packages/${item.slug}`, '_blank')}>
                                            <Eye className="h-4 w-4 text-muted-foreground/70" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>View Public Page</TooltipContent>
                                </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted" onClick={() => navigate(`/admin/tours/${item.id}`)}>
                                            <Edit className="h-4 w-4 text-muted-foreground/70" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Edit Package</TooltipContent>
                                </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive/70 hover:text-destructive hover:bg-destructive/10" onClick={() => setDeleteId(item.id)}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Delete Package</TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </div>
                    )}
                />
            </div>

            <DeleteDialog
                open={!!deleteId}
                onOpenChange={(open) => !open && setDeleteId(null)}
                onConfirm={handleDelete}
                title="Delete Tour Package"
                description="Are you sure you want to delete this tour package? This action cannot be undone."
            />
        </div>
    );
}
