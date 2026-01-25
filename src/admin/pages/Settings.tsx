
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { 
    Facebook, Instagram, Twitter, Linkedin, MapPin, Globe, 
    Save, Plus, Trash2, Camera, Upload
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface SocialLink {
    id: string;
    platform: string;
    url: string;
    isActive: boolean;
}

export default function Settings() {
    const [loading, setLoading] = useState(false);
    
    // Mock Data
    const [socialLinks, setSocialLinks] = useState<SocialLink[]>([
        { id: '1', platform: 'Facebook', url: 'https://facebook.com/ravlankatravels', isActive: true },
        { id: '2', platform: 'Instagram', url: 'https://instagram.com/ravlankatravels', isActive: true },
        { id: '3', platform: 'TripAdvisor', url: '', isActive: false },
        { id: '4', platform: 'Pinterest', url: '', isActive: false },
    ]);

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success("Settings saved successfully");
        }, 1000);
    };

    return (
        <div className="space-y-6">
            <AdminPageHeader
                heading="Settings"
                description="Manage your website configuration and preferences."
            />

            <Tabs defaultValue="general" className="w-full">
                <TabsList className="w-full justify-start border-b rounded-none bg-transparent p-0 h-auto">
                    <TabsTrigger 
                        value="general" 
                        className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                    >
                        General
                    </TabsTrigger>
                    <TabsTrigger 
                        value="social" 
                        className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                    >
                        Social Media
                    </TabsTrigger>
                    <TabsTrigger 
                        value="seo" 
                        className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                    >
                        SEO & Analytics
                    </TabsTrigger>
                </TabsList>

                {/* General Settings */}
                <TabsContent value="general" className="space-y-6 mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Site Information</CardTitle>
                            <CardDescription>Basic information about your travel agency website.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex flex-col gap-4">
                                <Label>Website Logo</Label>
                                <div className="flex items-center gap-4">
                                    <div className="h-24 w-24 rounded-lg bg-muted flex items-center justify-center border-2 border-dashed border-muted-foreground/25">
                                        <Camera className="h-8 w-8 text-muted-foreground opacity-50" />
                                    </div>
                                    <div className="space-y-2">
                                        <Button variant="outline" size="sm" className="gap-2">
                                            <Upload className="h-4 w-4" /> Upload New
                                        </Button>
                                        <p className="text-xs text-muted-foreground">Recommended size: 512x512px (PNG, JPG)</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>Site Name</Label>
                                    <Input defaultValue="Rav Lanka Travels" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Support Email</Label>
                                    <Input defaultValue="hello@ravlankatravels.com" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Contact Phone</Label>
                                    <Input defaultValue="+94 77 123 4567" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Primary Currency</Label>
                                    <Input defaultValue="USD ($)" disabled />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Address</Label>
                                <Textarea defaultValue="123 Temple Road, Kandy, Sri Lanka" className="min-h-[80px]" />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Social Media Settings */}
                <TabsContent value="social" className="space-y-6 mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Social Media Links</CardTitle>
                            <CardDescription>Connect your social media profiles to display on your website footer and contact pages.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {socialLinks.map((link) => (
                                <div key={link.id} className="flex items-center gap-4 p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors">
                                    <div className={`p-2.5 rounded-full ${link.isActive ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                                        <Globe className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1 grid gap-1">
                                        <Label className="text-base">{link.platform}</Label>
                                        <Input 
                                            placeholder={`Enter ${link.platform} URL`} 
                                            defaultValue={link.url}
                                            className="h-9"
                                        />
                                    </div>
                                    <Switch checked={link.isActive} />
                                </div>
                            ))}
                            
                            <Button variant="outline" className="w-full gap-2 border-dashed">
                                <Plus className="h-4 w-4" /> Add Custom Link
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* SEO Settings */}
                <TabsContent value="seo" className="space-y-6 mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Global SEO</CardTitle>
                            <CardDescription>Set defaults for search engine optimization.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Default Meta Title</Label>
                                <Input defaultValue="Rav Lanka Travels | Unforgettable Sri Lankan Experiences" />
                            </div>
                            <div className="space-y-2">
                                <Label>Default Meta Description</Label>
                                <Textarea 
                                    defaultValue="Discover the beauty of Sri Lanka with expert guided tours, custom itineraries, and authentic local experiences." 
                                />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            <div className="flex justify-end gap-4 fixed bottom-6 right-6 z-50">
                <Button size="lg" className="shadow-xl gap-2" onClick={handleSave} disabled={loading}>
                    <Save className="h-4 w-4" />
                    {loading ? "Saving..." : "Save Changes"}
                </Button>
            </div>
        </div>
    );
}
