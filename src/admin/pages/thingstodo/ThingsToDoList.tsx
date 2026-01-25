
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
    Compass, Clock, ChevronLeft, ChevronRight,
    ChevronsLeft, ChevronsRight, Globe, Mountain
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import { DeleteDialog } from "@/admin/components/ui/DeleteDialog";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

interface ThingToDo {
    id: string;
    name: string;
    slug: string;
    category: string;
    location: string;
    duration: string;
    difficulty: "Easy" | "Moderate" | "Challenging";
    image: string;
    published?: boolean;
}

const mockActivities: ThingToDo[] = [
    {
        id: "1",
        name: "Sigiriya Rock Climbing",
        slug: "sigiriya-rock-climbing",
        category: "Adventure",
        location: "Sigiriya",
        duration: "3-4 hours",
        difficulty: "Moderate",
        image: "/src/assets/images/sigirya.jpg",
        published: true,
    },
    {
        id: "2",
        name: "Whale Watching Mirissa",
        slug: "whale-watching-mirissa",
        category: "Wildlife",
        location: "Mirissa",
        duration: "Half Day",
        difficulty: "Easy",
        image: "/src/assets/images/seawomen.jpg",
        published: true,
    },
    {
        id: "3",
        name: "Tea Plantation Tour",
        slug: "tea-plantation-tour",
        category: "Cultural",
        location: "Nuwara Eliya",
        duration: "2-3 hours",
        difficulty: "Easy",
        image: "/src/assets/images/tea.jpg",
        published: false,
    },
    {
        id: "4",
        name: "Elephant Safari",
        slug: "elephant-safari",
        category: "Wildlife",
        location: "Udawalawe",
        duration: "Half Day",
        difficulty: "Easy",
        image: "/src/assets/images/elephant.jpg",
        published: true,
    },
];

export default function ThingsToDoList() {
    const navigate = useNavigate();
    const [data, setData] = useState<ThingToDo[]>([]);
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
        // Simulate API call
        setTimeout(() => {
            setData(mockActivities);
            setLoading(false);
        }, 500);
    };

    const handleDelete = () => {
        if (deleteId) {
            setData(data.filter(p => p.id !== deleteId));
            toast.success("Activity deleted successfully");
            setDeleteId(null);
        }
    };

    const handleTogglePublish = (id: string, currentStatus: boolean) => {
        // Optimistic Update
        setData(prev => prev.map(item => 
            item.id === id ? { ...item, published: !currentStatus } : item
        ));
        
        toast.success(!currentStatus 
            ? "Activity published" 
            : "Activity unpublished"
        );
    };

    const clearFilters = () => {
        setSearchQuery("");
    };

    // Stats calculation
    const stats = useMemo(() => {
        const published = data.filter(item => item.published).length;
        const categories = new Set(data.map(item => item.category)).size;
        return { total: data.length, published, categories };
    }, [data]);

    // Derived Data
    const filteredData = useMemo(() => {
        return data.filter(item => {
            // Search Filter
            const matchesSearch = 
                item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.location.toLowerCase().includes(searchQuery.toLowerCase());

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

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case "Easy": return "bg-emerald-500/10 text-emerald-600 border-emerald-200";
            case "Moderate": return "bg-amber-500/10 text-amber-600 border-amber-200";
            case "Challenging": return "bg-rose-500/10 text-rose-600 border-rose-200";
            default: return "bg-slate-100 text-slate-600";
        }
    };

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
                        <h1 className="text-2xl font-bold text-foreground">Things To Do</h1>
                        <p className="text-muted-foreground mt-1">
                            Manage activities and experiences for travelers
                        </p>
                    </div>
                    <Button 
                        onClick={() => navigate("/admin/things-to-do/new")}
                        className="gap-2 bg-primary hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-200"
                    >
                        <Plus className="w-4 h-4" />
                        Add New Activity
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 md:grid-cols-3 gap-4">
                    <Card className="border border-border bg-white dark:bg-card shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 rounded-lg bg-primary/10">
                                    <Compass className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                                    <p className="text-xs text-muted-foreground">Total Activities</p>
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
                                <div className="p-2.5 rounded-lg bg-indigo-500/10">
                                    <Mountain className="w-5 h-5 text-indigo-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">{stats.categories}</p>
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
                                placeholder="Search by activity name..." 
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
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[300px]">Activity</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[120px]">Category</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[120px]">Duration</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[120px]">Difficulty</th>
                                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[150px]">Status</th>
                                    <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-[120px]">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedData.map((item) => (
                                    <tr key={item.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                                        {/* Activity Column */}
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
                                                            <Compass className="w-6 h-6 text-muted-foreground" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex flex-col gap-0.5 min-w-0">
                                                    <span className="font-semibold text-foreground truncate">{item.name}</span>
                                                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                        <Globe className="w-3 h-3" /> {item.location}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        {/* Category Column */}
                                        <td className="px-4 py-4">
                                            <Badge variant="secondary" className="font-medium bg-muted text-muted-foreground">
                                                {item.category}
                                            </Badge>
                                        </td>
                                        {/* Duration Column */}
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-2 text-sm text-foreground">
                                                <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                                                {item.duration}
                                            </div>
                                        </td>
                                        {/* Difficulty Column */}
                                        <td className="px-4 py-4">
                                            <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium border ${getDifficultyColor(item.difficulty)}`}>
                                                {item.difficulty}
                                            </span>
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
                                                                onClick={() => window.open(`/things-to-do/${item.slug || item.id}`, '_blank')}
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
                                                                onClick={() => navigate(`/admin/things-to-do/${item.id}`)}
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
                                <Compass className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-semibold text-foreground mb-2">No activities found</h3>
                            <p className="text-muted-foreground text-sm max-w-sm">
                                {searchQuery 
                                    ? "Try adjusting your search to find what you're looking for."
                                    : "Get started by adding your first activity."
                                }
                            </p>
                            {!searchQuery && (
                                <Button 
                                    onClick={() => navigate("/admin/things-to-do/new")}
                                    className="mt-4 gap-2"
                                >
                                    <Plus className="w-4 h-4" />
                                    Add Activity
                                </Button>
                            )}
                        </div>
                    )}
                </div>

                <DeleteDialog
                    open={!!deleteId}
                    onOpenChange={(open) => !open && setDeleteId(null)}
                    onConfirm={handleDelete}
                    title="Delete Activity"
                    description="Are you sure you want to delete this activity? This action cannot be undone."
                />
            </div>
        </div>
    );
}
