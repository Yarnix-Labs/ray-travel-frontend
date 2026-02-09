
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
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
import { 
    Edit, Trash2, Eye, RefreshCcw, Plus, Search, 
    MapPin, Map, ChevronLeft, ChevronRight,
    ChevronsLeft, ChevronsRight, Globe
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import { DeleteDialog } from "@/admin/components/ui/DeleteDialog";

// In-memory store (replaces removed destinationService)
export interface AdminDestination {
    id: string;
    name: string;
    subtitle?: string;
    slug?: string;
    image?: string;
    headerTitle?: string;
    headerImage?: string;
    contentBlocks?: { type?: string; content?: string; title?: string; image?: string; description?: string }[];
    tours?: number;
    published?: boolean;
}

const store: AdminDestination[] = [];
export const destinationStore = {
    getAll: () => [...store],
    getById: (id: string) => store.find(d => d.id === id),
    create: (payload: Omit<AdminDestination, 'id'>) => {
        const id = `dest-${Date.now()}`;
        const slug = (payload.name || '').toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') || id;
        const item: AdminDestination = { ...payload, id, slug, published: false };
        store.push(item);
        return item;
    },
    update: (id: string, payload: Partial<AdminDestination>) => {
        const i = store.findIndex(d => d.id === id);
        if (i >= 0) store[i] = { ...store[i], ...payload };
    },
    delete: (id: string) => {
        const i = store.findIndex(d => d.id === id);
        if (i >= 0) store.splice(i, 1);
    },
};
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

export default function DestinationList() {
    const navigate = useNavigate();
    const [data, setData] = useState<AdminDestination[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    // Filter States
    const [searchQuery, setSearchQuery] = useState("");

    // Pagination States
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setLoading(true);
        setData(destinationStore.getAll());
        setLoading(false);
    };

    const handleDelete = () => {
        if (deleteId) {
            destinationStore.delete(deleteId);
            toast.success("Destination deleted successfully");
            setDeleteId(null);
            loadData();
        }
    };

    const clearFilters = () => {
        setSearchQuery("");
    };

    const handleTogglePublish = (id: string, currentStatus: boolean) => {
        // Optimistic Update
        setData(prev => prev.map(item => 
            item.id === id ? { ...item, published: !currentStatus } : item
        ));

        try {
            destinationStore.update(id, { published: !currentStatus });
            toast.success(currentStatus 
                ? "Destination unpublished" 
                : "Destination published"
            );
        } catch (error) {
            setData(prev => prev.map(item => 
                item.id === id ? { ...item, published: currentStatus } : item
            ));
            toast.error("Failed to update status");
        }
    };

    // Stats calculation
    const stats = useMemo(() => {
        const totalTours = data.reduce((sum, item) => sum + (item.tours || 0), 0);
        const published = data.filter(item => item.published).length;
        return { total: data.length, totalTours, published };
    }, [data]);

    // Derived Data
    const filteredData = useMemo(() => {
        return data.filter(item => {
            // Search Filter
            const matchesSearch = 
                item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (item.subtitle?.toLowerCase().includes(searchQuery.toLowerCase()) || false);

            return matchesSearch;
        });
    }, [data, searchQuery]);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery]);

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
                <div className="grid grid-cols-2 gap-4">
                    {[1, 2].map(i => (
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
                        <h1 className="text-2xl font-bold text-foreground">Destinations</h1>
                        <p className="text-muted-foreground mt-1">
                            Manage the locations available for tours
                        </p>
                    </div>
                    <Button 
                        onClick={() => navigate("/admin/destinations/new")}
                        className="gap-2 bg-primary hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-200"
                    >
                        <Plus className="w-4 h-4" />
                        Add New Destination
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 md:grid-cols-3 gap-4">
                    <Card className="border border-border bg-white dark:bg-card shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 rounded-lg bg-primary/10">
                                    <MapPin className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                                    <p className="text-xs text-muted-foreground">Total Destinations</p>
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
                                <div className="p-2.5 rounded-lg bg-purple-500/10">
                                    <Map className="w-5 h-5 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">{stats.totalTours}</p>
                                    <p className="text-xs text-muted-foreground">Tours Linked</p>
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
                                placeholder="Search by destination name..." 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 h-10 bg-background border-border focus:border-primary"
                            />
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                            {searchQuery && (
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
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[350px]">Destination</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[120px]">Tours</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[180px]">Status</th>
                                    <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[120px]">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedData.map((item) => (
                                    <tr key={item.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                                        {/* Destination Column */}
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="h-12 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                                                    {item.image ? (
                                                        <img 
                                                            src={item.image} 
                                                            alt={item.name} 
                                                            className="h-full w-full object-cover" 
                                                        />
                                                    ) : (
                                                        <div className="h-full w-full flex items-center justify-center">
                                                            <MapPin className="w-6 h-6 text-muted-foreground" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex flex-col gap-0.5 min-w-0">
                                                    <span className="font-semibold text-foreground truncate">{item.name}</span>
                                                    {item.subtitle && (
                                                        <span className="text-xs text-muted-foreground">{item.subtitle}</span>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        {/* Tours Count Column */}
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-2">
                                                <Map className="w-4 h-4 text-muted-foreground" />
                                                <span className="font-medium text-foreground">{item.tours || 0}</span>
                                                <span className="text-xs text-muted-foreground">tours</span>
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
                                                                onClick={() => window.open(`/destinations/${item.slug || item.id}`, '_blank')}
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
                                                                onClick={() => navigate(`/admin/destinations/${item.id}`)}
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
                                <MapPin className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-semibold text-foreground mb-2">No destinations found</h3>
                            <p className="text-muted-foreground text-sm max-w-sm">
                                {searchQuery 
                                    ? "Try adjusting your search to find what you're looking for."
                                    : "Get started by adding your first destination."
                                }
                            </p>
                            {!searchQuery && (
                                <Button 
                                    onClick={() => navigate("/admin/destinations/new")}
                                    className="mt-4 gap-2"
                                >
                                    <Plus className="w-4 h-4" />
                                    Add Destination
                                </Button>
                            )}
                        </div>
                    )}
                </div>

                <DeleteDialog
                    open={!!deleteId}
                    onOpenChange={(open) => !open && setDeleteId(null)}
                    onConfirm={handleDelete}
                    title="Delete Destination"
                    description="Are you sure you want to delete this destination? This action cannot be undone."
                />
            </div>
        </div>
    );
}
