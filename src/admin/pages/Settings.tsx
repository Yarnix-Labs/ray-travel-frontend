
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { 
    Globe, Save, Camera, Upload, User, Lock, 
    Bell, Palette, Shield, CreditCard, Mail, 
    Smartphone, Search, LayoutGrid, Plus, Trash2,
    Moon, Sun, Laptop, MapPin, Phone
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTheme } from "@/admin/context/ThemeProvider";

interface SettingsTab {
    id: string;
    label: string;
    icon: React.ReactNode;
    description: string;
}

const tabs: SettingsTab[] = [
    { id: "general", label: "General", icon: <LayoutGrid className="w-4 h-4" />, description: "Manage basic site information and preferences." },
    { id: "appearance", label: "Appearance", icon: <Palette className="w-4 h-4" />, description: "Customize the look and feel of the dashboard." },
    { id: "notifications", label: "Notifications", icon: <Bell className="w-4 h-4" />, description: "Configure how and when you want to be alerted." },
    { id: "social", label: "Social", icon: <Globe className="w-4 h-4" />, description: "Connect your social media accounts." },
];

export default function Settings() {
    const { setTheme, theme } = useTheme();
    const [activeTab, setActiveTab] = useState("general");
    const [loading, setLoading] = useState(false);

    // Social Media State
    const [socialLinks, setSocialLinks] = useState([
        { id: 1, platform: "Facebook", url: "https://facebook.com/ravlanka" },
        { id: 2, platform: "Instagram", url: "https://instagram.com/ravlanka" },
        { id: 3, platform: "Twitter", url: "https://twitter.com/ravlanka" },
    ]);

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success("Settings saved successfully");
        }, 1000);
    };

    const addSocialLink = () => {
        setSocialLinks([...socialLinks, { id: Date.now(), platform: "", url: "" }]);
    };

    const removeSocialLink = (id: number) => {
        setSocialLinks(socialLinks.filter(link => link.id !== id));
    };

    const updateSocialLink = (id: number, field: "platform" | "url", value: string) => {
        setSocialLinks(socialLinks.map(link => 
            link.id === id ? { ...link, [field]: value } : link
        ));
    };

    return (
        <div className="min-h-screen bg-muted/30 pb-20">
            <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
                <AdminPageHeader
                    heading="Settings"
                    description="Manage your platform settings and preferences."
                />

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Navigation */}
                    <div className="lg:w-64 shrink-0 space-y-1">
                        <div className="sticky top-6 space-y-1">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={cn(
                                        "w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
                                        activeTab === tab.id 
                                            ? "bg-primary text-primary-foreground shadow-sm" 
                                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    )}
                                >
                                    {tab.icon}
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 space-y-6">
                        <div className="space-y-6">
                             <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-semibold tracking-tight">
                                        {tabs.find(t => t.id === activeTab)?.label}
                                    </h2>
                                    <p className="text-sm text-muted-foreground">
                                        {tabs.find(t => t.id === activeTab)?.description}
                                    </p>
                                </div>
                                <Button onClick={handleSave} disabled={loading} className="gap-2 shadow-sm">
                                    {loading ? (
                                        <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <Save className="h-4 w-4" />
                                    )}
                                    Save Changes
                                </Button>
                             </div>
                             <Separator />

                             {/* Tab Content Render */}
                             <div className="space-y-6">
                                {activeTab === "general" && (
                                    <Card className="border-border shadow-sm">
                                        <CardHeader>
                                            <CardTitle>Site Information</CardTitle>
                                            <CardDescription>Global settings for your travel platform.</CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-6">
                                            {/* Logo Upload */}
                                            <div className="flex flex-col gap-3">
                                                <Label>Brand Logo</Label>
                                                <div className="flex items-center gap-5">
                                                    <div className="flex items-center justify-center w-24 h-24 rounded-xl border-2 border-dashed border-muted-foreground/25 bg-muted/50 hover:bg-muted transition-colors cursor-pointer group">
                                                        <Camera className="w-8 h-8 text-muted-foreground group-hover:text-foreground transition-colors opacity-60" />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <div className="flex gap-2">
                                                            <Button size="sm" variant="outline" className="gap-2">
                                                                <Upload className="w-3.5 h-3.5" />
                                                                Upload New
                                                            </Button>
                                                            <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                                                                Remove
                                                            </Button>
                                                        </div>
                                                        <p className="text-xs text-muted-foreground">
                                                            Recommended size: 512x512px. Max 2MB.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            <Separator />

                                            <div className="space-y-4">
                                                <div className="grid gap-2">
                                                    <Label>Site Name</Label>
                                                    <Input defaultValue="Rav Lanka Travels" className="max-w-md" />
                                                </div>
                                                <div className="grid gap-2">
                                                    <Label>Description</Label>
                                                    <Textarea 
                                                        defaultValue="Discover the beauty of Sri Lanka with expert guided tours."
                                                        className="max-w-xl h-24" 
                                                    />
                                                </div>
                                                
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
                                                    <div className="grid gap-2">
                                                        <Label>Support Email</Label>
                                                        <div className="relative">
                                                            <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                                            <Input defaultValue="support@ravlankatravels.com" className="pl-9" />
                                                        </div>
                                                    </div>
                                                    <div className="grid gap-2">
                                                        <Label>Contact Phone</Label>
                                                        <div className="relative">
                                                            <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                                            <Input defaultValue="+94 77 123 4567" className="pl-9" />
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="grid gap-2">
                                                    <Label>Address</Label>
                                                    <div className="relative max-w-xl">
                                                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                        <Textarea 
                                                            defaultValue="123 Tourism Road, Colombo 03, Sri Lanka"
                                                            className="pl-9 min-h-[80px]" 
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                )}

                                {activeTab === "appearance" && (
                                    <Card className="border-border shadow-sm">
                                        <CardHeader>
                                            <CardTitle>Theme & Appearance</CardTitle>
                                            <CardDescription>Customize the look and feel of the dashboard.</CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-6">
                                            <div className="space-y-3">
                                                <Label>Theme Preference</Label>
                                                <div className="grid grid-cols-3 gap-3 max-w-lg">
                                                    <button 
                                                        onClick={() => setTheme("light")}
                                                        className={cn(
                                                            "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all hover:bg-muted",
                                                            theme === "light" ? "border-primary bg-primary/5" : "border-muted"
                                                        )}
                                                    >
                                                        <Sun className="h-6 w-6" />
                                                        <span className="text-sm font-medium">Light</span>
                                                    </button>
                                                    <button 
                                                        onClick={() => setTheme("dark")}
                                                        className={cn(
                                                            "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all hover:bg-muted",
                                                            theme === "dark" ? "border-primary bg-primary/5" : "border-muted"
                                                        )}
                                                    >
                                                        <Moon className="h-6 w-6" />
                                                        <span className="text-sm font-medium">Dark</span>
                                                    </button>
                                                    <button 
                                                        onClick={() => setTheme("system")}
                                                        className={cn(
                                                            "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all hover:bg-muted",
                                                            theme === "system" ? "border-primary bg-primary/5" : "border-muted"
                                                        )}
                                                    >
                                                        <Laptop className="h-6 w-6" />
                                                        <span className="text-sm font-medium">System</span>
                                                    </button>
                                                </div>
                                                <p className="text-sm text-muted-foreground">
                                                    Select your preferred interface color theme.
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                )}

                                {activeTab === "notifications" && (
                                    <Card className="border-border shadow-sm">
                                        <CardHeader>
                                            <CardTitle>Email Notifications</CardTitle>
                                            <CardDescription>Choose what you want to be notified about.</CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-6">
                                            <div className="flex items-center justify-between">
                                                <div className="space-y-0.5">
                                                    <Label className="text-base">New Bookings</Label>
                                                    <p className="text-sm text-muted-foreground">Receive emails when a new booking is made.</p>
                                                </div>
                                                <Switch defaultChecked />
                                            </div>
                                            <Separator />
                                            <div className="flex items-center justify-between">
                                                <div className="space-y-0.5">
                                                    <Label className="text-base">Customer Reviews</Label>
                                                    <p className="text-sm text-muted-foreground">Receive emails when a customer leaves a review.</p>
                                                </div>
                                                <Switch defaultChecked />
                                            </div>
                                            <Separator />
                                            <div className="flex items-center justify-between">
                                                <div className="space-y-0.5">
                                                    <Label className="text-base">Monthly Reports</Label>
                                                    <p className="text-sm text-muted-foreground">Receive a monthly summary of platform performance.</p>
                                                </div>
                                                <Switch />
                                            </div>
                                        </CardContent>
                                    </Card>
                                )}

                                {activeTab === "social" && (
                                    <Card className="border-border shadow-sm">
                                         <CardHeader>
                                            <CardTitle>Social Media Links</CardTitle>
                                            <CardDescription>Manage your social media presence.</CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-6">
                                            <div className="space-y-4">
                                                {socialLinks.map((link) => (
                                                    <div key={link.id} className="flex gap-3 items-start animate-in fade-in slide-in-from-top-2 duration-300">
                                                        <div className="grid gap-3 flex-1 sm:grid-cols-2">
                                                            <div className="relative">
                                                                <Globe className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground/50" />
                                                                <Input 
                                                                    placeholder="Platform Name (e.g., Facebook)" 
                                                                    value={link.platform}
                                                                    onChange={(e) => updateSocialLink(link.id, "platform", e.target.value)}
                                                                    className="pl-9"
                                                                />
                                                            </div>
                                                            <Input 
                                                                placeholder="URL" 
                                                                value={link.url}
                                                                onChange={(e) => updateSocialLink(link.id, "url", e.target.value)}
                                                            />
                                                        </div>
                                                        <Button 
                                                            variant="ghost" 
                                                            size="icon" 
                                                            onClick={() => removeSocialLink(link.id)}
                                                            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                ))}
                                            </div>
                                            
                                            <Button variant="outline" onClick={addSocialLink} className="w-full gap-2 border-dashed">
                                                <Plus className="h-4 w-4" />
                                                Add Social Link
                                            </Button>
                                        </CardContent>
                                    </Card>
                                )}
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
