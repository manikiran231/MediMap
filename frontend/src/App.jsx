import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import PharmacyProfile from "./pages/PharmacyProfile";
import OwnerDashboard from "./pages/OwnerDashboard";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import MediBot from "./components/MediBot";
import OwnerLogin from "./pages/OwnerLogin";
import OwnerRegister from "./pages/OwnerRegister";
import ForgotPassword from "./pages/ForgotPassword";
import Terms from "./pages/Terms";
import "./App.css";

function App() {
  const [isBotOpen, setIsBotOpen] = useState(false);
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pharmacy/:placeId" element={<PharmacyProfile />} />
          <Route path="/owner-dashboard" element={<OwnerDashboard />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/owner-login" element={<OwnerLogin />} />
          <Route path="/owner-register" element={<OwnerRegister />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/terms" element={<Terms />} />
        </Routes>
        <div
          className="floating-bot-btn"
          onClick={() => setIsBotOpen(true)}
        >
          🤖
        </div>
        <MediBot
          isOpen={isBotOpen}
          onClose={() => setIsBotOpen(false)}
        />
      </div>
    </Router>
  );
}
export default App;
