
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Upload, Image as ImageIcon, Film, X, Download, Trash2 } from "lucide-react";
import { useState } from "react";

interface MediaItem {
    id: string;
    src: string;
    name: string;
    size: string;
    uploadedAt: string;
}

const mockImages: MediaItem[] = [
    { id: "1", src: "/src/assets/images/destination-spain.jpg", name: "destination-spain.jpg", size: "146 KB", uploadedAt: "Jan 20, 2024" },
    { id: "2", src: "/src/assets/images/destination-thailand.jpg", name: "destination-thailand.jpg", size: "423 KB", uploadedAt: "Jan 18, 2024" },
    { id: "3", src: "/src/assets/images/destination-africa.jpg", name: "destination-africa.jpg", size: "119 KB", uploadedAt: "Jan 15, 2024" },
    { id: "4", src: "/src/assets/images/destination-italy.jpg", name: "destination-italy.jpg", size: "343 KB", uploadedAt: "Jan 12, 2024" },
    { id: "5", src: "/src/assets/images/destination-adventure.jpg", name: "destination-adventure.jpg", size: "279 KB", uploadedAt: "Jan 10, 2024" },
    { id: "6", src: "/src/assets/images/sigirya.jpg", name: "sigirya.jpg", size: "315 KB", uploadedAt: "Jan 8, 2024" },
    { id: "7", src: "/src/assets/images/elephant.jpg", name: "elephant.jpg", size: "447 KB", uploadedAt: "Jan 5, 2024" },
    { id: "8", src: "/src/assets/images/tea.jpg", name: "tea.jpg", size: "252 KB", uploadedAt: "Jan 3, 2024" },
];

export default function MediaLibrary() {
    const [selectedImage, setSelectedImage] = useState<MediaItem | null>(null);
    const [images] = useState<MediaItem[]>(mockImages);

    return (
        <div className="space-y-6">
            <AdminPageHeader
                heading="Image Gallery"
                description="Manage images and videos for your content."
                action={{
                    label: "Upload Media",
                    onClick: () => { },
                    icon: <Upload className="mr-2 h-4 w-4" />
                }}
            />

            <Tabs defaultValue="images" className="w-full">
                <TabsList className="bg-muted/50">
                    <TabsTrigger value="images" className="flex items-center gap-2 data-[state=active]:bg-card">
                        <ImageIcon className="h-4 w-4" /> Images
                    </TabsTrigger>
                    <TabsTrigger value="videos" className="flex items-center gap-2 data-[state=active]:bg-card">
                        <Film className="h-4 w-4" /> Videos
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="images" className="mt-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {images.map((image) => (
                            <Card 
                                key={image.id} 
                                className="overflow-hidden group cursor-pointer border-0 shadow-sm hover:shadow-lg transition-all duration-300 bg-card"
                                onClick={() => setSelectedImage(image)}
                            >
                                <div className="aspect-square relative bg-muted">
                                    <img
                                        src={image.src}
                                        alt={image.name}
                                        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <span className="text-white text-sm font-medium">View Details</span>
                                    </div>
                                </div>
                                <CardContent className="p-3">
                                    <p className="text-sm font-medium truncate">{image.name}</p>
                                    <p className="text-xs text-muted-foreground">{image.size}</p>
                                </CardContent>
                            </Card>
                        ))}
                        
                        {/* Upload Placeholder */}
                        <Card className="border-dashed border-2 flex items-center justify-center aspect-square bg-muted/30 hover:bg-muted/50 hover:border-primary/50 transition-all duration-300 cursor-pointer group">
                            <div className="flex flex-col items-center gap-2 text-muted-foreground group-hover:text-primary transition-colors">
                                <Upload className="h-8 w-8" />
                                <span className="text-sm font-medium">Upload New</span>
                            </div>
                        </Card>
                    </div>
                </TabsContent>
                <TabsContent value="videos">
                    <Card className="border-dashed border-2 bg-muted/30">
                        <CardContent className="flex flex-col h-64 items-center justify-center text-muted-foreground">
                            <Film className="h-12 w-12 mb-4 opacity-50" />
                            <p className="font-medium">No videos uploaded yet</p>
                            <p className="text-sm">Upload your first video to get started.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            {/* Image Preview Modal */}
            <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
                <DialogContent className="max-w-3xl p-0 overflow-hidden bg-card">
                    <div className="relative">
                        {/* Close button */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute right-2 top-2 z-10 bg-black/50 text-white hover:bg-black/70 rounded-full"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                        
                        {/* Image */}
                        <div className="aspect-video bg-muted">
                            {selectedImage && (
                                <img
                                    src={selectedImage.src}
                                    alt={selectedImage.name}
                                    className="w-full h-full object-contain"
                                />
                            )}
                        </div>
                        
                        {/* Info Panel */}
                        <div className="p-6 border-t">
                            <DialogHeader>
                                <DialogTitle className="text-lg">{selectedImage?.name}</DialogTitle>
                            </DialogHeader>
                            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-muted-foreground">File Size</p>
                                    <p className="font-medium">{selectedImage?.size}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Uploaded</p>
                                    <p className="font-medium">{selectedImage?.uploadedAt}</p>
                                </div>
                            </div>
                            <div className="flex gap-2 mt-6">
                                <Button variant="outline" className="flex-1">
                                    <Download className="h-4 w-4 mr-2" />
                                    Download
                                </Button>
                                <Button variant="destructive" className="flex-1">
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Delete
                                </Button>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
