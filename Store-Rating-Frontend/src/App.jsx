import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./auth/AuthProvider.jsx";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import DashboardPage from "./components/normalUser/DashboardPage";
import StoreRatingsPage from "./pages/StoreRatingsPage";
import BrowseStoresPage from "./pages/BrowseStoresPage";
import StoreDetailPage from "./pages/StoreDetailPage";
import UpdatePasswordPage from "./pages/UpdatePasswordPage.jsx";
import AdminDashboard from "./components/admin/AdminDashboard";
import StoreOwnerDashboard from "./components/storeOwner/StoreOwnerDashboard";
import Navbar from "./components/common/Navbar";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

const AppRoutes = () => {
  const { isLoggedIn, user } = useAuth();

  const getRedirectPath = () => {
    const role = user?.role?.toString().toLowerCase(); 
    if (role === "admin") return "/admin/dashboard";
    if (role === "store owner") return "/store-owner/dashboard";
    if (role === "normal user") return "/dashboard";
    return "/";
  };

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/login"
        element={!isLoggedIn ? <Login /> : <Navigate to={getRedirectPath()} replace />}
      />
      <Route
        path="/register"
        element={!isLoggedIn ? <Register /> : <Navigate to={getRedirectPath()} replace />}
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={["normal user"]}>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/store-owner/dashboard"
        element={
          <ProtectedRoute allowedRoles={["store owner"]}>
            <StoreOwnerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/store-ratings"
        element={
          <ProtectedRoute allowedRoles={["admin", "normal user"]}>
            <StoreRatingsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/browse-stores"
        element={
          <ProtectedRoute allowedRoles={["admin", "normal user", "store owner"]}>
            <BrowseStoresPage key={user?.user_id || user?.id} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/stores/:id"
        element={
          <ProtectedRoute allowedRoles={["admin", "normal user", "store owner"]}>
            <StoreDetailPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute allowedRoles={["admin", "normal user", "store owner"]}>
            <UpdatePasswordPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <main className="bg-gray-100 min-h-screen">
          <AppRoutes />
        </main>
      </Router>
    </AuthProvider>
  );
};

export default App;
