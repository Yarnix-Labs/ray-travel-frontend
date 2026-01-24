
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
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAdminAuth } from "@/admin/context/AdminAuth";
import { getAdminPath } from "@/admin/utils/adminPaths";
import rayLogo from "@/assets/images/ray_logo.png";

const menuItems = [
    { title: "Dashboard", path: "/", icon: LayoutDashboard },
    { title: "Tour Packages", path: "/tours", icon: Briefcase },
    { title: "Destinations", path: "/destinations", icon: Map },
    { title: "Things To Do", path: "/things-to-do", icon: Palmtree },
    { title: "Blog Posts", path: "/blog", icon: FileText },
    { title: "Image Gallery", path: "/media", icon: Image },
    { title: "Customer Reviews", path: "/reviews", icon: Star },
];

export function AdminSidebar() {
    const location = useLocation();
    const { logout } = useAdminAuth();

    return (
        <Sidebar collapsible="icon" className="border-r-0">
            <SidebarHeader className="border-b border-sidebar-border">
                <div className="flex items-center gap-3 px-2 py-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg overflow-hidden bg-white/10 shrink-0">
                        <img 
                            src={rayLogo} 
                            alt="Ray Travel" 
                            className="h-8 w-8 object-contain"
                        />
                    </div>
                    <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                        <span className="truncate font-semibold text-sidebar-foreground">Ray Travel</span>
                        <span className="truncate text-xs text-sidebar-foreground/70">Admin Panel</span>
                    </div>
                </div>
            </SidebarHeader>
            <SidebarContent className="py-4">
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu className="gap-1">
                            {menuItems.map((item) => {
                                const url = getAdminPath(item.path);
                                const isActive = location.pathname === url || 
                                    (item.path !== "/" && location.pathname.startsWith(`${url}/`)) ||
                                    (item.path === "/" && location.pathname === url);
                                
                                return (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={isActive}
                                            tooltip={item.title}
                                            className={`
                                                relative h-10 px-3 transition-all duration-200
                                                hover:bg-sidebar-accent
                                                ${isActive ? 'bg-sidebar-accent text-sidebar-primary font-medium' : 'text-sidebar-foreground/80'}
                                            `}
                                        >
                                            <Link to={url} className="flex items-center gap-3">
                                                {isActive && (
                                                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-sidebar-primary rounded-r-full" />
                                                )}
                                                <item.icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-sidebar-primary' : ''}`} />
                                                <span className="truncate">{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="border-t border-sidebar-border p-2">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            onClick={logout}
                            tooltip="Logout"
                            className="h-10 px-3 text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-red-400 transition-colors"
                        >
                            <LogOut className="h-5 w-5 shrink-0" />
                            <span>Logout</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}
