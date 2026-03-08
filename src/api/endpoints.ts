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
  authMe: "/auth/me",
  authUpdateProfile: "/auth/profile/update",

  companyDetails: "/company/details",

  companySocialMediaCreate: "/company/details/social-media",
  companySocialMediaList: "/company/details/social-media",
  companySocialMediaById: (id: number | string) =>`/company/details/social-media/${id}`,
 

  storageUploadProfile: "/storage/upload/profile",
  storageUploadImage: "/storage/upload/image",
  storageUploadAsset: "/storage/upload/asset",


  // Notifications
notificationsList: "/notifications",
notificationsFavorites: "/notifications/favorites",
notificationFavorite: (id: number | string) =>`/notifications/favorite/${id}`,
notificationUnfavorite: (id: number | string) =>`/notifications/unfavorite/${id}`,
notificationReadAll: "/notifications/read/all",
notificationRead: (id: number | string) =>`/notifications/read/${id}`,


  tourPackages: "/tour-packages",
  tours: "/tour-packages",
  tourPackagesUpdate: (id: string | number) => `/tour-packages/${id}`,
  tourPackagesStatus: (id: string | number) => `/tour-packages/status/${id}`,
  tourPackagesDelete: (id: string | number) => `/tour-packages/${id}`,
  tourPackagesPublishedList: "/tour-packages",
  tourPackagesDraftsList: "/tour-packages/drafts",
  tourPackagesPublishedById: (id: string | number) => `/tour-packages/${id}`,
  tourPackagesDraftById: (id: string | number) => `/tour-packages/drafts/${id}`,
  tourBySlug: (slug: string) => `/tour-packages/by-slug/${slug}`,
  tourById: (id: string) => `/tour-packages/${id}`,

  destinations: "/destinations",
  destinationsCreate: "/destinations/create",
  destinationsUpdate: (id: string | number) => `/destinations/update/${id}`,
  destinationsStatus: (id: string | number) => `/destinations/status/${id}`,
  destinationsDelete: (id: string | number) => `/destinations/delete/${id}`,
  destinationsPublishedList: "/destinations/published/list",
  destinationsDraftsList: "/destinations/drafts/list",
  destinationsPublishedById: (id: string | number) =>
    `/destinations/published/${id}`,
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
  blogsCreate: "/blogs/create",
  blogsUpdate: (id: string | number) => `/blogs/update/${id}`,
  blogsStatus: (id: string | number) => `/blogs/status/${id}`,
  blogsDelete: (id: string | number) => `/blogs/delete/${id}`,
  blogsStats: "/blogs/stats",
  blogsPublishedList: "/blogs/published/list",
  blogsDraftsList: "/blogs/drafts/list",
  blogsPublishedById: (id: string | number) => `/blogs/published/${id}`,
  blogsDraftById: (id: string | number) => `/blogs/drafts/${id}`,
  blogBySlug: (slug: string) => `/blogs/by-slug/${slug}`,
  blogById: (id: string) => `/blogs/${id}`,

  thingsToDo: "/things-to-do",
  thingsToDoCreate: "/things-to-do/create",
  thingsToDoUpdate: (id: string | number) => `/things-to-do/update/${id}`,
  thingsToDoStatus: (id: string | number) => `/things-to-do/status/${id}`,
  thingsToDoDelete: (id: string | number) => `/things-to-do/delete/${id}`,
  thingsToDoPublishedList: "/things-to-do/published/list",
  thingsToDoDraftsList: "/things-to-do/drafts/list",
  thingsToDoPublishedById: (id: string | number) =>
    `/things-to-do/published/${id}`,
  thingsToDoDraftById: (id: string | number) => `/things-to-do/drafts/${id}`,
  thingToDoBySlug: (slug: string) => `/things-to-do/by-slug/${slug}`,
  thingToDoById: (id: string) => `/things-to-do/${id}`,

  reviews: "/reviews",
  reviewsAdminList: "/reviews/admin/list",
  reviewsAdminFilter: "/reviews/admin/filter",
  reviewsById: (id: string | number) => `/reviews/admin/${id}`,
  reviewsByIdUpdate: (id: string | number) => `/reviews/${id}`,
  reviewsStatus: (id: string | number) => `/reviews/status/${id}`,
  
  bookings: "/bookings",
  bookingsById: (id: string | number) => `/bookings/${id}`,

  bookingsFilter: "/bookings/filter",
  bookingsUpdateAdminNote: (id: string | number) =>`/bookings/admin-note/${id}`,
  bookingsUpdateStatus: (id: string | number) => `/bookings/status/${id}`,
  bookingsDelete: (id: string | number) => `/bookings/${id}`,

  contactMessagesList: "/contact/message/list",

  contactMessageById: (id: string | number) => `/contact/message/${id}`,
  contactMessagesFilter: "/contact/message/filter",
  contactMessageUpdateStatus: (id: string | number) => `/contact/status/${id}`,
  contactMessageUpdateAdminNote: (id: string | number) =>`/contact/admin/note/${id}`,
  contactMessageDelete: (id: string | number) =>`/contact/message/delete/${id}`,

  contactSupport: "/contact/support",
  contactSubscribers: "/contact/subscribers",

  // Dashboard
  dashboardAnalytics: "/dashboard/analytics",
  dashboardStats: "/dashboard/stats",
  GoogleAnalytics: "/dashboard/overview",



 
    tourPackagesList: (page: number = 1) => `/tour-packages/package/summary/?page=${page}`,
    tourPackageBySlugClient: (slug: string) => `/tour-packages/${slug}`,

    destinationsList: (page: number = 1) => `/destinations/summary/list?page=${page}`,
    destinationBySlugClient: (slug: string) => `/destinations/published/${slug}`,
    // destinationById: (id: string) => `/destinations/published/${id}`,


   
    blogBySlugClient: (slug: string) => `/blogs/published/${slug}`,
    blogList: (page: number = 1) => `/blogs/summary/list?page=${page}`,

 
    thingToDoBySlugClient: (slug: string) => `/things-to-do/published/${slug}`,

    thingsToDoList: (page: number = 1) => `/things-to-do/summary/list?page=${page}`,
  

    contactMessage: "/contact/message",
    contactSubscribe: "/contact/subscribe",

    createBooking: "/bookings",

    galleryList: (page: number = 1) => `/gallery/?page=${page}`,

    reviewsList: (page: number = 1) => `/reviews?page=${page}`,

    // Optional future endpoints
    // bookingInquiries: "/booking-inquiries",
    // contactMessages: "/contact-messages",
    // reviews: "/reviews",

} as const;
