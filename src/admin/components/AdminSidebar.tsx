
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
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
    Briefcase
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAdminAuth } from "@/admin/context/AdminAuth";
import { getAdminPath } from "@/admin/utils/adminPaths";

const menuItems = [
    { title: "Dashboard", path: "/", icon: LayoutDashboard },
    { title: "Tour Packages", path: "/tours", icon: Briefcase },
    { title: "Things To Do", path: "/things-to-do", icon: Palmtree },
    { title: "Destinations", path: "/destinations", icon: Map },
    { title: "Blog Posts", path: "/blog", icon: FileText },
    { title: "Media Library", path: "/media", icon: Image },
];

export function AdminSidebar() {
    const location = useLocation();
    const { logout } = useAdminAuth();

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <div className="flex items-center gap-2 px-2 py-1">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                        RT
                    </div>
                    <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                        <span className="truncate font-semibold">Ray Travel</span>
                        <span className="truncate text-xs">Admin Panel</span>
                    </div>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Management</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {menuItems.map((item) => {
                                const url = getAdminPath(item.path);
                                return (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={location.pathname === url || location.pathname.startsWith(`${url}/`)}
                                            tooltip={item.title}
                                        >
                                            <Link to={url}>
                                                <item.icon />
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            onClick={logout}
                            tooltip="Logout"
                        >
                            <LogOut />
                            <span>Logout</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}
