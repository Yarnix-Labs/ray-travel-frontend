
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { DataTable, Column } from "@/admin/components/ui/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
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
    Edit, Trash2, Eye, Filter, RefreshCcw, Plus, Search, 
    Package, TrendingUp, Globe, Clock, ChevronLeft, ChevronRight,
    ChevronsLeft, ChevronsRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import { DeleteDialog } from "@/admin/components/ui/DeleteDialog";

// In-memory store (replaces removed tourService)
export interface AdminTourPackage {
    id: string;
    name: string;
    slug: string;
    heroImage?: string;
    type?: string;
    duration?: string;
    itinerary: { location?: string; [key: string]: unknown }[];
    price?: { amount?: number; discountedAmount?: number; currency?: string };
    description?: string;
    includes?: string;
    excludes?: string;
    highlights?: string[];
    published?: boolean;
}

const tourStoreList: AdminTourPackage[] = [];
export const tourStore = {
    getAll: () => [...tourStoreList],
    getById: (id: string) => tourStoreList.find((t) => t.id === id),
    create: (payload: Omit<AdminTourPackage, "id">) => {
        const id = `tour-${Date.now()}`;
        const item: AdminTourPackage = { ...payload, id };
        tourStoreList.push(item);
        return item;
    },
    update: (id: string, payload: Partial<AdminTourPackage>) => {
        const i = tourStoreList.findIndex((t) => t.id === id);
        if (i >= 0) tourStoreList[i] = { ...tourStoreList[i], ...payload };
    },
    delete: (id: string) => {
        const i = tourStoreList.findIndex((t) => t.id === id);
        if (i >= 0) tourStoreList.splice(i, 1);
    },
};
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

    // Pagination States
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setLoading(true);
        setData(tourStore.getAll());
        setLoading(false);
    };

    const handleDelete = () => {
        if (deleteId) {
            tourStore.delete(deleteId);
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
            tourStore.update(id, { published: !currentStatus });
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

    // Stats calculation
    const stats = useMemo(() => {
        const published = data.filter(item => item.published).length;
        const draft = data.filter(item => !item.published).length;
        const types = new Set(data.map(item => item.type).filter(Boolean)).size;
        return { total: data.length, published, draft, types };
    }, [data]);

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

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, statusFilter, typeFilter]);

    // Paginated data
    const paginatedData = useMemo(() => {
        const start = (currentPage - 1) * pageSize;
        const end = start + pageSize;
        return filteredData.slice(start, end);
    }, [filteredData, currentPage, pageSize]);

    const uniqueTypes = useMemo(() => {
        const types = new Set(data.map(item => item.type).filter(Boolean));
        return Array.from(types);
    }, [data]);

    const columns: Column<AdminTourPackage>[] = [
        {
            key: "name",
            header: "Package",
            render: (item) => (
                <div className={`flex items-center gap-4 ${!item.published ? 'opacity-60' : ''}`}>
                    <div className="h-14 w-24 flex-shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                        <img 
                            src={item.heroImage} 
                            alt={item.name} 
                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-110" 
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="font-semibold text-foreground hover:text-primary transition-colors cursor-pointer">
                            {item.name}
                        </span>
                        <span className="text-xs text-muted-foreground font-mono">
                            REF: {item.slug}
                        </span>
                    </div>
                </div>
            ),
            width: "w-[320px]"
        },
        {
            key: "duration",
            header: "Duration",
            render: (item) => (
                <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                        <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                        {item.duration}
                    </div>
                    {item.type && (
                        <Badge 
                            variant="secondary" 
                            className="w-fit text-[10px] px-2 py-0.5 font-medium bg-primary/10 text-primary border-0"
                        >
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
                    <div className="flex flex-col gap-0.5">
                        {discounted ? (
                            <>
                                <span className="text-xs text-muted-foreground line-through">
                                    {currency} {amount.toLocaleString()}
                                </span>
                                <span className="font-bold text-lg text-foreground">
                                    {currency} {discounted.toLocaleString()}
                                </span>
                                <span className="text-[10px] text-muted-foreground">per person</span>
                            </>
                        ) : (
                            <>
                                <span className="font-bold text-lg text-foreground">
                                    {currency} {amount.toLocaleString()}
                                </span>
                                <span className="text-[10px] text-muted-foreground">per person</span>
                            </>
                        )}
                    </div>
                );
            },
            width: "w-[140px]"
        },
        {
            key: "published",
            header: "Status",
            render: (item) => (
                <div className="flex items-center gap-3">
                    <Switch
                        checked={item.published}
                        onCheckedChange={() => handleTogglePublish(item.id, !!item.published)}
                        aria-label="Toggle publish"
                        className="data-[state=checked]:bg-green-500"
                    />
                    <Badge 
                        variant={item.published ? "default" : "secondary"} 
                        className={`text-xs font-medium ${
                            item.published 
                                ? "bg-green-500/10 text-green-600 border border-green-500/20 hover:bg-green-500/20" 
                                : "bg-amber-500/10 text-amber-600 border border-amber-500/20"
                        }`}
                    >
                        {item.published ? "Published" : "Draft"}
                    </Badge>
                </div>
            ),
            width: "w-[180px]"
        }
    ];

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
                <div className="grid grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map(i => (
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
                        <h1 className="text-2xl font-bold text-foreground">Tour Packages</h1>
                        <p className="text-muted-foreground mt-1">
                            Manage your travel packages and itineraries
                        </p>
                    </div>
                    <Button 
                        onClick={() => navigate("/admin/tours/new")}
                        className="gap-2 bg-primary hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-200"
                    >
                        <Plus className="w-4 h-4" />
                        Add New Package
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Card className="border border-border bg-white dark:bg-card shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 rounded-lg bg-primary/10">
                                    <Package className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                                    <p className="text-xs text-muted-foreground">Total Packages</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border border-border bg-white dark:bg-card shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 rounded-lg bg-green-500/10">
                                    <Globe className="w-5 h-5 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">{stats.published}</p>
                                    <p className="text-xs text-muted-foreground">Published</p>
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
                                    <p className="text-2xl font-bold text-foreground">{stats.draft}</p>
                                    <p className="text-xs text-muted-foreground">Drafts</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border border-border bg-white dark:bg-card shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 rounded-lg bg-purple-500/10">
                                    <TrendingUp className="w-5 h-5 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">{stats.types}</p>
                                    <p className="text-xs text-muted-foreground">Categories</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Table Section */}
                <div className="bg-white dark:bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                    {/* Filters Toolbar */}
                    <div className="border-b border-border p-4 flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center bg-muted/20">
                        <div className="relative w-full max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input 
                                placeholder="Search by package name, ref, or destination..." 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 h-10 bg-background border-border focus:border-primary"
                            />
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                            <Select value={statusFilter} onValueChange={setStatusFilter}>
                                <SelectTrigger className="w-[140px] h-10 bg-background border-border">
                                    <div className="flex items-center gap-2">
                                        <Filter className="h-3.5 w-3.5 text-muted-foreground" />
                                        <SelectValue placeholder="Status" />
                                    </div>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Status</SelectItem>
                                    <SelectItem value="published">
                                        <span className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-green-500" />
                                            Published
                                        </span>
                                    </SelectItem>
                                    <SelectItem value="draft">
                                        <span className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-amber-500" />
                                            Unpublished
                                        </span>
                                    </SelectItem>
                                </SelectContent>
                            </Select>

                            <Select value={typeFilter} onValueChange={setTypeFilter}>
                                <SelectTrigger className="w-[150px] h-10 bg-background border-border">
                                    <SelectValue placeholder="All Types" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Types</SelectItem>
                                    {uniqueTypes.map(type => (
                                        <SelectItem key={type as string} value={type as string}>
                                            {type}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {(searchQuery || statusFilter !== "all" || typeFilter !== "all") && (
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
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[350px]">Package</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[180px]">Duration</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[140px]">Price</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[180px]">Status</th>
                                    <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[120px]">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedData.map((item) => (
                                    <tr key={item.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                                        {/* Package Column */}
                                        <td className="px-4 py-4">
                                            <div className={`flex items-center gap-4 ${!item.published ? 'opacity-60' : ''}`}>
                                                <div className="h-12 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                                                    {item.heroImage ? (
                                                        <img 
                                                            src={item.heroImage} 
                                                            alt={item.name} 
                                                            className="h-full w-full object-cover" 
                                                        />
                                                    ) : (
                                                        <div className="h-full w-full flex items-center justify-center">
                                                            <Package className="w-6 h-6 text-muted-foreground" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex flex-col gap-0.5 min-w-0">
                                                    <span className="font-semibold text-foreground truncate">{item.name}</span>
                                                    <span className="text-xs text-muted-foreground font-mono">REF: {item.slug}</span>
                                                </div>
                                            </div>
                                        </td>
                                        {/* Duration Column */}
                                        <td className="px-4 py-4">
                                            <div className="flex flex-col gap-1.5">
                                                <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                                                    <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                                                    {item.duration}
                                                </div>
                                                {item.type && (
                                                    <Badge variant="secondary" className="w-fit text-[10px] px-2 py-0.5 font-medium bg-primary/10 text-primary border-0">
                                                        {item.type}
                                                    </Badge>
                                                )}
                                            </div>
                                        </td>
                                        {/* Price Column */}
                                        <td className="px-4 py-4">
                                            <div className="flex flex-col gap-0.5">
                                                {item.price?.discountedAmount ? (
                                                    <>
                                                        <span className="text-xs text-muted-foreground line-through">
                                                            {item.price?.currency || 'USD'} {(item.price?.amount || 0).toLocaleString()}
                                                        </span>
                                                        <span className="font-bold text-foreground">
                                                            {item.price?.currency || 'USD'} {item.price.discountedAmount.toLocaleString()}
                                                        </span>
                                                    </>
                                                ) : (
                                                    <span className="font-bold text-foreground">
                                                        {item.price?.currency || 'USD'} {(item.price?.amount || 0).toLocaleString()}
                                                    </span>
                                                )}
                                                <span className="text-[10px] text-muted-foreground">per person</span>
                                            </div>
                                        </td>
                                        {/* Status Column */}
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-3">
                                                <Switch
                                                    checked={item.published}
                                                    onCheckedChange={() => handleTogglePublish(item.id, !!item.published)}
                                                    className="data-[state=checked]:bg-green-500"
                                                />
                                                <Badge 
                                                    variant="secondary"
                                                    className={`text-xs font-medium ${
                                                        item.published 
                                                            ? "bg-green-500/10 text-green-600 border border-green-500/20" 
                                                            : "bg-amber-500/10 text-amber-600 border border-amber-500/20"
                                                    }`}
                                                >
                                                    {item.published ? "Published" : "Draft"}
                                                </Badge>
                                            </div>
                                        </td>
                                        {/* Actions Column */}
                                        <td className="px-4 py-4 text-right">
                                            <div className="flex items-center justify-end gap-1">
                                                <TooltipProvider>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <Button 
                                                                variant="ghost" 
                                                                size="icon" 
                                                                className="h-8 w-8 hover:bg-primary/10 hover:text-primary" 
                                                                onClick={() => window.open(`/tour-packages/${item.slug}`, '_blank')}
                                                            >
                                                                <Eye className="h-4 w-4" />
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent>View</TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>
                                                <TooltipProvider>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <Button 
                                                                variant="ghost" 
                                                                size="icon" 
                                                                className="h-8 w-8 hover:bg-primary/10 hover:text-primary" 
                                                                onClick={() => navigate(`/admin/tours/${item.id}`)}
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
                                <Package className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-semibold text-foreground mb-2">No packages found</h3>
                            <p className="text-muted-foreground text-sm max-w-sm">
                                {searchQuery || statusFilter !== "all" || typeFilter !== "all" 
                                    ? "Try adjusting your filters to find what you're looking for."
                                    : "Get started by creating your first tour package."
                                }
                            </p>
                            {!searchQuery && statusFilter === "all" && typeFilter === "all" && (
                                <Button 
                                    onClick={() => navigate("/admin/tours/new")}
                                    className="mt-4 gap-2"
                                >
                                    <Plus className="w-4 h-4" />
                                    Create Package
                                </Button>
                            )}
                        </div>
                    )}
                </div>

                <DeleteDialog
                    open={!!deleteId}
                    onOpenChange={(open) => !open && setDeleteId(null)}
                    onConfirm={handleDelete}
                    title="Delete Tour Package"
                    description="Are you sure you want to delete this tour package? This action cannot be undone."
                />
            </div>
        </div>
    );
}
