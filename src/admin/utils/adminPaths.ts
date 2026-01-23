// Utility to get admin base path based on routing mode
// - Localhost: /admin
// - Production (subdomain): /

export function getAdminBasePath(): string {
    const host = window.location.hostname;
    const isAdminSubdomain = host.startsWith("admin.");
    
    return isAdminSubdomain ? "" : "/admin";
}

export function getAdminPath(path: string): string {
    const basePath = getAdminBasePath();
    
    // Handle root path
    if (path === "/" || path === "") {
        return basePath || "/";
    }
    
    // Ensure path starts with /
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    
    return `${basePath}${normalizedPath}`;
}

export function isAdminSubdomain(): boolean {
    return window.location.hostname.startsWith("admin.");
}
