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
    CheckCircle2, Cloud
} from "lucide-react";
import { useState, useMemo } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { uploadAsset } from "@/api/services/storage";
import { galleryService } from "@/admin/services/galleryService";

interface MediaItem {
    id: string;
    src: string;
    name: string;
    size: string;
    uploadedAt: string;
    type: 'image' | 'video';
    published: boolean;
}

const mockImages: MediaItem[] = [
    { id: "1", src: "/src/assets/images/destination-spain.jpg", name: "destination-spain.jpg", size: "146 KB", uploadedAt: "Jan 20, 2024", type: 'image', published: true },
    { id: "2", src: "/src/assets/images/destination-thailand.jpg", name: "destination-thailand.jpg", size: "423 KB", uploadedAt: "Jan 18, 2024", type: 'image', published: true },
    { id: "3", src: "/src/assets/images/destination-africa.jpg", name: "destination-africa.jpg", size: "119 KB", uploadedAt: "Jan 15, 2024", type: 'image', published: true },
    { id: "4", src: "/src/assets/images/destination-italy.jpg", name: "destination-italy.jpg", size: "343 KB", uploadedAt: "Jan 12, 2024", type: 'image', published: false },
    { id: "5", src: "/src/assets/images/destination-adventure.jpg", name: "destination-adventure.jpg", size: "279 KB", uploadedAt: "Jan 10, 2024", type: 'image', published: true },
    { id: "6", src: "/src/assets/images/sigirya.jpg", name: "sigirya.jpg", size: "315 KB", uploadedAt: "Jan 8, 2024", type: 'image', published: true },
    { id: "7", src: "/src/assets/images/elephant.jpg", name: "elephant.jpg", size: "447 KB", uploadedAt: "Jan 5, 2024", type: 'image', published: true },
    { id: "8", src: "/src/assets/images/tea.jpg", name: "tea.jpg", size: "252 KB", uploadedAt: "Jan 3, 2024", type: 'image', published: false },
];

const mockVideos: MediaItem[] = [
    // Placeholder videos if we had actual sources
];

