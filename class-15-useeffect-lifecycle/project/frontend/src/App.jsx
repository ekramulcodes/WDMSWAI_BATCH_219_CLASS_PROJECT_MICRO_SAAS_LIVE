// Starter routes so every page can be opened. Routing is explained in Class 16.
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ClientsCRM from "./pages/ClientsCRM";

export default function App() {
  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/clients" element={<ClientsCRM />} />
      </Routes>
    </div>
  );
}
