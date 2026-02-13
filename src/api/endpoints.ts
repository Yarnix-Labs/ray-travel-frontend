/**
 * Central API endpoint paths (no leading slash).
 * Used by both admin and public services for consistency.
 */
export const ENDPOINTS = {
    authLogin: "/auth/login",
    authRefresh: "/auth/refresh",

    tours: "/tours-packages",
    tourPackagesList: (page: number = 1) => `/tour-packages/package/summary/?page=${page}`,
    tourPackageById: (id: string) => `/tour-packages/${id}`,

    destinations: "/destinations",
    destinationById: (id: string) => `/destinations/published/${id}`,
    destinationsList: (page: number = 1) => `/destinations/summary/list?page=${page}`,


    blogs: "/blogs",
    blogById: (id: string) => `/blogs/published/${id}`,
    blogList: (page: number = 1) => `/blogs/summary/list?page=${page}`,

    thingsToDo: "/things-to-do",
    thingToDoById: (id: string) => `/things-to-do/published/${id}`,
    thingsToDoList: (page: number = 1) => `/things-to-do/summary/list?page=${page}`,


    contactMessage: "/contact/message",

    createBooking: "/bookings",

    // Optional future endpoints
    // bookingInquiries: "/booking-inquiries",
    // contactMessages: "/contact-messages",
    // reviews: "/reviews",
} as const;
