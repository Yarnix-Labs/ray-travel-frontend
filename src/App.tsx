import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import { AdminProviders } from "./admin/context/AdminProviders";
import ScrollToTop from "./components/ScrollToTop";
import PageLoader from "./components/PageLoader";
import { WhatsAppButton } from "./components/WhatsAppButton";

// Public pages — lazy-loaded for code splitting
const Index = lazy(() => import("./pages/Index"));
const TourPackages = lazy(() => import("./pages/TourPackages"));
const TourPackageDetail = lazy(() => import("./pages/TourPackageDetail"));
const ThingToDoDetail = lazy(() => import("./pages/ThingToDoDetail"));
const ThingsToDo = lazy(() => import("./pages/ThingsToDo"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPostDetail = lazy(() => import("./pages/BlogPostDetail"));
const Destinations = lazy(() => import("./pages/Destinations"));
const DestinationDetail = lazy(() => import("./pages/DestinationDetail"));
const BookingPage = lazy(() => import("./pages/BookingPage"));
const Gallery = lazy(() => import("./pages/Gallery"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Admin layout & pages — lazy-loaded
const AdminLayout = lazy(() => import("./admin/layouts/AdminLayout"));
const AdminLogin = lazy(() => import("./admin/pages/Login"));
const ResetPassword = lazy(() => import("./admin/pages/ResetPassword"));
const Dashboard = lazy(() => import("./admin/pages/Dashboard"));
const TourList = lazy(() => import("./admin/pages/tours/TourList"));
const TourForm = lazy(() => import("./admin/pages/tours/TourForm"));
const DestinationList = lazy(
  () => import("./admin/pages/destinations/DestinationList")
);
const DestinationForm = lazy(
  () => import("./admin/pages/destinations/DestinationForm")
);
const MediaLibrary = lazy(() => import("./admin/pages/MediaLibrary"));
const BlogPosts = lazy(() => import("./admin/pages/Blogs/BlogPosts"));
const BlogPostForm = lazy(() => import("./admin/pages/Blogs/BlogPostForm"));
const ThingsToDoList = lazy(
  () => import("./admin/pages/thingstodo/ThingsToDoList")
);
const ThingsToDoForm = lazy(
  () => import("./admin/pages/thingstodo/ThingsToDoForm")
);
const CustomerReviews = lazy(
  () => import("./admin/pages/CustomerReviews/CustomerReviews")
);
const CustomerReviewForm = lazy(
  () => import("./admin/pages/CustomerReviews/CustomerReviewForm")
);
const Profile = lazy(() => import("./admin/pages/Profile"));
const Settings = lazy(() => import("./admin/pages/Settings"));
const Notifications = lazy(() => import("./admin/pages/Notifications"));
const ContactMessages = lazy(
  () => import("./admin/pages/ContactMessages/ContactMessages")
);
const BookingInquiries = lazy(
  () => import("./admin/pages/BookingInquiries/BookingInquiries")
);
const EmailList = lazy(() => import("./admin/pages/EmailList")); // New page
const SupportDesk = lazy(() => import("./admin/pages/SupportDesk")); // Route not in use

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Redirect component for handling /admin/* on subdomain (e.g. admin.ravlankatravels.com)
const AdminRedirect = () => {
  const location = useLocation();
  const pathname = location.pathname.replace(/^\/admin/, "") || "/";
  // Preserve ?status=published (and other query params) so edit forms load the correct API
  return <Navigate to={{ pathname, search: location.search, hash: location.hash }} replace />;
};

const App = () => {
  const host = window.location.hostname;

  // Production: admin.domain.com → subdomain routing
  // Localhost: always show both (user at /, admin at /admin/*)
  const isAdminSubdomain = host.startsWith("admin.");
  const isLocalhost = host === "localhost" || host === "127.0.0.1";

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <AdminProviders>
            {!isAdminSubdomain && <WhatsAppButton />}
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* 🔐 ADMIN SUBDOMAIN ROUTES (production: admin.domain.com) */}
                {isAdminSubdomain && (
                  <>
                    <Route path="/login" element={<AdminLogin />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/admin/*" element={<AdminRedirect />} />

                    <Route path="/" element={<AdminLayout />}>
                      <Route index element={<Dashboard />} />

                      <Route path="tours" element={<TourList />} />
                      <Route path="tours/new" element={<TourForm />} />
                      <Route path="tours/:id" element={<TourForm />} />

                      <Route path="things-to-do" element={<ThingsToDoList />} />
                      <Route
                        path="things-to-do/new"
                        element={<ThingsToDoForm />}
                      />
                      <Route
                        path="things-to-do/:id"
                        element={<ThingsToDoForm />}
                      />
                      <Route
                        path="destinations"
                        element={<DestinationList />}
                      />
                      <Route
                        path="destinations/new"
                        element={<DestinationForm />}
                      />
                      <Route
                        path="destinations/:id"
                        element={<DestinationForm />}
                      />
                      <Route path="blog" element={<BlogPosts />} />
                      <Route path="blog/new" element={<BlogPostForm />} />
                      <Route path="blog/:id" element={<BlogPostForm />} />
                      <Route path="media" element={<MediaLibrary />} />
                      <Route path="reviews" element={<CustomerReviews />} />
                      <Route
                        path="reviews/new"
                        element={<CustomerReviewForm />}
                      />
                      <Route
                        path="reviews/:id"
                        element={<CustomerReviewForm />}
                      />
                      <Route path="messages" element={<ContactMessages />} />
                      <Route path="bookings" element={<BookingInquiries />} />
                      <Route path="email-list" element={<EmailList />} />
                      <Route path="support" element={<SupportDesk />} />
                      <Route path="profile" element={<Profile />} />
                      <Route path="settings" element={<Settings />} />
                      <Route path="notifications" element={<Notifications />} />
                    </Route>
                  </>
                )}

                {/* 🌍 MAIN DOMAIN + LOCALHOST */}
                {!isAdminSubdomain && (
                  <>
                    {/* User-facing routes */}
                    <Route path="/" element={<Index />} />
                    <Route path="/tour-packages" element={<TourPackages />} />
                    <Route path="/book/:slug" element={<BookingPage />} />
                    <Route path="/things-to-do" element={<ThingsToDo />} />
                    <Route path="/destinations" element={<Destinations />} />
                    <Route path="/destinations/:slug" element={<DestinationDetail />} />
                    <Route path="/tour-packages/:slug" element={<TourPackageDetail />} />
                    <Route path="/things-to-do/:slug" element={<ThingToDoDetail />} />

                    <Route
                      path="/destinations/:id"
                      element={<DestinationDetail />}
                    />
                    <Route
                      path="/tour-packages/:id"
                      element={<TourPackageDetail />}
                    />
                    <Route
                      path="/things-to-do/:id"
                      element={<ThingToDoDetail />}
                    />
                    <Route path="/about" element={<AboutUs />} />
                    <Route path="/contact" element={<ContactUs />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/blog/:slug" element={<BlogPostDetail />} />
                    <Route path="/gallery" element={<Gallery />} />

                    {/* 🔐 ADMIN PATH ROUTES (localhost: /admin/*) */}
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/admin" element={<AdminLayout />}>
                      <Route index element={<Dashboard />} />

                      <Route path="tours" element={<TourList />} />
                      <Route path="tours/new" element={<TourForm />} />
                      <Route path="tours/:id" element={<TourForm />} />

                      <Route path="things-to-do" element={<ThingsToDoList />} />
                      <Route
                        path="things-to-do/new"
                        element={<ThingsToDoForm />}
                      />
                      <Route
                        path="things-to-do/:id"
                        element={<ThingsToDoForm />}
                      />
                      <Route
                        path="destinations"
                        element={<DestinationList />}
                      />
                      <Route
                        path="destinations/new"
                        element={<DestinationForm />}
                      />
                      <Route
                        path="destinations/:id"
                        element={<DestinationForm />}
                      />
                      <Route path="blog" element={<BlogPosts />} />
                      <Route path="blog/new" element={<BlogPostForm />} />
                      <Route path="blog/:id" element={<BlogPostForm />} />
                      <Route path="media" element={<MediaLibrary />} />
                      <Route path="reviews" element={<CustomerReviews />} />
                      <Route
                        path="reviews/new"
                        element={<CustomerReviewForm />}
                      />
                      <Route
                        path="reviews/:id"
                        element={<CustomerReviewForm />}
                      />
                      <Route path="messages" element={<ContactMessages />} />
                      <Route path="bookings" element={<BookingInquiries />} />
                      <Route path="email-list" element={<EmailList />} />
                      <Route path="support" element={<SupportDesk />} />

                      <Route path="profile" element={<Profile />} />
                      <Route path="settings" element={<Settings />} />
                      <Route path="notifications" element={<Notifications />} />
                    </Route>

                    <Route path="*" element={<NotFound />} />
                  </>
                )}
              </Routes>
            </Suspense>
          </AdminProviders>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
