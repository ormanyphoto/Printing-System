import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Order from "./pages/Order";
import Login from "./pages/Login";
import AdminLayout from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminProductDetail from "./pages/admin/AdminProductDetail";
import AdminSizes from "./pages/admin/AdminSizes";
import AdminShipping from "./pages/admin/AdminShipping";
import AdminFrameStyles from "./pages/admin/AdminFrameStyles";
import AdminFrameColors from "./pages/admin/AdminFrameColors";
import AdminGlazing from "./pages/admin/AdminGlazing";
import AdminSubframes from "./pages/admin/AdminSubframes";
import AdminFrameWidths from "./pages/admin/AdminFrameWidths";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminIntegrations from "./pages/admin/AdminIntegrations";
import AdminTooltips from "./pages/admin/AdminTooltips";
import NotFound from "./pages/NotFound";
import { Navigate } from "react-router-dom";
import "./i18n";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/order" replace />} />
          <Route path="/order" element={<Order />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="product/:slug" element={<AdminProductDetail />} />
            <Route path="sizes" element={<AdminSizes />} />
            <Route path="shipping" element={<AdminShipping />} />
            <Route path="frame-styles" element={<AdminFrameStyles />} />
            <Route path="frame-colors" element={<AdminFrameColors />} />
            <Route path="glazing" element={<AdminGlazing />} />
            <Route path="subframes" element={<AdminSubframes />} />
            <Route path="frame-widths" element={<AdminFrameWidths />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="integrations" element={<AdminIntegrations />} />
            <Route path="tooltips" element={<AdminTooltips />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
