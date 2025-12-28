import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import ContactCTA from "./components/ContactCTA";
import DepartmentsSection from "./components/DepartmentsSection";
import ProvidersSection from "./components/ProvidersSection";
import InfoStatesSection from "./components/InfoStatesSection";
import TestimonialsSection from "./components/TestimonialsSection";

import AboutPage from "./pages/AboutPage";
import Register from "./pages/auth/Register";
// import PatientDashboard from "./pages/dashboards/PatientDashboard";
// later:
// import ConsultantDashboard from "./pages/dashboards/ConsultantDashboard";
// import AdminDashboard from "./pages/dashboards/AdminDashboard";

function HomePage() {
  return (
    <>
      <Hero />
      <ContactCTA />
      <DepartmentsSection />
      <ProvidersSection />
      <InfoStatesSection />
      <TestimonialsSection />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-gray-900 relative">
        {/* 🔹 Top Bar */}
        <div className="bg-green-700 text-white text-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-2 text-xs sm:text-sm">
            <div className="flex items-center gap-6">
              <div className="hidden sm:flex">
                9470 Riverview, Zion 60099
              </div>
              <div className="hidden sm:flex">
                medicitus@mail.com
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span>+88 564 867 4687</span>

              {/* ✅ Correct SPA Navigation */}
              <Link
                to="/register"
                className="bg-red-500 px-3 py-1 rounded-md"
              >
                Get Appointment
              </Link>
            </div>
          </div>
        </div>

        <Header />

        {/* 🔹 Routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/register" element={<Register />} />
          {/* <Route
            path="/dashboard/patient"
            element={<PatientDashboard />}
          /> */}
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
