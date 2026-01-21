
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Image as ImageIcon, Film } from "lucide-react";

export default function MediaLibrary() {
    const images = [
        "/src/assets/images/destination-spain.jpg",
        "/src/assets/images/destination-thailand.jpg",
        "/src/assets/images/destination-africa.jpg",
        "/src/assets/images/destination-italy.jpg",
        "/src/assets/images/destination-adventure.jpg",
        // Add some placeholders or duplicates to fill grid
        "/src/assets/images/destination-spain.jpg?1",
        "/src/assets/images/destination-thailand.jpg?1",
        "/src/assets/images/destination-africa.jpg?1",
    ];

    return (
        <div className="space-y-6">
            <AdminPageHeader
                heading="Media Library"
                description="Manage images and videos for your content."
                action={{
                    label: "Upload Media",
                    onClick: () => { },
                    icon: <Upload className="mr-2 h-4 w-4" />
                }}
            />

            <Tabs defaultValue="images" className="w-full">
                <TabsList>
                    <TabsTrigger value="images" className="flex items-center gap-2">
                        <ImageIcon className="h-4 w-4" /> Images
                    </TabsTrigger>
                    <TabsTrigger value="videos" className="flex items-center gap-2">
                        <Film className="h-4 w-4" /> Videos
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="images" className="mt-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {images.map((src, idx) => (
                            <Card key={idx} className="overflow-hidden group cursor-pointer border-0 shadow-sm hover:shadow-md transition-all">
                                <div className="aspect-square relative bg-muted">
                                    <img
                                        src={src.split('?')[0]} // Remove query param used for unique key
                                        alt={`Media ${idx}`}
                                        className="object-cover w-full h-full transition-transform group-hover:scale-105"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs">
                                        Click to details
                                    </div>
                                </div>
                                <CardContent className="p-2 text-xs truncate text-muted-foreground">
                                    image-{idx + 1}.jpg
                                </CardContent>
                            </Card>
                        ))}
                        {/* Upload Placeholder */}
                        <Card className="border-dashed border-2 flex items-center justify-center aspect-square bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer">
                            <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                <Upload className="h-8 w-8" />
                                <span className="text-xs">Upload New</span>
                            </div>
                        </Card>
                    </div>
                </TabsContent>
                <TabsContent value="videos">
                    <div className="flex h-64 items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg">
                        No videos uploaded yet.
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
