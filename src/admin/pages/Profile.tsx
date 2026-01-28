
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { User, Mail, Shield, Key, Camera, MapPin, Globe, Save } from "lucide-react";
import { toast } from "sonner";
import { useState, useRef } from "react";
import { cn } from "@/lib/utils";

export default function Profile() {
    const [loading, setLoading] = useState(false);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUpdateProfile = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success("Profile updated successfully");
        }, 1000);
    };

    const handleChangePassword = () => {
        toast.success("Password changed successfully");
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
                toast.success("Profile image updated");
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="min-h-screen bg-muted/40 pb-20">
            <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
                <AdminPageHeader
                    heading="My Profile"
                    description="Manage your account settings and preferences."
                    className="pb-0 border-none"
                />

                <div className="grid gap-8 md:grid-cols-12 items-start">
                    {/* Sidebar / User Card */}
                    <div className="md:col-span-4 lg:col-span-4 space-y-6 sticky top-6">
                        <Card className="overflow-hidden border-border/60 shadow-lg group">
                            <div className="h-40 bg-gradient-to-br from-primary/80 via-primary to-primary/60 relative overflow-hidden">
                                <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />
                                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                            </div>
                            <CardContent className="pt-0 relative px-6 pb-8">
                                <div className="flex flex-col items-center -mt-16 mb-6">
                                    <div 
                                        className="relative group/avatar cursor-pointer"
                                        onClick={triggerFileInput}
                                    >
                                        <Avatar className="h-32 w-32 border-4 border-background shadow-2xl transition-transform duration-500 group-hover/avatar:scale-105">
                                            <AvatarImage src={avatarPreview || ""} />
                                            <AvatarFallback className="bg-primary/10 text-primary text-4xl font-bold">AD</AvatarFallback>
                                        </Avatar>
                                        <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover/avatar:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-[2px]">
                                            <Camera className="text-white w-8 h-8 drop-shadow-lg" />
                                        </div>
                                        <input 
                                            type="file" 
                                            ref={fileInputRef} 
                                            className="hidden" 
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                        />
                                    </div>
                                    <div className="text-center space-y-1 mt-4">
                                        <h3 className="font-bold text-2xl tracking-tight">Admin User</h3>
                                        <p className="text-sm font-medium text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">Super Administrator</p>
                                    </div>
                                </div>

                                <Separator className="my-6 opacity-50" />

                                <div className="space-y-5">
                                    <div className="flex items-center gap-4 text-sm group/item">
                                        <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover/item:bg-primary group-hover/item:text-primary-foreground transition-colors duration-300">
                                            <Mail className="w-4 h-4" />
                                        </div>
                                        <div className="space-y-0.5">
                                            <p className="text-xs text-muted-foreground font-medium">Email Address</p>
                                            <p className="text-foreground">admin@ravlankatravels.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm group/item">
                                        <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover/item:bg-primary group-hover/item:text-primary-foreground transition-colors duration-300">
                                            <Shield className="w-4 h-4" />
                                        </div>
                                        <div className="space-y-0.5">
                                            <p className="text-xs text-muted-foreground font-medium">Role Access</p>
                                            <p className="text-foreground">Owner / Super Admin</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm group/item">
                                        <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover/item:bg-primary group-hover/item:text-primary-foreground transition-colors duration-300">
                                            <User className="w-4 h-4" />
                                        </div>
                                        <div className="space-y-0.5">
                                            <p className="text-xs text-muted-foreground font-medium">Member Since</p>
                                            <p className="text-foreground">January 24, 2024</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm group/item">
                                        <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover/item:bg-primary group-hover/item:text-primary-foreground transition-colors duration-300">
                                            <Globe className="w-4 h-4" />
                                        </div>
                                        <div className="space-y-0.5">
                                            <p className="text-xs text-muted-foreground font-medium">Location</p>
                                            <p className="text-foreground">Colombo, Sri Lanka</p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Main Content */}
                    <div className="md:col-span-8 lg:col-span-8 space-y-8">
                        {/* Personal Information */}
                        <Card className="border-border/60 shadow-sm overflow-hidden">
                            <CardHeader className="border-b bg-muted/30">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <div className="space-y-1">
                                        <CardTitle className="text-xl">Personal Information</CardTitle>
                                        <CardDescription>Update your personal details and public profile info.</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-8 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label>First Name</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input defaultValue="Admin" className="pl-10 h-11" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Last Name</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input defaultValue="User" className="pl-10 h-11" />
                                        </div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label>Email Address</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input defaultValue="admin@ravlankatravels.com" className="pl-10 h-11" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Phone Number</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input defaultValue="+94 77 123 4567" className="pl-10 h-11" />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Bio</Label>
                                    <Input defaultValue="Managing Director at Rav Lanka Travels." className="h-11" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Location</Label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input defaultValue="Colombo, Sri Lanka" className="pl-10 h-11" />
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="justify-end border-t bg-muted/30 px-8 py-5">
                                <Button onClick={handleUpdateProfile} disabled={loading} className="gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
                                    {loading ? (
                                        <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <Save className="h-4 w-4" />
                                    )}
                                    Save Changes
                                </Button>
                            </CardFooter>
                        </Card>

                        {/* Security */}
                        <Card className="border-border/60 shadow-sm overflow-hidden">
                            <CardHeader className="border-b bg-muted/30">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400">
                                        <Shield className="w-5 h-5" />
                                    </div>
                                    <div className="space-y-1">
                                        <CardTitle className="text-xl">Security & Password</CardTitle>
                                        <CardDescription>Manage your password and security preferences.</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-8 space-y-6">
                                <div className="space-y-2">
                                    <Label>Current Password</Label>
                                    <div className="relative max-w-md">
                                        <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <Input type="password" className="pl-10 h-11" placeholder="••••••••••••" />
                                    </div>
                                </div>
                                <Separator className="my-2" />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label>New Password</Label>
                                        <div className="relative">
                                            <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input type="password" className="pl-10 h-11" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Confirm New Password</Label>
                                        <div className="relative">
                                            <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input type="password" className="pl-10 h-11" />
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="justify-end border-t bg-muted/30 px-8 py-5">
                                <Button variant="outline" onClick={handleChangePassword} className="hover:bg-background">Change Password</Button>
                            </CardFooter>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