export default function MediaLibrary() {
    const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
    const [images, setImages] = useState<MediaItem[]>(mockImages);
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("images");
    const [isDragging, setIsDragging] = useState(false);
    const [uploadTitle, setUploadTitle] = useState("");
    const [uploadDescription, setUploadDescription] = useState("");
    const [uploadFile, setUploadFile] = useState<File | null>(null);
    const [uploadPreview, setUploadPreview] = useState<string>("");
    const [isUploading, setIsUploading] = useState(false);

    // Filter Logic
    const filteredItems = useMemo(() => {
        const items = activeTab === 'images' ? images : mockVideos;
        return items.filter(item => 
            item.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [images, activeTab, searchQuery]);

    // Stats Logic
    const stats = useMemo(() => {
        const totalImages = images.length;
        const totalSize = "2.3 MB"; // Mock calculation
        const publishedCount = images.filter(i => i.published).length;
        return { totalImages, totalSize, publishedCount };
    }, [images]);

    const handleTogglePublish = (id: string, current: boolean) => {
        setImages(prev => prev.map(item => 
            item.id === id ? { ...item, published: !current } : item
        ));
        if (selectedItem?.id === id) {
            setSelectedItem(prev => prev ? { ...prev, published: !current } : null);
        }
        toast.success(current ? "Media unpublished" : "Media published");
    };

    const handleDelete = (id: string) => {
        setImages(prev => prev.filter(item => item.id !== id));
        setSelectedItem(null);
        toast.success("Media deleted successfully");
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
            await galleryService.create({
                title: uploadTitle.trim(),
                description: uploadDescription.trim(),
                imageUrl,
            });
            toast.success("Gallery item created successfully");

            const newItem: MediaItem = {
                id: `${Date.now()}`,
                src: imageUrl,
                name: uploadTitle.trim(),
                size: `${(uploadFile.size / 1024).toFixed(1)} KB`,
                uploadedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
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
                            <div className="p-2.5 rounded-lg bg-purple-500/10">
                                <HardDrive className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-foreground">{stats.totalSize}</p>
                                <p className="text-xs text-muted-foreground">Storage Used</p>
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
                                {filteredItems.length > 0 ? (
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
                                                className="group relative bg-white dark:bg-card rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                                                onClick={() => setSelectedItem(item)}
                                            >
                                                <div className="aspect-square relative overflow-hidden bg-muted">
                                                    <img
                                                        src={item.src}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                        loading="lazy"
                                                    />
                                                    {/* Hover Overlay */}
                                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                                                        <Button variant="secondary" size="sm" className="h-8 text-xs">
                                                            View
                                                        </Button>
                                                    </div>
                                                    {/* Status Badge */}
                                                    <div className="absolute top-2 right-2">
                                                        <span className={`w-2.5 h-2.5 rounded-full block border border-white ${item.published ? 'bg-green-500' : 'bg-amber-500'}`} />
                                                    </div>
                                                </div>
                                                <div className="p-3">
                                                    <p className="text-sm font-medium text-foreground truncate" title={item.name}>{item.name}</p>
                                                    <div className="flex items-center justify-between mt-1">
                                                        <span className="text-xs text-muted-foreground">{item.size}</span>
                                                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground uppercase">{item.type}</span>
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
                    <DialogContent className="max-w-4xl p-0 overflow-hidden gap-0 bg-background border-border">
                        <div className="grid grid-cols-1 md:grid-cols-3 h-[600px]">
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
                                        alt={selectedItem.name}
                                        className="max-w-full max-h-full object-contain shadow-2xl"
                                    />
                                )}
                            </div>

                            {/* Info Sidebar */}
                            <div className="border-l border-border bg-card p-6 flex flex-col h-full">
                                <div className="flex-1 space-y-6">
                                    <div>
                                        <h2 className="text-lg font-bold text-foreground mb-1 break-all">{selectedItem?.name}</h2>
                                        <p className="text-sm text-muted-foreground">Uploaded on {selectedItem?.uploadedAt}</p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="space-y-3 pt-4 border-t border-border">
                                            <div className="flex items-center justify-between">
                                                <Label className="text-sm font-medium text-muted-foreground">Visibility</Label>
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-xs font-medium ${selectedItem?.published ? 'text-green-600' : 'text-amber-600'}`}>
                                                        {selectedItem?.published ? 'Public' : 'Private'}
                                                    </span>
                                                    <Switch 
                                                        checked={selectedItem?.published}
                                                        onCheckedChange={(checked) => selectedItem && handleTogglePublish(selectedItem.id, !checked)}
                                                    />
                                                </div>
                                            </div>
                                            
                                            <div className="grid grid-cols-2 gap-4 py-4">
                                                <div>
                                                    <Label className="text-xs text-muted-foreground uppercase tracking-wider">Size</Label>
                                                    <p className="text-sm font-medium mt-0.5">{selectedItem?.size}</p>
                                                </div>
                                                <div>
                                                    <Label className="text-xs text-muted-foreground uppercase tracking-wider">Type</Label>
                                                    <p className="text-sm font-medium mt-0.5 uppercase">{selectedItem?.type}</p>
                                                </div>
                                                <div>
                                                    <Label className="text-xs text-muted-foreground uppercase tracking-wider">Dimensions</Label>
                                                    <p className="text-sm font-medium mt-0.5">1920 x 1080</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label className="text-sm">Direct Link</Label>
                                            <div className="flex gap-2">
                                                <Input readOnly value={`https://cdn.raytravels.com/${selectedItem?.name}`} className="h-9 bg-muted/50 font-mono text-xs" />
                                                <Button variant="outline" size="icon" className="h-9 w-9 shrink-0" onClick={() => toast.success("Link copied!")}>
                                                    <span className="sr-only">Copy</span>
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-border space-y-3">
                                    <Button className="w-full gap-2" variant="outline">
                                        <Download className="h-4 w-4" /> Download
                                    </Button>
                                    <Button 
                                        className="w-full gap-2 text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/30" 
                                        variant="outline"
                                        onClick={() => selectedItem && handleDelete(selectedItem.id)}
                                    >
                                        <Trash2 className="h-4 w-4" /> Delete Asset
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