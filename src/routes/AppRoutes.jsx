import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Dashboard from "../pages/Dashboard";
import Products from "../pages/Products";
import AddProduct from "../pages/AddProduct";
import EditProduct from "../pages/EditProduct";
import Orders from "../pages/Orders";
import Customers from "../pages/Customers";
import Profile from "../pages/Profile";
import SellerDocuments from "../pages/SellerDocuments";
import SellerPendingApproval from "../pages/SellerPendingApproval";

// Auth Pages
import Login from "../auth/Login";
import Register from "../auth/Register";

// Layout & Protected Route
import SellerLayout from "../components/layout/SellerLayout";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= AUTH ROUTES ================= */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Register />} />

        {/* ✅ Seller Documents Page (After Register) */}
        <Route path="/seller/documents" element={<SellerDocuments />} />
        <Route path="/seller/pending" element={<SellerPendingApproval />} />

        {/* ================= PROTECTED SELLER PANEL ================= */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <SellerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="products/add" element={<AddProduct />} />
          <Route path="products/edit" element={<EditProduct />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="profile" element={<Profile />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
