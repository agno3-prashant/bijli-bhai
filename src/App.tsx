import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Confirmation from "./pages/Confirmation";
import Review from "./pages/Review";
import Reviews from "./pages/Reviews";
import DiwaliLighting from "./pages/DiwaliLighting";
import ElectricianLogin from "./pages/electrician/Login";
import ElectricianApply from "./pages/electrician/Apply";
import ElectricianDashboard from "./pages/electrician/Dashboard";
import ElectricianProfile from "./pages/electrician/Profile";
import AdminHome from "./pages/admin/AdminHome";
import AdminLogin from "./pages/admin/Login";
import CustomerLogin from "./pages/account/Login";
import CustomerHome from "./pages/account/Home";
import Book from "./pages/book/Book";
import BookingStatus from "./pages/book/BookingStatus";
import ElectricianJob from "./pages/electrician/Job";
import NotFound from "./pages/NotFound";
import { SeoLanding } from "./pages/SeoLanding";
import { ScrollToTop } from "./components/layout/ScrollToTop";
import { AuthProvider } from "./lib/auth";
import { SEO_PAGES } from "./data/seoPages";

const queryClient = new QueryClient();

const routerBasename =
  import.meta.env.BASE_URL === "/"
    ? undefined
    : import.meta.env.BASE_URL.replace(/\/$/, "");

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={routerBasename}>
        <AuthProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          {SEO_PAGES.map((page) => (
            <Route
              key={page.path}
              path={page.path}
              element={<SeoLanding page={page} />}
            />
          ))}
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/thank-you" element={<Confirmation />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/review" element={<Review />} />
          <Route path="/diwali-lighting" element={<DiwaliLighting />} />
          <Route path="/book" element={<Book />} />
          <Route path="/booking/:reference" element={<BookingStatus />} />
          <Route path="/account/login" element={<CustomerLogin />} />
          <Route path="/account" element={<CustomerHome />} />
          <Route path="/electrician/login" element={<ElectricianLogin />} />
          <Route path="/electrician/apply" element={<ElectricianApply />} />
          <Route path="/electrician/profile" element={<ElectricianProfile />} />
          <Route path="/electrician/job/:reference" element={<ElectricianJob />} />
          <Route path="/electrician" element={<ElectricianDashboard />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminHome />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
