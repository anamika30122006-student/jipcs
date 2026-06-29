import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import QuickContactFAB from "./components/QuickContactFAB";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import GalleryPage from "./pages/GalleryPage";
import ContactPage from "./pages/ContactPage";

// Helper component to reset scroll on route transition
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative flex flex-col min-h-screen bg-white text-slate-900 font-sans overflow-hidden">
        {/* Global Grid */}
        <div
          className="fixed inset-0 pointer-events-none opacity-[0.03] z-0"
          style={{
            backgroundImage: `
                linear-gradient(to right, #071B34 1px, transparent 1px),
                linear-gradient(to bottom, #071B34 1px, transparent 1px)
              `,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Cyan Glow */}
        <div className="fixed top-0 left-0 w-[600px] h-[600px] bg-cyan-500/8 blur-[180px] rounded-full pointer-events-none z-0" />

        {/* Purple Glow */}
        <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-violet-500/8 blur-[180px] rounded-full pointer-events-none z-0" />
        <div className="relative z-10">
          <Navbar />

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services/:serviceId" element={<ServicesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              {/* Fallback Route */}
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
          <QuickContactFAB />
        </div>
      </div>
    </Router>
  );
}

export default App;
