/**
 * Central API endpoint paths (no leading slash).
 * Used by both admin and public services for consistency.
 */
export const ENDPOINTS = {
    authLogin: "/auth/login",
    authRefresh: "/auth/refresh",
    authLogout: "/auth/logout",
    authForgotPassword: "/auth/forgot/password",
    authResetPassword: "/auth/reset/password",
    authChangePassword: "/auth/change/password",
    storageUploadImage: "/storage/upload/image",
    storageUploadAsset: "/storage/upload/asset",
    tourPackages: "/tour-packages",

    tours: "/tour-packages",
    tourBySlug: (slug: string) => `/tour-packages/by-slug/${slug}`,
    tourById: (id: string) => `/tour-packages/${id}`,

    destinations: "/destinations",
    destinationsCreate: "/destinations/create",
    destinationsUpdate: (id: string | number) => `/destinations/update/${id}`,
    destinationsStatus: (id: string | number) => `/destinations/status/${id}`,
    destinationsDelete: (id: string | number) => `/destinations/delete/${id}`,
    destinationsPublishedList: "/destinations/published/list",
    destinationsDraftsList: "/destinations/drafts/list",
    destinationsPublishedById: (id: string | number) => `/destinations/published/${id}`,
    destinationsDraftById: (id: string | number) => `/destinations/drafts/${id}`,
    destinationBySlug: (slug: string) => `/destinations/by-slug/${slug}`,
    destinationById: (id: string) => `/destinations/${id}`,
    galleryCreate: "/gallery/create",
    galleryGetAll: "/gallery",
    galleryUpdate: (id: string | number) => `/gallery/update/${id}`,
    galleryStatus: (id: string | number) => `/gallery/status/${id}`,
    galleryDelete: (id: string | number) => `/gallery/delete/${id}`,
    galleryGetById: (id: string | number) => `/gallery/${id}`,
    galleryGetInactive: "/gallery/inactive",
    galleryGetInactiveById: (id: string | number) => `/gallery/inactive/${id}`,

    blogs: "/blogs",
    blogBySlug: (slug: string) => `/blogs/by-slug/${slug}`,
    blogById: (id: string) => `/blogs/${id}`,

    thingsToDo: "/things-to-do",
    thingsToDoCreate: "/things-to-do/create",
    thingsToDoUpdate: (id: string | number) => `/things-to-do/update/${id}`,
    thingsToDoStatus: (id: string | number) => `/things-to-do/status/${id}`,
    thingsToDoDelete: (id: string | number) => `/things-to-do/delete/${id}`,
    thingsToDoPublishedList: "/things-to-do/published/list",
    thingsToDoDraftsList: "/things-to-do/drafts/list",
    thingsToDoPublishedById: (id: string | number) => `/things-to-do/published/${id}`,
    thingsToDoDraftById: (id: string | number) => `/things-to-do/drafts/${id}`,
    thingToDoBySlug: (slug: string) => `/things-to-do/by-slug/${slug}`,
    thingToDoById: (id: string) => `/things-to-do/${id}`,

    // Optional future endpoints
    // bookingInquiries: "/booking-inquiries",
    // contactMessages: "/contact-messages",
    // reviews: "/reviews",
} as const;
