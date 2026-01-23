
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { AdminSidebar } from "@/admin/components/AdminSidebar";
import { Outlet, useLocation, Navigate } from "react-router-dom";
import { useAdminAuth } from "@/admin/context/AdminAuth";
import { getAdminPath, getAdminBasePath } from "@/admin/utils/adminPaths";

export default function AdminLayout() {
    const location = useLocation();
    const { isAuthenticated, isLoading } = useAdminAuth();

    // Get admin base path to properly parse breadcrumb segments
    const basePath = getAdminBasePath();
    const pathWithoutBase = basePath 
        ? location.pathname.replace(basePath, '') 
        : location.pathname;
    const pathSegments = pathWithoutBase.split('/').filter(Boolean);

    if (isLoading) {
        return <div className="flex h-screen items-center justify-center">Loading...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to={getAdminPath("/login")} state={{ from: location }} replace />;
    }

    return (
        <SidebarProvider>
            <AdminSidebar />
            <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
                    <div className="flex items-center gap-2 px-4">
                        <SidebarTrigger className="-ml-1" />
                        <Separator orientation="vertical" className="mr-2 h-4" />
                        <Breadcrumb>
                            <BreadcrumbList>
                                <BreadcrumbItem className="hidden md:block">
                                    <BreadcrumbLink href={getAdminPath("/")}>Dashboard</BreadcrumbLink>
                                </BreadcrumbItem>
                                {pathSegments.map((segment, index) => {
                                    const isLast = index === pathSegments.length - 1;
                                    const cleanSegment = segment.replace(/-/g, ' ').replace(/^\w/, c => c.toUpperCase());
                                    return (
                                        <div key={segment} className="flex items-center gap-2">
                                            <BreadcrumbSeparator className="hidden md:block" />
                                            <BreadcrumbItem>
                                                {isLast ? (
                                                    <BreadcrumbPage>{cleanSegment}</BreadcrumbPage>
                                                ) : (
                                                    <BreadcrumbLink href={getAdminPath(`/${segment}`)}>{cleanSegment}</BreadcrumbLink>
                                                )}
                                            </BreadcrumbItem>
                                        </div>
                                    );
                                })}
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>
                </header>
                <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                    <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/30 md:min-h-min p-4">
                        <Outlet />
                    </div>
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}
