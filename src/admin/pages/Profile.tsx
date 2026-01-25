
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { AdminPageHeader } from "@/admin/components/ui/PageHeader";
import { User, Mail, Shield, Key, Camera } from "lucide-react";
import { toast } from "sonner";

export default function Profile() {
    const handleUpdateProfile = () => {
        toast.success("Profile updated successfully");
    };

    const handleChangePassword = () => {
        toast.success("Password changed successfully");
    };

    return (
        <div className="space-y-6">
            <AdminPageHeader
                heading="My Profile"
                description="Manage your account settings and preferences."
            />

            <div className="grid gap-6 md:grid-cols-12">
                {/* Sidebar / User Card */}
                <div className="md:col-span-4 lg:col-span-3 space-y-6">
                    <Card className="overflow-hidden">
                        <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                        <CardContent className="pt-0 relative px-6 pb-6">
                            <div className="flex justify-center -mt-12 mb-4">
                                <div className="relative group cursor-pointer">
                                    <Avatar className="h-24 w-24 border-4 border-background shadow-xl">
                                        <AvatarImage src="" />
                                        <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">AD</AvatarFallback>
                                    </Avatar>
                                    <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Camera className="text-white w-6 h-6" />
                                    </div>
                                </div>
                            </div>
                            <div className="text-center space-y-1">
                                <h3 className="font-bold text-xl">Admin User</h3>
                                <p className="text-sm text-muted-foreground">Super Administrator</p>
                            </div>

                            <Separator className="my-6" />

                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-sm">
                                    <Mail className="w-4 h-4 text-muted-foreground" />
                                    <span>admin@ravlankatravels.com</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <Shield className="w-4 h-4 text-muted-foreground" />
                                    <span>Role: Owner</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <User className="w-4 h-4 text-muted-foreground" />
                                    <span>Member since Jan 2024</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content */}
                <div className="md:col-span-8 lg:col-span-9 space-y-6">
                    {/* Personal Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Personal Information</CardTitle>
                            <CardDescription>Update your personal details.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>First Name</Label>
                                    <Input defaultValue="Admin" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Last Name</Label>
                                    <Input defaultValue="User" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Email Address</Label>
                                <Input defaultValue="admin@ravlankatravels.com" />
                            </div>
                            <div className="space-y-2">
                                <Label>Bio</Label>
                                <Input defaultValue="Managing Director at Rav Lanka Travels." />
                            </div>
                        </CardContent>
                        <CardFooter className="justify-end border-t border-border px-6 py-4">
                            <Button onClick={handleUpdateProfile}>Save Changes</Button>
                        </CardFooter>
                    </Card>

                    {/* Security */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Security</CardTitle>
                            <CardDescription>Manage your password and security preferences.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Current Password</Label>
                                <div className="relative">
                                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input type="password" className="pl-10" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>New Password</Label>
                                    <Input type="password" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Confirm New Password</Label>
                                    <Input type="password" />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="justify-end border-t border-border px-6 py-4">
                            <Button variant="outline" onClick={handleChangePassword}>Change Password</Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}
