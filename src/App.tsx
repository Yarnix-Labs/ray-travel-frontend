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

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AdminAuthProvider>
          <Routes>
            {/* PUBLIC ROUTES */}
            <Route path="/" element={<Index />} />
            <Route path="/tour-packages/:slug" element={<TourPackageDetail />} />
            <Route path="/things-to-do/:slug" element={<ThingToDoDetail />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPostDetail />} />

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

export default App;
