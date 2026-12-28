import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { useAuth } from "./context/AuthContext";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ClientsCRM from "./pages/ClientsCRM";

export default function App() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={user ? <Dashboard /> : <Login />} />
        <Route path="/clients" element={user ? <ClientsCRM /> : <Login />} />
        <Route path="*" element={<p className="p-10 text-center">This page arrives in a later class.</p>} />
      </Routes>
    </div>
  );
}
