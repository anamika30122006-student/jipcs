import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Cable, Zap, Lightbulb, CheckCircle2 } from "lucide-react";
import { servicesData } from "../data/servicesData";

export const ServicesOverview = () => {
  const icons = {
    "transmission-line": Cable,
    "power-sector": Zap,
    "rural-electrification-sector": Lightbulb
  };

  const backgrounds = {
    "transmission-line": "/transmission_line_bg.png",
    "power-sector": "/power_sector_bg.png",
    "rural-electrification-sector": "/rural_electrification_bg.png"
  };

  const getTheme = (id) => {
    switch (id) {
      case "transmission-line":
        return {
          glow: "shadow-[0_10px_30px_-15px_rgba(124,58,237,0.12)] hover:shadow-[0_20px_40px_-10px_rgba(124,58,237,0.22)] border-purple-950/40 hover:border-[#7C3AED]/40 hover:bg-gradient-to-b hover:from-slate-950/90 hover:to-purple-950/5",
          badge: "bg-[#7C3AED]/10 border border-[#7C3AED]/20 text-[#7C3AED]",
          bullet: "text-[#7C3AED]",
          cta: "text-[#7C3AED] group-hover:bg-[#7C3AED]/10",
        };
      case "power-sector":
        return {
          glow: "shadow-[0_10px_30px_-15px_rgba(0,229,255,0.12)] hover:shadow-[0_20px_40px_-10px_rgba(0,229,255,0.22)] border-cyan-950/40 hover:border-[#00E5FF]/40 hover:bg-gradient-to-b hover:from-slate-950/90 hover:to-cyan-950/5",
          badge: "bg-[#00E5FF]/10 border border-[#00E5FF]/20 text-[#00E5FF]",
          bullet: "text-[#00E5FF]",
          cta: "text-[#00E5FF] group-hover:bg-[#00E5FF]/10",
        };
      case "rural-electrification-sector":
      default:
        return {
          glow: "shadow-[0_10px_30px_-15px_rgba(245,158,11,0.12)] hover:shadow-[0_20px_40px_-10px_rgba(245,158,11,0.22)] border-amber-950/40 hover:border-amber-500/40 hover:bg-gradient-to-b hover:from-slate-950/90 hover:to-amber-950/5",
          badge: "bg-amber-500/10 border border-amber-500/20 text-amber-400",
          bullet: "text-amber-400",
          cta: "text-amber-400 group-hover:bg-amber-500/10",
        };
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 150, damping: 20 } 
    }
  };

  return (
    <section className="py-24 relative bg-slate-950 overflow-hidden border-t border-slate-900">
      {/* ── Visual Overlays ── */}
      <div className="absolute inset-0 grid-overlay opacity-[0.03] pointer-events-none z-0"></div>
      <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#7C3AED]/5 blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ── Section Header ── */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-[10.5px] font-bold text-[#00E5FF] uppercase tracking-[0.2em] bg-[#00E5FF]/5 border border-[#00E5FF]/20 px-3.5 py-1.5 rounded-full shadow-sm">
              What We Do
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display leading-[1.12]"
          >
            Our Areas of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] via-[#7C3AED] to-amber-400">
              Expertise
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-black text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-semibold font-sans"
          >
            Preserving reliable power transmission networks and delivering electrical solutions to power progress across rural and urban landscapes.
          </motion.p>
        </div>

        {/* ── Services Grid ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {servicesData.map((service) => {
            const Icon = icons[service.id] || Zap;
            const theme = getTheme(service.id);

            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                className="flex"
              >
                <Link
                  to={`/services/${service.id}`}
                  className={`group relative flex flex-col justify-between w-full p-8 rounded-3xl bg-slate-900/30 border border-slate-900/85 backdrop-blur-xl transition-all duration-500 overflow-hidden cursor-pointer ${theme.glow}`}
                >
                  {/* Background Image with Dark Vignette */}
                  <div className="absolute inset-0 z-0 pointer-events-none select-none rounded-3xl overflow-hidden">
                    <img
                      src={backgrounds[service.id]}
                      alt=""
                      className="w-full h-full object-cover opacity-[0.25] filter grayscale contrast-[1.05] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-[0.55] group-hover:scale-105 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
                  </div>

                  <div className="relative z-10 space-y-6 flex-grow flex flex-col justify-between h-full w-full">
                    <div className="space-y-6 flex-grow flex flex-col justify-between">
                      <div className="space-y-4">
                        {/* Icon */}
                        <div className={`w-13 h-13 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${theme.badge}`}>
                          <Icon size={24} />
                        </div>

                        {/* Header */}
                        <div className="space-y-2 text-left">
                          <h3 className="text-xl font-bold text-white tracking-tight font-display transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-white text-xs sm:text-sm leading-relaxed">
                            {service.shortDesc}
                          </p>
                        </div>
                      </div>

                      {/* Operational Bullet Points */}
                      <ul className="space-y-3.5 text-left py-4 flex-grow flex flex-col justify-center">
                        {service.items.slice(0, 3).map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-xs text-white">
                            <CheckCircle2 size={14} className={`mt-0.5 flex-shrink-0 ${theme.bullet}`} />
                            <span className="leading-relaxed">
                              <strong className="text-white font-bold">{item.name}</strong>: {item.desc.split(".")[0]}.
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Explore Link */}
                    <div className="pt-5 border-t border-slate-900/60 flex items-center justify-between mt-6">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-white group-hover:text-white transition-colors duration-300">
                        Explore Sector
                      </span>
                      <div className={`w-9 h-9 rounded-xl bg-slate-950 border border-slate-900 flex items-center justify-center transition-all duration-300 ${theme.cta}`}>
                        <ArrowRight size={15} className="transform group-hover:translate-x-0.5 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesOverview;
