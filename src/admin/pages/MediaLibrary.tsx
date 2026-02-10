import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
    Upload, Image as ImageIcon, Film, X, Download, Trash2, 
    Search, Plus, Filter, HardDrive, FileImage, 
    CheckCircle2, Cloud, Loader2
} from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { uploadAsset } from "@/api/services/storage";
import { galleryService } from "@/admin/services/galleryService";

interface MediaItem {
    id: string | number;
    src: string;
    title: string;
    description: string;
    type: 'image' | 'video';
    published: boolean;
}

const mockVideos: MediaItem[] = [];

export default function MediaLibrary() {
    const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
    const [images, setImages] = useState<MediaItem[]>([]);
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("images");
    const [isDragging, setIsDragging] = useState(false);
    const [uploadTitle, setUploadTitle] = useState("");
    const [uploadDescription, setUploadDescription] = useState("");
    const [uploadFile, setUploadFile] = useState<File | null>(null);
    const [uploadPreview, setUploadPreview] = useState<string>("");
    const [isUploading, setIsUploading] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [isDetailLoading, setIsDetailLoading] = useState(false);
    const [statusUpdatingId, setStatusUpdatingId] = useState<string | number | null>(null);
    const [deletingId, setDeletingId] = useState<string | number | null>(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");

    useEffect(() => {
        const loadGallery = async () => {
            setIsLoading(true);
            try {
                const [activeRes, inactiveRes] = await Promise.all([
                    galleryService.getAll(),
                    galleryService.getInactive(),
                ]);

                const activeItems = activeRes.data.items.map((item) => ({
                    id: item.id,
                    src: item.imageUrl,
                    title: item.title,
                    description: item.description,
                    type: "image" as const,
                    published: item.isActive ?? true,
                }));

                const inactiveItems = inactiveRes.data.items.map((item) => ({
                    id: item.id,
                    src: item.imageUrl,
                    title: item.title,
                    description: item.description,
                    type: "image" as const,
                    published: item.isActive ?? false,
                }));

                setImages([...activeItems, ...inactiveItems]);
            } catch (error) {
                console.error("Failed to load gallery:", error);
                toast.error("Failed to load gallery.");
                setImages([]);
            } finally {
                setIsLoading(false);
            }
        };

        loadGallery();
    }, []);

    // Filter Logic
    const filteredItems = useMemo(() => {
        const items = activeTab === 'images' ? images : mockVideos;
        return items.filter(item => 
            item.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [images, activeTab, searchQuery]);

    // Stats Logic
    const stats = useMemo(() => {
        const totalImages = images.length;
        const publishedCount = images.filter(i => i.published).length;
        const unpublishedCount = images.filter(i => !i.published).length;
        return { totalImages, publishedCount, unpublishedCount };
    }, [images]);

    const handleTogglePublish = async (id: string | number, current: boolean) => {
        try {
            setStatusUpdatingId(id);
            await galleryService.updateStatus(id, { isActive: !current });
            setImages(prev => prev.map(item => 
                item.id === id ? { ...item, published: !current } : item
            ));
            if (selectedItem?.id === id) {
                setSelectedItem(prev => prev ? { ...prev, published: !current } : null);
            }
            toast.success(current ? "Media unpublished" : "Media published");
        } catch (error) {
            console.error("Failed to update status:", error);
            toast.error("Failed to update status.");
        } finally {
            setStatusUpdatingId(null);
        }
    };

    const handleDelete = async (id: string | number) => {
        try {
            setDeletingId(id);
            await galleryService.delete(id);
            setImages(prev => prev.filter(item => item.id !== id));
            setSelectedItem(null);
            toast.success("Media deleted successfully");
        } catch (error) {
            console.error("Failed to delete media:", error);
            toast.error("Failed to delete media.");
        } finally {
            setDeletingId(null);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith('image/')) {
            if (uploadPreview) {
                URL.revokeObjectURL(uploadPreview);
            }
            setUploadFile(file);
            setUploadPreview(URL.createObjectURL(file));
            toast.success("Image selected. Ready to upload.");
        }
        setIsUploadOpen(true);
    };

    const resetUploadState = () => {
        setUploadTitle("");
        setUploadDescription("");
        setUploadFile(null);
        if (uploadPreview) {
            URL.revokeObjectURL(uploadPreview);
        }
        setUploadPreview("");
        setIsUploading(false);
    };

    const handleUpload = async () => {
        if (!uploadFile) {
            toast.error("Please select an image to upload.");
            return;
        }
        const maxSizeBytes = 10 * 1024 * 1024;
        if (uploadFile.size > maxSizeBytes) {
            toast.error("File size must be less than 10MB.");
            return;
        }
        if (!uploadTitle.trim()) {
            toast.error("Title is required.");
            return;
        }
        if (!uploadDescription.trim()) {
            toast.error("Description is required.");
            return;
        }

        setIsUploading(true);
        try {
            const imageUrl = await uploadAsset(uploadFile);
            const created = await galleryService.create({
                title: uploadTitle.trim(),
                description: uploadDescription.trim(),
                imageUrl,
            });
            toast.success("Gallery item created successfully");

            const newItem: MediaItem = {
                id: created.data?.id ?? `${Date.now()}`,
                src: imageUrl,
                title: uploadTitle.trim(),
                description: uploadDescription.trim(),
                type: 'image',
                published: true,
            };
            setImages((prev) => [newItem, ...prev]);
            setIsUploadOpen(false);
            resetUploadState();
        } catch (error) {
            console.error("Gallery upload failed:", error);
            toast.error("Gallery upload failed. Please try again.");
        } finally {
            setIsUploading(false);
        }
    };

    const handleDownload = async (url: string, filename: string) => {
        if (!url) return;
        try {
            const response = await fetch(url, { mode: "cors" });
            if (!response.ok) {
                throw new Error(`Download failed with status ${response.status}`);
            }
            const blob = await response.blob();
            const objectUrl = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = objectUrl;
            link.download = filename || "image";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            URL.revokeObjectURL(objectUrl);
        } catch (error) {
            console.error("Download failed:", error);
            toast.error("Failed to download image.");
        }
    };

    useEffect(() => {
        if (selectedItem) {
            setEditTitle(selectedItem.title);
            setEditDescription(selectedItem.description || "");
            setIsUpdating(false);
        } else {
            setEditTitle("");
            setEditDescription("");
            setIsUpdating(false);
        }
    }, [selectedItem]);

    const handleUpdateDetails = async () => {
        if (!selectedItem) return;
        if (!editTitle.trim()) {
            toast.error("Title is required.");
            return;
        }
        setIsUpdating(true);
        try {
            await galleryService.update(selectedItem.id, {
                title: editTitle.trim(),
                description: editDescription.trim(),
                imageUrl: selectedItem.src,
            });
            setImages(prev =>
                prev.map(item =>
                    item.id === selectedItem.id
                        ? { ...item, title: editTitle.trim(), description: editDescription.trim() }
                        : item
                )
            );
            setSelectedItem(prev =>
                prev ? { ...prev, title: editTitle.trim(), description: editDescription.trim() } : prev
            );
            toast.success("Details updated.");
        } catch (error) {
            console.error("Failed to update details:", error);
            toast.error("Failed to update details.");
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="p-6 space-y-6 animate-in fade-in duration-500">
                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Media Library</h1>
                        <p className="text-muted-foreground mt-1">
                            Manage your images and video assets
                        </p>
                    </div>
                    <Button 
                        onClick={() => setIsUploadOpen(true)}
                        className="gap-2 bg-primary hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-200"
                    >
                        <Upload className="w-4 h-4" />
                        Upload Media
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-4">
                    <Card className="border border-border bg-white dark:bg-card shadow-sm">
                        <CardContent className="p-4 flex items-center gap-3">
                            <div className="p-2.5 rounded-lg bg-blue-500/10">
                                <FileImage className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-foreground">{stats.totalImages}</p>
                                <p className="text-xs text-muted-foreground">Total Images</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border border-border bg-white dark:bg-card shadow-sm">
                        <CardContent className="p-4 flex items-center gap-3">
                            <div className="p-2.5 rounded-lg bg-amber-500/10">
                                <HardDrive className="w-5 h-5 text-amber-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-foreground">{stats.unpublishedCount}</p>
                                <p className="text-xs text-muted-foreground">Unpublished Images</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border border-border bg-white dark:bg-card shadow-sm">
                        <CardContent className="p-4 flex items-center gap-3">
                            <div className="p-2.5 rounded-lg bg-green-500/10">
                                <CheckCircle2 className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-foreground">{stats.publishedCount}</p>
                                <p className="text-xs text-muted-foreground">Published Images</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="bg-white dark:bg-card rounded-xl border border-border shadow-sm overflow-hidden flex flex-col min-h-[600px]">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full flex flex-col flex-1">
                        <div className="border-b border-border p-4 flex flex-col lg:flex-row gap-4 justify-between items-center bg-muted/20">
                            <TabsList className="bg-background border border-border">
                                <TabsTrigger value="images" className="gap-2">
                                    <ImageIcon className="w-4 h-4" /> Images
                                </TabsTrigger>
                                { /* 
                                <TabsTrigger value="videos" className="gap-2">
                                    <Film className="w-4 h-4" /> Videos
                                </TabsTrigger>
                                */ }
                            </TabsList>

                            <div className="relative w-full max-w-md">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input 
                                    placeholder="Search media..." 
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 h-10 bg-background border-border"
                                />
                            </div>
                        </div>

                        <div className="flex-1 p-6 bg-muted/10">
                            <TabsContent value="images" className="mt-0 h-full">
                                {isLoading ? (
                                    <div className="h-full flex items-center justify-center text-muted-foreground">
                                        <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                                        <span>Loading images...</span>
                                    </div>
                                ) : filteredItems.length > 0 ? (
                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6">
                                        {/* Drag Drop Area */}
                                        <div 
                                            onClick={() => setIsUploadOpen(true)}
                                            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                            onDragLeave={() => setIsDragging(false)}
                                            onDrop={handleDrop}
                                            className={`border-2 border-dashed rounded-xl flex flex-col items-center justify-center aspect-square cursor-pointer transition-all duration-200 group ${
                                                isDragging 
                                                    ? 'border-primary bg-primary/5' 
                                                    : 'border-border bg-white dark:bg-card hover:border-primary/50 hover:bg-muted/50'
                                            }`}
                                        >
                                            <div className="p-3 rounded-full bg-muted group-hover:bg-primary/10 transition-colors mb-3">
                                                <Upload className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                                            </div>
                                            <p className="text-sm font-medium text-foreground">Upload New</p>
                                            <p className="text-xs text-muted-foreground mt-1">or drag & drop</p>
                                        </div>

                                        {filteredItems.map((item) => (
                                            <div 
                                                key={item.id} 
                                                className="group relative bg-white dark:bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
                                                onClick={async () => {
                                                    setSelectedItem(item);
                                                    setIsDetailLoading(true);
                                                    try {
                                                        const res = item.published
                                                            ? await galleryService.getById(item.id)
                                                            : await galleryService.getInactiveById(item.id);
                                                        const full = res.data;
                                                        const updated: MediaItem = {
                                                            id: full.id,
                                                            src: full.imageUrl,
                                                            title: full.title,
                                                            description: full.description || "",
                                                            type: "image",
                                                            published: full.isActive ?? item.published,
                                                        };
                                                        setImages(prev =>
                                                            prev.map(i => i.id === updated.id ? updated : i)
                                                        );
                                                        setSelectedItem(updated);
                                                        setEditTitle(updated.title);
                                                        setEditDescription(updated.description);
                                                    } catch (error) {
                                                        console.error("Failed to load image details:", error);
                                                    } finally {
                                                        setIsDetailLoading(false);
                                                    }
                                                }}
                                            >
                                                <div className="aspect-square relative overflow-hidden bg-muted">
                                                    <img
                                                        src={item.src}
                                                        alt={item.title}
                                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                        loading="lazy"
                                                    />
                                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent px-3 pb-3 pt-6 flex flex-col gap-1">
                                                        <div className="flex items-center justify-between gap-2">
                                                            <span
                                                                className={`text-xs font-medium px-2 py-0.5 rounded-full border border-white/10 ${
                                                                    item.published
                                                                        ? "bg-emerald-500/80 text-white"
                                                                        : "bg-red-500/80 text-white"
                                                                }`}
                                                            >
                                                                {item.published ? "Published" : "Unpublished"}
                                                            </span>
                                                            {statusUpdatingId === item.id && (
                                                                <Loader2 className="w-4 h-4 text-white animate-spin" />
                                                            )}
                                                        </div>
                                                        <p className="text-sm font-semibold text-white truncate" title={item.title}>
                                                            {item.title}
                                                        </p>
                                                        {!!item.description && (
                                                            <p className="text-[11px] text-white/80 line-clamp-2">
                                                                {item.description}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                                        <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                                            <Search className="w-8 h-8 opacity-50" />
                                        </div>
                                        <p className="text-lg font-medium text-foreground">No media found</p>
                                        <p className="text-sm">Try adjusting your search terms</p>
                                    </div>
                                )}
                            </TabsContent>
                            
                            {/* 
                            <TabsContent value="videos" className="mt-0 h-full flex items-center justify-center">
                                <div className="text-center max-w-md mx-auto p-8 border-2 border-dashed border-border rounded-xl bg-muted/20">
                                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                                        <Film className="w-8 h-8 text-muted-foreground" />
                                    </div>
                                    <h3 className="text-lg font-semibold mb-2">No videos uploaded</h3>
                                    <p className="text-muted-foreground text-sm mb-4">
                                        Upload video content to enhance your tours and blogs. Supported formats: MP4, WebM.
                                    </p>
                                    <Button onClick={() => setIsUploadOpen(true)}>
                                        Upload Video
                                    </Button>
                                </div>
                            </TabsContent>
                            */}
                        </div>
                    </Tabs>
                </div>

                {/* Media Details Dialog */}
                <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
                    <DialogContent className="max-w-4xl max-h-[90vh] p-0 overflow-hidden gap-0 bg-background border-border">
                        <div className="grid grid-cols-1 md:grid-cols-3 h-full">
                            {/* Preview Area */}
                            <div className="md:col-span-2 bg-black/95 flex items-center justify-center relative p-8">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="absolute right-4 top-4 text-white/70 hover:text-white hover:bg-white/10 rounded-full"
                                    onClick={() => setSelectedItem(null)}
                                >
                                    <X className="h-5 w-5" />
                                </Button>
                                {selectedItem && (
                                    <img
                                        src={selectedItem.src}
                                        alt={selectedItem.title}
                                        className="max-w-full max-h-full object-contain shadow-2xl"
                                    />
                                )}
                            </div>

                            {/* Info Sidebar */}
                            <div className="border-l border-border bg-card p-6 flex flex-col h-full">
                                <div className="flex-1 space-y-6 overflow-y-auto pr-1">
                                    <div className="space-y-2">
                                        <Label className="text-xs text-muted-foreground uppercase tracking-wider">Title</Label>
                                        <Input
                                            value={editTitle}
                                            onChange={(e) => setEditTitle(e.target.value)}
                                            className="h-9"
                                        />
                                    </div>

                                    <div className="space-y-4">
                                        <div className="space-y-4 pt-4 border-t border-border">
                                            <div className="flex items-center justify-between">
                                                <Label className="text-sm font-medium text-muted-foreground">Visibility</Label>
                                                <div className="flex items-center gap-2">
                                                    <span
                                                        className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                                                            selectedItem?.published
                                                                ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/30"
                                                                : "bg-red-500/10 text-red-600 border border-red-500/30"
                                                        }`}
                                                    >
                                                        {selectedItem?.published ? 'Published' : 'Unpublished'}
                                                    </span>
                                                    <Switch 
                                                        checked={selectedItem?.published}
                                                        disabled={statusUpdatingId === selectedItem?.id}
                                                        onCheckedChange={(checked) => selectedItem && handleTogglePublish(selectedItem.id, !checked)}
                                                    />
                                                </div>
                                            </div>
                                            
                                            <div className="space-y-2">
                                                <Label className="text-xs text-muted-foreground uppercase tracking-wider">Description</Label>
                                                <Input
                                                    value={editDescription}
                                                    onChange={(e) => setEditDescription(e.target.value)}
                                                    placeholder="Add a short description"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label className="text-sm">Direct Link</Label>
                                            <div className="flex gap-2">
                                                <Input
                                                    readOnly
                                                    value={selectedItem?.src ?? ""}
                                                    className="h-9 bg-muted/50 font-mono text-xs"
                                                />
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    className="h-9 w-9 shrink-0"
                                                    onClick={() => {
                                                        if (selectedItem?.src) {
                                                            navigator.clipboard.writeText(selectedItem.src).then(
                                                                () => toast.success("Link copied!"),
                                                                () => toast.error("Failed to copy link.")
                                                            );
                                                        }
                                                    }}
                                                >
                                                    <span className="sr-only">Copy</span>
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-border space-y-3">
                                    <Button
                                        className="w-full gap-2"
                                        variant="outline"
                                        onClick={() => selectedItem?.src && handleDownload(selectedItem.src, selectedItem.title)}
                                    >
                                        <Download className="h-4 w-4" /> Download
                                    </Button>
                                    <Button
                                        className="w-full gap-2"
                                        onClick={handleUpdateDetails}
                                        disabled={isUpdating || !selectedItem}
                                    >
                                        {isUpdating ? (
                                            <span className="flex items-center gap-2">
                                                <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                                            </span>
                                        ) : (
                                            "Save Changes"
                                        )}
                                    </Button>
                                    <Button 
                                        className="w-full gap-2 text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/30" 
                                        variant="outline"
                                        onClick={() => selectedItem && handleDelete(selectedItem.id)}
                                        disabled={deletingId === selectedItem?.id}
                                    >
                                        {deletingId === selectedItem?.id ? (
                                            <span className="flex items-center gap-2">
                                                <Loader2 className="h-4 w-4 animate-spin" /> Deleting...
                                            </span>
                                        ) : (
                                            <>
                                                <Trash2 className="h-4 w-4" /> Delete Asset
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>

                {/* Upload Dialog */}
                <Dialog open={isUploadOpen} onOpenChange={(open) => {
                    setIsUploadOpen(open);
                    if (!open) resetUploadState();
                }}>
                    <DialogContent className="sm:max-w-xl">
                        <DialogHeader>
                            <DialogTitle>Upload Media</DialogTitle>
                            <DialogDescription>
                                Drag and drop files here or click to browse. Max size 10MB per file.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            {!uploadPreview ? (
                                <div 
                                    onClick={() => document.getElementById('file-upload')?.click()}
                                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                    onDragLeave={() => setIsDragging(false)}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        setIsDragging(false);
                                        const file = e.dataTransfer.files?.[0];
                                        if (file && file.type.startsWith('image/')) {
                                            setUploadFile(file);
                                            setUploadPreview(URL.createObjectURL(file));
                                            toast.success("Image selected. Ready to upload.");
                                        }
                                    }}
                                    className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center text-center transition-colors cursor-pointer group ${
                                        isDragging 
                                            ? 'border-primary bg-primary/5' 
                                            : 'border-muted-foreground/25 hover:bg-muted/20'
                                    }`}
                                >
                                    <input 
                                        id="file-upload"
                                        type="file" 
                                        className="hidden" 
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                                if (uploadPreview) {
                                                    URL.revokeObjectURL(uploadPreview);
                                                }
                                                setUploadFile(file);
                                                setUploadPreview(URL.createObjectURL(file));
                                                toast.success("Image selected. Ready to upload.");
                                            }
                                        }}
                                    />
                                    <div className="p-4 rounded-full bg-primary/10 mb-4 group-hover:scale-110 transition-transform duration-200">
                                        <Cloud className="w-8 h-8 text-primary" />
                                    </div>
                                    <h3 className="font-semibold text-lg mb-1">Click to upload</h3>
                                    <p className="text-sm text-muted-foreground mb-4">or drag and drop video and image files</p>
                                    <Button size="sm" variant="secondary" onClick={(e) => {
                                        e.stopPropagation();
                                        document.getElementById('file-upload')?.click();
                                    }}>Browse Files</Button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div className="relative rounded-lg border border-border overflow-hidden bg-muted/20">
                                        <img
                                            src={uploadPreview}
                                            alt="Selected preview"
                                            className="w-full h-64 object-cover"
                                        />
                                        <Button
                                            variant="destructive"
                                            size="icon"
                                            className="absolute top-2 right-2 h-8 w-8 rounded-full"
                                            onClick={() => {
                                                if (uploadPreview) {
                                                    URL.revokeObjectURL(uploadPreview);
                                                }
                                                setUploadFile(null);
                                                setUploadPreview("");
                                            }}
                                        >
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    {uploadFile && (
                                        <p className="text-xs text-muted-foreground">
                                            Selected file: {uploadFile.name} ({(uploadFile.size / 1024).toFixed(1)} KB)
                                        </p>
                                    )}
                                </div>
                            )}
                            <div className="grid gap-4">
                                <div className="space-y-1">
                                    <Label>Title</Label>
                                    <Input
                                        placeholder="Enter media title"
                                        value={uploadTitle}
                                        onChange={(e) => setUploadTitle(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <Label>Description</Label>
                                    <Input
                                        placeholder="Enter description"
                                        value={uploadDescription}
                                        onChange={(e) => setUploadDescription(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsUploadOpen(false)}>Cancel</Button>
                            <Button onClick={handleUpload} disabled={isUploading}>
                                {isUploading ? "Uploading..." : "Upload"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
}