
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { 
    Globe, Save, Camera, Upload, 
    LayoutGrid, Plus, Trash2,
    MapPin, Phone, Mail,
    ChevronRight
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { companyService, CompanyDetails } from "@/admin/services/companyService";

interface SettingsTab {
    id: string;
    label: string;
    icon: React.ReactNode;
    description: string;
}

const tabs: SettingsTab[] = [
    { id: "general", label: "General", icon: <LayoutGrid className="w-4 h-4" />, description: "Manage basic site information and preferences." },
    { id: "social", label: "Social", icon: <Globe className="w-4 h-4" />, description: "Connect your social media accounts." },
];

export default function Settings() {
    const [activeTab, setActiveTab] = useState("general");
    const [loading, setLoading] = useState(false);
    const [isNewCompany, setIsNewCompany] = useState(false);

    // Company Details State
    const [companyData, setCompanyData] = useState<CompanyDetails>({
        companyName: "",
        logoUrl: "",
        contactEmail: "",
        contactPhone: "",
        address: "",
    });

    // Image Upload State
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [logoUrl, setLogoUrl] = useState<string>("");

    // Social Media State
    const [socialLinks, setSocialLinks] = useState([
        { id: 1, platform: "Facebook", url: "https://facebook.com/ravlanka" },
        { id: 2, platform: "Instagram", url: "https://instagram.com/ravlanka" },
        { id: 3, platform: "Twitter", url: "https://twitter.com/ravlanka" },
    ]);

    // Fetch company details on mount
    useEffect(() => {
        fetchCompanyDetails();
    }, []);

    const fetchCompanyDetails = async () => {
        try {
            const response = await companyService.getDetails();
            if (response.success && response.data) {
                setCompanyData(response.data);
                setLogoPreview(response.data.logoUrl || null);
                setIsNewCompany(false);
            }
        } catch (error: any) {
            // If 404, company doesn't exist yet
            if (error.response?.status === 404) {
                setIsNewCompany(true);
            } else {
                toast.error("Failed to load company details");
            }
        }
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const payload = {
                companyName: companyData.companyName,
                contactEmail: companyData.contactEmail,
                contactPhone: companyData.contactPhone,
                address: companyData.address,
                logoUrl: companyData.logoUrl,
            };

            if (isNewCompany) {
                await companyService.createDetails(payload);
                toast.success("Company details created successfully");
                setIsNewCompany(false);
            } else {
                // Include id for update
                await companyService.updateDetails({
                    id: companyData.id,
                    ...payload,
                });
                toast.success("Company details updated successfully");
            }
        } catch (error) {
            toast.error("Failed to save company details");
        } finally {
            setLoading(false);
        }
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Preview for UI
        const reader = new FileReader();
        reader.onloadend = () => {
            setLogoPreview(reader.result as string);
        };
        reader.readAsDataURL(file);

        // Upload to storage
        try {
            const response = await companyService.uploadLogo(file);
            if (response.success) {
                const uploadedUrl = response.data.url;
                setLogoUrl(uploadedUrl);
                // Update both preview and companyData with the actual URL
                setLogoPreview(uploadedUrl);
                setCompanyData(prev => ({ ...prev, logoUrl: uploadedUrl }));
                toast.success("Logo uploaded successfully");
            }
        } catch (error) {
            toast.error("Logo upload failed");
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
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
        <div className="min-h-screen bg-muted/40 pb-20">
            <div className="p-6 max-w-7xl mx-auto space-y-6 animate-in fade-in duration-500">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <AdminPageHeader
                        heading="Settings"
                        description="Manage your platform settings and preferences."
                        className="pb-0 border-none"
                    />
                    <Button onClick={handleSave} disabled={loading} className="w-full sm:w-auto gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
                        {loading ? (
                            <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <Save className="h-4 w-4" />
                        )}
                        Save Changes
                    </Button>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    {/* Sidebar Navigation */}
                    <div className="lg:w-64 shrink-0 space-y-1 sticky top-6">
                        <nav className="space-y-1">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={cn(
                                        "w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group relative overflow-hidden",
                                        activeTab === tab.id 
                                            ? "bg-primary/10 text-primary" 
                                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    )}
                                >
                                    <div className="flex items-center gap-3 relative z-10">
                                        <div className={cn(
                                            "p-1.5 rounded-lg transition-colors",
                                            activeTab === tab.id ? "bg-primary/10 text-primary" : "bg-transparent group-hover:bg-muted-foreground/10"
                                        )}>
                                            {tab.icon}
                                        </div>
                                        {tab.label}
                                    </div>
                                    {activeTab === tab.id && (
                                        <ChevronRight className="w-4 h-4 opacity-50 relative z-10" />
                                    )}
                                    {activeTab === tab.id && (
                                        <div className="absolute inset-y-0 left-0 w-1 bg-primary rounded-full my-3 ml-1" />
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 space-y-6 w-full">
                        <div className="space-y-6">
                             {/* Tab Content Render */}
                             <div className="animate-in slide-in-from-right-4 duration-500">
                                {activeTab === "general" && (
                                    <div className="space-y-6">
                                        <Card className="border-border/60 shadow-sm overflow-hidden">
                                            <div className="h-32 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-b" />
                                            <CardHeader className="-mt-16 relative z-10">
                                                <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6">
                                                    <div className="relative group">
                                                        <div className="w-32 h-32 rounded-2xl border-4 border-background bg-muted flex items-center justify-center overflow-hidden shadow-xl relative">
                                                            {logoPreview ? (
                                                                <img src={logoPreview} alt="Company Logo" className="w-full h-full object-cover" />
                                                            ) : (
                                                                <Camera className="w-10 h-10 text-muted-foreground/50 group-hover:text-primary transition-colors duration-300" />
                                                            )}
                                                        </div>
                                                        <button 
                                                            onClick={triggerFileInput}
                                                            className="absolute bottom-2 right-2 p-2 rounded-lg bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300 cursor-pointer"
                                                        >
                                                            <Upload className="w-4 h-4" />
                                                        </button>
                                                        <input 
                                                            type="file" 
                                                            ref={fileInputRef} 
                                                            className="hidden" 
                                                            accept="image/*"
                                                            onChange={handleImageUpload}
                                                        />
                                                    </div>
                                                    <div className="text-center sm:text-left pb-2 space-y-1">
                                                        <CardTitle className="text-2xl">Brand Assets</CardTitle>
                                                        <CardDescription>Upload your logo and update site details.</CardDescription>
                                                    </div>
                                                </div>
                                            </CardHeader>
                                            <CardContent className="space-y-8 pt-6">
                                                <div className="grid gap-6">
                                                    <div className="grid gap-2">
                                                        <Label className="text-base">Company Name</Label>
                                                        <Input
                                                            value={companyData.companyName}
                                                            onChange={(e) => setCompanyData({ ...companyData, companyName: e.target.value })}
                                                            placeholder="Enter company name"
                                                            className="max-w-md h-11"
                                                        />
                                                    </div>

                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
                                                        <div className="grid gap-2">
                                                            <Label>Support Email</Label>
                                                            <div className="relative">
                                                                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                                <Input
                                                                    value={companyData.contactEmail}
                                                                    onChange={(e) => setCompanyData({ ...companyData, contactEmail: e.target.value })}
                                                                    placeholder="Enter support email"
                                                                    className="pl-10 h-11"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="grid gap-2">
                                                            <Label>Contact Phone</Label>
                                                            <div className="relative">
                                                                <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                                <Input
                                                                    value={companyData.contactPhone}
                                                                    onChange={(e) => setCompanyData({ ...companyData, contactPhone: e.target.value })}
                                                                    placeholder="Enter contact phone"
                                                                    className="pl-10 h-11"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="grid gap-2">
                                                        <Label>Physical Address</Label>
                                                        <div className="relative max-w-2xl">
                                                            <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                            <Textarea
                                                                value={companyData.address}
                                                                onChange={(e) => setCompanyData({ ...companyData, address: e.target.value })}
                                                                placeholder="Enter physical address"
                                                                className="pl-10 min-h-[100px] resize-none pt-2.5"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                )}

                                {activeTab === "social" && (
                                    <div className="space-y-6">
                                        <Card className="border-border/60 shadow-sm">
                                             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                                <div className="space-y-1">
                                                    <CardTitle>Social Profiles</CardTitle>
                                                    <CardDescription>These links will be displayed in your site footer.</CardDescription>
                                                </div>
                                                <Button onClick={addSocialLink} variant="outline" size="sm" className="gap-2">
                                                    <Plus className="h-4 w-4" />
                                                    Add Profile
                                                </Button>
                                            </CardHeader>
                                            <CardContent className="space-y-6 pt-6">
                                                <div className="grid gap-4">
                                                    {socialLinks.map((link) => (
                                                        <div key={link.id} className="group flex flex-col sm:flex-row gap-4 items-start p-4 rounded-xl border border-muted hover:border-primary/20 hover:bg-muted/30 transition-all duration-300">
                                                            <div className="grid gap-4 flex-1 sm:grid-cols-2 w-full">
                                                                <div className="relative">
                                                                    <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                                                    <Input 
                                                                        placeholder="Platform Name (e.g., Facebook)" 
                                                                        value={link.platform}
                                                                        onChange={(e) => updateSocialLink(link.id, "platform", e.target.value)}
                                                                        className="pl-10 h-11 bg-background/50"
                                                                    />
                                                                </div>
                                                                <Input 
                                                                    placeholder="Profile URL" 
                                                                    value={link.url}
                                                                    onChange={(e) => updateSocialLink(link.id, "url", e.target.value)}
                                                                    className="h-11 bg-background/50"
                                                                />
                                                            </div>
                                                            <Button 
                                                                variant="ghost" 
                                                                size="icon" 
                                                                onClick={() => removeSocialLink(link.id)}
                                                                className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all self-end sm:self-center"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    ))}
                                                    
                                                    {socialLinks.length === 0 && (
                                                        <div className="text-center py-12 border-2 border-dashed rounded-xl">
                                                            <Globe className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
                                                            <h3 className="text-lg font-medium text-foreground">No social profiles added</h3>
                                                            <p className="text-muted-foreground text-sm mt-1 mb-4">Add your social media links to connect with your audience.</p>
                                                            <Button onClick={addSocialLink} variant="outline" className="mx-auto">
                                                                Add First Profile
                                                            </Button>
                                                        </div>
                                                    )}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                )}
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
