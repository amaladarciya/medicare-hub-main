import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { PharmacyChatbot } from "@/components/chat/PharmacyChatbot";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import MedicinesList from "./pages/medicines/MedicinesList";
import AddMedicine from "./pages/medicines/AddMedicine";
import MedicineDetails from "./pages/medicines/MedicineDetails";
import CustomerHome from "./pages/customer/CustomerHome";
import Cart from "./pages/customer/Cart";
import Checkout from "./pages/customer/Checkout";
import MyOrders from "./pages/customer/MyOrders";
import UploadPrescription from "./pages/customer/UploadPrescription";
import OrdersList from "./pages/orders/OrdersList";
import LowStock from "./pages/alerts/LowStock";
import ExpiryAlerts from "./pages/alerts/ExpiryAlerts";
import UsersList from "./pages/users/UsersList";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Help from "./pages/Help";
import About from "./pages/About";
import Contact from "./pages/Contact";

const queryClient = new QueryClient();

// Protected Route Component
function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: string[] }) {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse-soft text-primary text-xl">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === 'customer' ? '/home' : '/dashboard'} replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Index />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      
      {/* Protected Routes - All Authenticated Users */}
      <Route path="/medicines" element={<ProtectedRoute><MedicinesList /></ProtectedRoute>} />
      <Route path="/medicines/:id" element={<ProtectedRoute><MedicineDetails /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      <Route path="/help" element={<ProtectedRoute><Help /></ProtectedRoute>} />
      <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
      <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
      
      {/* Admin & Pharmacist Routes */}
      <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['admin', 'pharmacist']}><Dashboard /></ProtectedRoute>} />
      <Route path="/medicines/add" element={<ProtectedRoute allowedRoles={['admin', 'pharmacist']}><AddMedicine /></ProtectedRoute>} />
      <Route path="/medicines/edit/:id" element={<ProtectedRoute allowedRoles={['admin', 'pharmacist']}><AddMedicine /></ProtectedRoute>} />
      <Route path="/orders" element={<ProtectedRoute allowedRoles={['admin', 'pharmacist']}><OrdersList /></ProtectedRoute>} />
      <Route path="/low-stock" element={<ProtectedRoute allowedRoles={['admin', 'pharmacist']}><LowStock /></ProtectedRoute>} />
      <Route path="/expiry-alerts" element={<ProtectedRoute allowedRoles={['admin', 'pharmacist']}><ExpiryAlerts /></ProtectedRoute>} />
      
      {/* Admin Only Routes */}
      <Route path="/users" element={<ProtectedRoute allowedRoles={['admin']}><UsersList /></ProtectedRoute>} />
      
      {/* Customer Routes */}
      <Route path="/home" element={<ProtectedRoute allowedRoles={['customer']}><CustomerHome /></ProtectedRoute>} />
      <Route path="/cart" element={<ProtectedRoute allowedRoles={['customer']}><Cart /></ProtectedRoute>} />
      <Route path="/checkout" element={<ProtectedRoute allowedRoles={['customer']}><Checkout /></ProtectedRoute>} />
      <Route path="/my-orders" element={<ProtectedRoute allowedRoles={['customer']}><MyOrders /></ProtectedRoute>} />
      <Route path="/upload-prescription" element={<ProtectedRoute allowedRoles={['customer']}><UploadPrescription /></ProtectedRoute>} />
      
      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <CartProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppRoutes />
            <PharmacyChatbot />
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
