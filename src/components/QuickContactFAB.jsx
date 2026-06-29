import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Phone, Mail, ArrowRight } from "lucide-react";
import { contactData } from "../data/contactData";

export const QuickContactFAB = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const contactOptions = [
    {
      id: "whatsapp",
      label: "WhatsApp",
      icon: MessageCircle,
      href: `https://wa.me/91${contactData.ceo.phone}`,
      color: "text-[#25D366]",
      bg: "bg-[#25D366]/10",
      border: "border-[#25D366]/20",
      glow: "shadow-[0_0_20px_rgba(37,211,102,0.35)]",
    },
    {
      id: "call",
      label: "Call Support",
      icon: Phone,
      href: `tel:${contactData.ceo.phone}`,
      color: "text-[#FF5A36]", // coral red-orange from screenshot
      bg: "bg-[#FF5A36]/10",
      border: "border-[#FF5A36]/20",
      glow: "shadow-[0_0_20px_rgba(255,90,54,0.35)]",
    },
    {
      id: "mail",
      label: "Email Office",
      icon: Mail,
      href: `mailto:${contactData.emails.primary}`,
      color: "text-[#00E5FF]", // bright cyan
      bg: "bg-[#00E5FF]/10",
      border: "border-[#00E5FF]/20",
      glow: "shadow-[0_0_20px_rgba(0,229,255,0.35)]",
    }
  ];

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3.5 select-none">
      {/* Sleek Vertical Dock Container */}
      <div className="flex flex-col gap-3.5 bg-slate-950/80 border border-white/10 backdrop-blur-xl p-3 rounded-[24px] shadow-[0_20px_50px_rgba(7,27,52,0.25)] relative">
        {/* Glowing top line indicator */}
        <div className="w-6 h-[2px] bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] mx-auto rounded-full mb-1 opacity-60" />

        {contactOptions.map((opt, idx) => {
          const Icon = opt.icon;
          const isHovered = hoveredIndex === idx;

          return (
            <div
              key={opt.id}
              className="relative flex items-center group"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Expandable Label to the Right */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
                className="absolute left-16 bg-slate-900/95 border border-slate-800 text-white text-[11px] font-bold uppercase tracking-wider py-2 px-3.5 rounded-xl shadow-xl backdrop-blur-md pointer-events-none whitespace-nowrap z-50 flex items-center gap-1.5"
              >
                <span>{opt.label}</span>
                <ArrowRight size={10} className="text-[#00E5FF]" />
              </motion.div>

              {/* Glowing Icon Action Button */}
              <a
                href={opt.href}
                target={opt.id === "whatsapp" ? "_blank" : undefined}
                rel={opt.id === "whatsapp" ? "noopener noreferrer" : undefined}
                className={`w-12 h-12 rounded-[18px] border flex items-center justify-center transition-all duration-300 relative ${
                  isHovered 
                    ? `bg-slate-900 border-white/20 ${opt.glow} scale-105` 
                    : "bg-white/5 border-white/5 hover:border-white/10"
                }`}
                aria-label={opt.label}
              >
                <motion.div
                  animate={{ scale: isHovered ? 1.1 : 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className={isHovered ? opt.color : "text-white/70 group-hover:text-white transition-colors"}
                >
                  <Icon size={20} />
                </motion.div>

                {/* Micro pulse indicator inside the active icon */}
                {isHovered && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full animate-ping pointer-events-none" style={{ backgroundColor: opt.id === "whatsapp" ? "#25D366" : opt.id === "call" ? "#FF5A36" : "#00E5FF" }} />
                )}
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuickContactFAB;
