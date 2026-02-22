import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar";
import {
    LayoutDashboard,
    Map,
    Palmtree,
    FileText,
    Image,
    LogOut,
    Briefcase,
    Star,
    Bell,
    Settings,
    MessageSquare,
    CalendarRange,
    Mail,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useAdminAuth } from "@/admin/context/AdminAuth";
import { useUser } from "@/admin/context/UserContext";
import { Loader } from "@/admin/components/ui/Loader";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import rayLogo from "@/assets/images/ray_logo.png";

const getAdminPath = (path: string) => (path === "/" ? "/admin" : `/admin${path}`);

const menuItems = [
    { title: "Dashboard", path: "/", icon: LayoutDashboard },
    { title: "Booking Inquiries", path: "/bookings", icon: CalendarRange },
    { title: "Contact Messages", path: "/messages", icon: MessageSquare },
    { title: "Tour Packages", path: "/tours", icon: Briefcase },
    { title: "Destinations", path: "/destinations", icon: Map },
    { title: "Things To Do", path: "/things-to-do", icon: Palmtree },
    { title: "Blog Posts", path: "/blog", icon: FileText },
    { title: "Image Gallery", path: "/media", icon: Image },
    { title: "Customer Reviews", path: "/reviews", icon: Star },
    { title: "Email List", path: "/email-list", icon: Mail },
    { title: "Notifications", path: "/notifications", icon: Bell },
];

export function AdminSidebar() {
    const location = useLocation();
    const { logout } = useAdminAuth();
    const { userName } = useUser();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = async () => {
        if (isLoggingOut) {
            return;
        }
        setIsLoggingOut(true);
        try {
            toast.success(`Goodbye ${userName}! Come back soon.`);
            await logout();
        } finally {
            setIsLoggingOut(false);
        }
    };

    return (
        <Sidebar collapsible="icon" className="border-r-0">
            <SidebarHeader className="border-b border-sidebar-border">
                <div className="flex items-center gap-3 px-3 py-4 group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:justify-center transition-all duration-200">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full overflow-hidden bg-white shadow-lg shrink-0 group-data-[collapsible=icon]:h-11 group-data-[collapsible=icon]:w-11 transition-all duration-200 p-1.5">
                        <img 
                            src={rayLogo} 
                            alt="Rav Lanka Travels" 
                            className="h-full w-full object-contain rounded-full transition-all duration-200"
                        />
                    </div>
                    <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                        <span className="truncate font-bold text-sidebar-foreground tracking-tight">Rav Lanka Travels</span>
                        <span className="truncate text-xs text-sidebar-foreground/60 font-medium">Admin Panel</span>
                    </div>
                </div>
            </SidebarHeader>
            <SidebarContent className="py-4">
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu className="gap-1 px-2">
                            {menuItems.map((item) => {
                                const url = getAdminPath(item.path);
                                const isActive =
                                    location.pathname === url ||
                                    (item.path !== "/" && location.pathname.startsWith(`${url}/`)) ||
                                    (item.path === "/" && location.pathname === url);

                                return (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={isActive}
                                            tooltip={item.title}
                                            className={cn(
                                                "relative h-10 px-3 text-sm transition-all duration-200 rounded-lg",
                                                "group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:w-10",
                                                "group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:justify-center",
                                                "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                                                // Active state: use data-[active=true] so Tailwind keeps these in prod and they override sidebar defaults
                                                "data-[active=true]:bg-gradient-to-r data-[active=true]:from-blue-500 data-[active=true]:to-blue-600",
                                                "data-[active=true]:text-white data-[active=true]:font-semibold",
                                                "data-[active=true]:shadow-md data-[active=true]:shadow-blue-500/30",
                                                "data-[active=true]:hover:from-blue-600 data-[active=true]:hover:to-blue-700"
                                            )}
                                        >
                                            <Link to={url} className="flex items-center gap-3 w-full group-data-[collapsible=icon]:justify-center">
                                                <item.icon
                                                    className={cn(
                                                        "h-[18px] w-[18px] shrink-0 transition-transform duration-200",
                                                        isActive ? "scale-110" : "group-hover:scale-105"
                                                    )}
                                                />
                                                <span className="truncate group-data-[collapsible=icon]:hidden">{item.title}</span>
                                                {isActive && (
                                                    <div className="absolute inset-0 rounded-lg bg-white/10 group-data-[collapsible=icon]:hidden pointer-events-none" />
                                                )}
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="border-t border-sidebar-border p-2 mt-auto">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                            tooltip="Logout"
                            className="h-11 px-3 text-sidebar-foreground/70 hover:bg-red-50 hover:text-red-600 transition-all duration-200 rounded-lg group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:justify-center font-medium"
                        >
                            {isLoggingOut ? (
                                <Loader size="sm" />
                            ) : (
                                <LogOut className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-105" />
                            )}
                            <span className="group-data-[collapsible=icon]:hidden">{isLoggingOut ? "Logging out..." : "Logout"}</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}