import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Cable, Zap, Lightbulb, Compass, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { servicesData } from "../data/servicesData";
import { fadeIn, staggerContainer } from "../animations/variants";

export const ServicesPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(null);

  // Find current service
  const currentService = servicesData.find((s) => s.id === serviceId) || servicesData[0];

  useEffect(() => {
    // If route doesn't match any service, push back to first
    if (serviceId && !servicesData.find((s) => s.id === serviceId)) {
      navigate(`/services/${servicesData[0].id}`, { replace: true });
    }
  }, [serviceId, navigate]);

  const icons = {
    "transmission-line": Cable,
    "power-sector": Zap,
    "rural-electrification-sector": Lightbulb
  };

  const serviceColors = {
    "transmission-line": {
      accent: "#7C3AED",
      text: "text-[#7C3AED]",
      bg: "bg-[#7C3AED]/10",
      border: "border-[#7C3AED]/20",
      tabActive: "bg-[#7C3AED] border-[#7C3AED] text-white shadow-lg shadow-[#7C3AED]/25",
      glowBg: "bg-[#7C3AED]/5"
    },
    "power-sector": {
      accent: "#00E5FF",
      text: "text-[#00E5FF]",
      bg: "bg-[#00E5FF]/10",
      border: "border-[#00E5FF]/20",
      tabActive: "bg-[#071B34] border-[#071B34] text-[#00E5FF] shadow-lg shadow-[#071B34]/25",
      glowBg: "bg-[#00E5FF]/5"
    },
    "rural-electrification-sector": {
      accent: "#F59E0B",
      text: "text-[#F59E0B]",
      bg: "bg-[#F59E0B]/10",
      border: "border-[#F59E0B]/20",
      tabActive: "bg-[#F59E0B] border-[#F59E0B] text-white shadow-lg shadow-[#F59E0B]/25",
      glowBg: "bg-[#F59E0B]/5"
    }
  };

  const serviceImages = {
    "transmission-line": "/transmission_line_bg.png",
    "power-sector": "/power_sector_bg.png",
    "rural-electrification-sector": "/rural_electrification_bg.png"
  };

  const ServiceIcon = icons[currentService.id] || Zap;
  const activeTheme = serviceColors[currentService.id] || serviceColors["transmission-line"];

  return (
    <div className="pt-24 space-y-0 bg-white text-slate-900 min-h-screen">
      
      {/* Top Tabs Selector */}
      <section className="bg-white/90 border-b border-gray-100 py-4 sticky top-16 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center flex-wrap gap-3">
          {servicesData.map((service) => {
            const TabIcon = icons[service.id] || Zap;
            const isSelected = service.id === currentService.id;
            const theme = serviceColors[service.id] || serviceColors["transmission-line"];
            return (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                  isSelected
                    ? `${theme.tabActive}`
                    : "bg-slate-50 border-slate-200/60 text-black hover:text-[#071B34] hover:bg-slate-100 font-semibold"
                }`}
              >
                <TabIcon size={16} />
                <span>{service.title}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Service Hero Info (Dark Brand Section) */}
      <section className="relative py-16 lg:py-20 overflow-hidden bg-[#071B34] text-white border-b border-[#0B2348]">
        <div className={`absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none opacity-45 ${activeTheme.glowBg}`} />
        <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-violet-600/5 blur-[150px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content */}
            <motion.div
              key={`text-${currentService.id}`}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="lg:col-span-7 space-y-6 text-left"
            >
              <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-widest shadow-sm ${activeTheme.bg} ${activeTheme.border} ${activeTheme.text}`}>
                <ServiceIcon size={14} className="animate-pulse" />
                <span>{currentService.title} Division</span>
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight font-display">
                {currentService.title} Sector
              </h1>

              <p className="text-white text-base sm:text-lg leading-relaxed font-sans">
                {currentService.description}
              </p>

              {/* Statistics / Value indicators */}
              <div className="pt-6 border-t border-slate-800 flex flex-wrap gap-8">
                <div>
                  <h4 className="text-2xl font-extrabold text-white">100%</h4>
                  <p className="text-[10px] text-white mt-1 uppercase tracking-wider font-extrabold">Quality Assured</p>
                </div>
                <div>
                  <h4 className="text-2xl font-extrabold text-white">ISO</h4>
                  <p className="text-[10px] text-white mt-1 uppercase tracking-wider font-extrabold">Certified Quality</p>
                </div>
                <div>
                  <h4 className="text-2xl font-extrabold text-white">Statewide</h4>
                  <p className="text-[10px] text-white mt-1 uppercase tracking-wider font-extrabold">Project Delivery</p>
                </div>
              </div>
            </motion.div>

            {/* Right Showcase Image */}
            <motion.div
              key={`image-${currentService.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
              className="lg:col-span-5 relative"
            >
              {/* Accent border glow */}
              <div className={`absolute -inset-1.5 rounded-[30px] opacity-20 blur-lg transition-all duration-500 ${activeTheme.bg}`} />
              
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900 group">
                <img
                  src={serviceImages[currentService.id]}
                  alt={`${currentService.title} infrastructure`}
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                
                {/* Floating caption card */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md rounded-2xl p-4 border border-slate-800/80 shadow-lg text-left">
                  <p className="text-xs font-bold text-white tracking-tight">Jharkhand Grid Advisory</p>
                  <p className="text-[10px] text-white mt-0.5 leading-relaxed font-sans font-medium">
                    Ensuring state-of-the-art parameters in compliance with state electricity codes.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Sub-Items Activity List (Light Section) */}
      <section className="py-20 bg-gray-50/60 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left mb-12 max-w-xl">
            <span className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest bg-white ${activeTheme.border} ${activeTheme.text}`}>
              Operations
            </span>
            <h2 className="text-3xl font-extrabold text-[#071B34] mt-4 mb-2">Scope of Operations</h2>
            <p className="text-black text-sm font-bold">
              Explore the critical services we deliver within the {currentService.title} division.
            </p>
          </div>

          <motion.div
            key={currentService.id}
            variants={staggerContainer(0.1, 0.05)}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {currentService.items.map((item, idx) => {
              const isHovered = hoveredCard === idx;
              return (
                <motion.div
                  key={idx}
                  variants={fadeIn("up", idx * 0.08)}
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                  whileHover={{ y: -8, scale: 1.015 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative overflow-hidden bg-white p-7 rounded-[24px] border border-gray-150 shadow-[0_10px_35px_rgba(7,27,52,0.02)] flex flex-col justify-between h-full group transition-all duration-300"
                  style={{
                    borderColor: isHovered ? activeTheme.accent : "rgba(229, 231, 235, 0.5)",
                    boxShadow: isHovered 
                      ? `0 20px 40px -15px ${activeTheme.accent}30` 
                      : "0 10px 35px rgba(7,27,52,0.02)"
                  }}
                >
                  {/* Background Accent Glow */}
                  <div 
                    className="absolute -top-12 -right-12 w-28 h-28 rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" 
                    style={{ backgroundColor: activeTheme.accent }}
                  />
                  
                  <div className="space-y-5">
                    {/* Top Badges Row */}
                    <div className="flex items-center justify-between">
                      {/* Circular Tech Icon Wrapper */}
                      <motion.div 
                        animate={{ rotate: isHovered ? 360 : 0 }}
                        transition={{ type: "spring", stiffness: 100, damping: 10 }}
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300`}
                        style={{ 
                          backgroundColor: isHovered ? activeTheme.accent : `${activeTheme.accent}15`,
                          color: isHovered ? "#FFF" : activeTheme.accent
                        }}
                      >
                        <CheckCircle2 size={20} />
                      </motion.div>
                      
                      {/* Tech card index number */}
                      <span 
                        className="text-[32px] font-black tracking-tighter transition-colors duration-300 select-none"
                        style={{ 
                          color: isHovered ? `${activeTheme.accent}25` : "rgba(243, 244, 246, 1)",
                          WebkitTextStroke: isHovered ? `1px ${activeTheme.accent}40` : "none"
                        }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Textual details */}
                    <div className="space-y-2.5 text-left">
                      <h3 
                        className="text-lg font-black tracking-tight transition-colors duration-300 font-display"
                        style={{ color: isHovered ? activeTheme.accent : "#071B34" }}
                      >
                        {item.name}
                      </h3>
                      <p className="text-[#3A506B] text-xs sm:text-[13px] leading-relaxed font-sans font-medium">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Decorative arrow element at bottom right */}
                  <div className="pt-4 mt-4 border-t border-gray-100/60 flex justify-end">
                    <motion.div 
                      animate={{ x: isHovered ? 4 : 0, color: isHovered ? activeTheme.accent : "#94A3B8" }}
                      className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest cursor-pointer"
                    >
                      <span>Operations Desk</span>
                      <ArrowRight size={13} />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA to contact (Dark Brand Section) */}
      <section className="py-20 bg-slate-950 text-white text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />
        
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Need consultation on a similar project?
          </h3>
          <p className="text-white text-sm max-w-xl mx-auto leading-relaxed">
            Our team coordinates directly with local and state planning desks to layout safety foundations, towers, cabling, and switchgear.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className={`inline-flex items-center gap-2 text-sm font-bold transition-all duration-250 hover:opacity-85 group ${activeTheme.text}`}
            >
              <span>Request Project Proposal</span>
              <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ServicesPage;
