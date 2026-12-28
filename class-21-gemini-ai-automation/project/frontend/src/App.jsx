import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ClientsCRM from "./pages/ClientsCRM";
import Invoices from "./pages/Invoices";

export default function App() {
  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clients"
          element={
            <ProtectedRoute>
              <ClientsCRM />
            </ProtectedRoute>
          }
        />
        <Route
          path="/invoices"
          element={
            <ProtectedRoute allowedRoles={["admin", "agency_owner"]}>
              <Invoices />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<p className="p-10 text-center">This page arrives in a later class.</p>} />
      </Routes>
    </div>
  );
}
