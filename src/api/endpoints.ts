/**
 * Central API endpoint paths (no leading slash).
 * Used by both admin and public services for consistency.
 */
export const ENDPOINTS = {
    authLogin: "/auth/login",
    authRefresh: "/auth/refresh",
    tours: "/tours",
    tourBySlug: (slug: string) => `/tours/by-slug/${slug}`,
    tourById: (id: string) => `/tours/${id}`,

    destinations: "/destinations",
    destinationBySlug: (slug: string) => `/destinations/by-slug/${slug}`,
    destinationById: (id: string) => `/destinations/published/${id}`,
    destinationsList: (page: number = 1) => `/destinations/summary/list?page=${page}`,
    

    blogs: "/blogs",
    blogBySlug: (slug: string) => `/blogs/by-slug/${slug}`,
    blogById: (id: string) => `/blogs/${id}`,

    thingsToDo: "/things-to-do",
    thingToDoBySlug: (slug: string) => `/things-to-do/by-slug/${slug}`,
    thingToDoById: (id: string) => `/things-to-do/${id}`,

    // Optional future endpoints
    // bookingInquiries: "/booking-inquiries",
    // contactMessages: "/contact-messages",
    // reviews: "/reviews",
} as const;
