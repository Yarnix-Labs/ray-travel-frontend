import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import TourPackageDetail from "./pages/TourPackageDetail";
import ThingToDoDetail from "./pages/ThingToDoDetail";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import Blog from "./pages/Blog";
import BlogPostDetail from "./pages/BlogPostDetail";
import Destinations from "./pages/Destinations";
import DestinationDetail from "./pages/DestinationDetail";
import ThingsToDo from "./pages/ThingsToDo";
import BookingPage from "./pages/BookingPage";
import NotFound from "./pages/NotFound";

import { AdminAuthProvider } from "./admin/context/AdminAuth";
import AdminLayout from "./admin/layouts/AdminLayout";
import AdminLogin from "./admin/pages/Login";
import Dashboard from "./admin/pages/Dashboard";
import TourList from "./admin/pages/tours/TourList";
import TourForm from "./admin/pages/tours/TourForm";
import DestinationList from "./admin/pages/destinations/DestinationList";
import DestinationForm from "./admin/pages/destinations/DestinationForm";
import MediaLibrary from "./admin/pages/MediaLibrary";
import TourPackages from "./pages/TourPackages";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <AdminAuthProvider>
          <Routes>
            {/* PUBLIC ROUTES */}
            <Route path="/" element={<Index />} />
            <Route path="/tour-packages" element={<TourPackages />} />
            <Route path="/tour-packages/:slug" element={<TourPackageDetail />} />
            <Route path="/book/:slug" element={<BookingPage />} />
            <Route path="/things-to-do" element={<ThingsToDo />} />
            <Route path="/things-to-do/:slug" element={<ThingToDoDetail />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPostDetail />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:slug" element={<DestinationDetail />} />

            {/* ADMIN ROUTES */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />

              <Route path="tours" element={<TourList />} />
              <Route path="tours/new" element={<TourForm />} />
              <Route path="tours/:id" element={<TourForm />} />

              {/* Placeholders for future routes */}
              <Route path="things-to-do" element={<div>Things To Do</div>} />
              <Route path="destinations" element={<DestinationList />} />
              <Route path="destinations/new" element={<DestinationForm />} />
              <Route path="destinations/:id" element={<DestinationForm />} />
              <Route path="blog" element={<div>Blog Posts</div>} />
              <Route path="media" element={<MediaLibrary />} />
            </Route>
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* CATCH ALL */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AdminAuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);
import BlogPosts from "./admin/pages/Blogs/BlogPosts";
import BlogPostForm from "./admin/pages/Blogs/BlogPostForm";
import ThingsToDoList from "./admin/pages/thingstodo/ThingsToDoList";
import ThingsToDoForm from "./admin/pages/thingstodo/ThingsToDoForm";
import CustomerReviews from "./admin/pages/CustomerReviews/CustomerReviews";
import CustomerReviewForm from "./admin/pages/CustomerReviews/CustomerReviewForm";
import Profile from "./admin/pages/Profile";
import Settings from "./admin/pages/Settings";
import Notifications from "./admin/pages/Notifications";
import ContactMessages from "./admin/pages/ContactMessages/ContactMessages";
import BookingInquiries from "./admin/pages/BookingInquiries/BookingInquiries";
import SupportDesk from "./admin/pages/SupportDesk";

const queryClient = new QueryClient();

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
          <AdminAuthProvider>
            <Routes>

              {/* 🔐 ADMIN SUBDOMAIN ROUTES (production: admin.domain.com) */}
              {isAdminSubdomain && (
                <>
                  <Route path="/login" element={<AdminLogin />} />

                  <Route path="/*" element={<AdminLayout />}>
                    <Route index element={<Dashboard />} />

                    <Route path="tours" element={<TourList />} />
                    <Route path="tours/new" element={<TourForm />} />
                    <Route path="tours/:id" element={<TourForm />} />

                    <Route path="things-to-do" element={<ThingsToDoList />} />
                    <Route path="things-to-do/new" element={<ThingsToDoForm />} />
                    <Route path="things-to-do/:id" element={<ThingsToDoForm />} />
                    <Route path="destinations" element={<DestinationList />} />
                    <Route path="destinations/new" element={<DestinationForm />} />
                    <Route path="destinations/:id" element={<DestinationForm />} />
                    <Route path="blog" element={<BlogPosts />} />
                    <Route path="blog/new" element={<BlogPostForm />} />
                    <Route path="blog/:id" element={<BlogPostForm />} />
                    <Route path="media" element={<MediaLibrary />} />
                    <Route path="reviews" element={<CustomerReviews />} />
                    <Route path="reviews/new" element={<CustomerReviewForm />} />
                    <Route path="reviews/:id" element={<CustomerReviewForm />} />
                    <Route path="messages" element={<ContactMessages />} />
                    <Route path="bookings" element={<BookingInquiries />} />
                    <Route path="support" element={<SupportDesk />} />
                  </Route>
                </>
              )}

              {/* 🌍 MAIN DOMAIN + LOCALHOST */}
              {!isAdminSubdomain && (
                <>
                  {/* User-facing routes */}
                  <Route path="/" element={<Index />} />
                  <Route path="/tour-packages/:slug" element={<TourPackageDetail />} />
                  <Route path="/things-to-do/:slug" element={<ThingToDoDetail />} />
                  <Route path="/about" element={<AboutUs />} />
                  <Route path="/contact" element={<ContactUs />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:slug" element={<BlogPostDetail />} />

                  {/* 🔐 ADMIN PATH ROUTES (localhost: /admin/*) */}
                  <Route path="/admin/login" element={<AdminLogin />} />
                  <Route path="/admin/*" element={<AdminLayout />}>
                    <Route index element={<Dashboard />} />

                    <Route path="tours" element={<TourList />} />
                    <Route path="tours/new" element={<TourForm />} />
                    <Route path="tours/:id" element={<TourForm />} />

                    <Route path="things-to-do" element={<ThingsToDoList />} />
                    <Route path="things-to-do/new" element={<ThingsToDoForm />} />
                    <Route path="things-to-do/:id" element={<ThingsToDoForm />} />
                    <Route path="destinations" element={<DestinationList />} />
                    <Route path="destinations/new" element={<DestinationForm />} />
                    <Route path="destinations/:id" element={<DestinationForm />} />
                    <Route path="blog" element={<BlogPosts />} />
                    <Route path="blog/new" element={<BlogPostForm />} />
                    <Route path="blog/:id" element={<BlogPostForm />} />
                    <Route path="media" element={<MediaLibrary />} />
                    <Route path="reviews" element={<CustomerReviews />} />
                    <Route path="reviews/new" element={<CustomerReviewForm />} />
                    <Route path="reviews/new" element={<CustomerReviewForm />} />
                    <Route path="reviews/:id" element={<CustomerReviewForm />} />
                    <Route path="messages" element={<ContactMessages />} />
                    <Route path="bookings" element={<BookingInquiries />} />
                    <Route path="support" element={<SupportDesk />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="notifications" element={<Notifications />} />
                  </Route>

                  <Route path="*" element={<NotFound />} />
                </>
              )}

            </Routes>
          </AdminAuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
