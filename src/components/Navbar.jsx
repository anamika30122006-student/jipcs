import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { X, ChevronDown, ChevronRight, Cable, Zap } from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════════════════════ */
const NAV_LINKS = [
  { label: "Home",       href: "/" },
  { label: "About Us",   href: "/about" },
  { label: "Gallery",    href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

const SERVICE_LINKS = [
  {
    label: "Transmission Line",
    href:  "/services/transmission-line",
    desc:  "Tower erection, OPGW, conductor stringing",
    icon:  Cable,
  },
  {
    label: "Power Sector",
    href:  "/services/power-sector",
    desc:  "Substations, LT & HT lines, ADSS cables",
    icon:  Zap,
  },
  {
    label: "Rural Electrification",
    href:  "/services/rural-electrification-sector",
    desc:  "Pole installation, transformers, cable laying",
    icon:  Zap,
  },
];

/* ═══════════════════════════════════════════════════════════════════════
   ANIMATED NAV ITEM — features floating background hover pill and active dot
   ═══════════════════════════════════════════════════════════════════════ */
const NavItem = ({ href, label, index, hoveredIndex, setHoveredIndex, isDarkTheme }) => {
  const location = useLocation();
  const isActive = location.pathname === href;

  return (
    <NavLink
      to={href}
      className="relative py-2 px-4 rounded-xl flex items-center justify-center focus:outline-none"
      onMouseEnter={() => setHoveredIndex(index)}
    >
      <span
        className={`relative z-10 text-[13.5px] font-semibold tracking-tight transition-colors duration-250 ${
          isActive
            ? isDarkTheme ? "text-[#00E5FF] font-extrabold" : "text-[#7C3AED] font-extrabold"
            : hoveredIndex === index
            ? isDarkTheme ? "text-white" : "text-[#071B34]"
            : isDarkTheme ? "text-white" : "text-black"
        }`}
      >
        {label}
      </span>

      {/* Shared Layout Hover Pill */}
      {hoveredIndex === index && (
        <motion.div
          layoutId="nav-hover-pill"
          className={`absolute inset-0 rounded-xl -z-0 ${
            isDarkTheme ? "bg-white/10" : "bg-[#071B34]/5"
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
        />
      )}

      {/* Active Underline Indicator */}
      {isActive && (
        <motion.div
          layoutId="navbar-active-indicator"
          className={`absolute bottom-[2px] left-4 right-4 h-[2px] rounded-full bg-gradient-to-r ${
            isDarkTheme 
              ? "from-[#00E5FF] to-blue-500" 
              : "from-[#7C3AED] to-[#00E5FF]"
          }`}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
    </NavLink>
  );
};

/* ═══════════════════════════════════════════════════════════════════════
   SERVICES MEGA-DROPDOWN — participates in the hover-pill transition
   ═══════════════════════════════════════════════════════════════════════ */
const ServicesDropdown = ({ index, hoveredIndex, setHoveredIndex, isDarkTheme }) => {
  const [open, setOpen] = useState(false);
  const timeout = useRef(null);
  const location = useLocation();

  const handleEnter = () => {
    clearTimeout(timeout.current);
    setOpen(true);
    setHoveredIndex(index);
  };
  const handleLeave = () => {
    timeout.current = setTimeout(() => {
      setOpen(false);
    }, 150);
  };

  const isChildActive = SERVICE_LINKS.some((s) => location.pathname === s.href);

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        className={`relative flex items-center gap-1.5 py-2 px-4 rounded-xl text-[13.5px] font-semibold transition-colors duration-250 focus:outline-none ${
          isChildActive
            ? isDarkTheme ? "text-[#00E5FF] font-extrabold" : "text-[#7C3AED] font-extrabold"
            : open || hoveredIndex === index
            ? isDarkTheme ? "text-white" : "text-[#071B34]"
            : isDarkTheme ? "text-white" : "text-black"
        }`}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="relative z-10">Services</span>
        <motion.span
          className="relative z-10"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <ChevronDown size={13} />
        </motion.span>

        {/* Shared Layout Hover Pill */}
        {hoveredIndex === index && (
          <motion.div
            layoutId="nav-hover-pill"
            className={`absolute inset-0 rounded-xl -z-0 ${
              isDarkTheme ? "bg-white/10" : "bg-[#071B34]/5"
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
          />
        )}

        {/* Active Underline Indicator */}
        {isChildActive && (
          <motion.div
            layoutId="navbar-active-indicator"
            className={`absolute bottom-[2px] left-4 right-4 h-[2px] rounded-full bg-gradient-to-r ${
              isDarkTheme 
                ? "from-[#00E5FF] to-blue-500" 
                : "from-[#7C3AED] to-[#00E5FF]"
            }`}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute -left-4 top-full mt-3 w-80 rounded-2xl border backdrop-blur-2xl overflow-hidden z-50 ${
              isDarkTheme
                ? "border-slate-800 bg-slate-900/95 shadow-[0_24px_80px_-12px_rgba(0,0,0,0.4)]"
                : "border-gray-150 bg-white/95 shadow-[0_24px_80px_-12px_rgba(7,27,52,0.15)]"
            }`}
          >
            <div className="p-2 space-y-1">
              {SERVICE_LINKS.map((s) => {
                const Icon = s.icon;
                return (
                  <NavLink
                    key={s.href}
                    to={s.href}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `group/item flex items-start gap-3.5 px-3.5 py-3 rounded-xl transition-all duration-200 ${
                        isActive
                          ? isDarkTheme ? "bg-[#00E5FF]/10 text-[#00E5FF]" : "bg-[#7C3AED]/5 text-[#7C3AED]"
                          : isDarkTheme ? "hover:bg-slate-800/60 text-white/80 hover:text-white" : "hover:bg-gray-50/70 text-black hover:text-[#7C3AED]"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div
                          className={`mt-0.5 w-8.5 h-8.5 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                            isActive
                              ? isDarkTheme ? "bg-[#00E5FF]/20 text-[#00E5FF]" : "bg-[#7C3AED]/15 text-[#7C3AED]"
                              : isDarkTheme ? "bg-slate-800 text-white/80 group-hover/item:text-[#00E5FF] group-hover/item:bg-[#00E5FF]/10" : "bg-gray-105 text-black group-hover/item:text-[#7C3AED] group-hover/item:bg-[#7C3AED]/10"
                          }`}
                        >
                          <Icon size={16} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span
                            className={`text-[13px] font-bold tracking-tight block transition-colors duration-250 ${
                              isActive 
                                ? isDarkTheme ? "text-[#00E5FF]" : "text-[#7C3AED]" 
                                : isDarkTheme ? "text-white group-hover/item:text-white" : "text-black group-hover/item:text-[#7C3AED]"
                            }`}
                          >
                            {s.label}
                          </span>
                          <span className={`text-[11px] mt-0.5 block leading-tight font-medium ${
                            isDarkTheme ? "text-white/70" : "text-black/80"
                          }`}>
                            {s.desc}
                          </span>
                        </div>
                        <ChevronRight
                          size={13}
                          className={`mt-2 transition-all duration-200 flex-shrink-0 group-hover/item:translate-x-0.5 ${
                            isDarkTheme ? "text-white/70 group-hover/item:text-[#00E5FF]" : "text-black/80 group-hover/item:text-[#7C3AED]"
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>

            {/* Bottom accent brand gradient bar */}
            <div className={`h-[3px] bg-gradient-to-r ${
              isDarkTheme 
                ? "from-slate-900 via-[#00E5FF] to-blue-500" 
                : "from-[#071B34] via-[#7C3AED] to-[#00E5FF]"
            }`} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════════
   ANIMATED HAMBURGER ICON — morphs between menu and X using springs
   ═══════════════════════════════════════════════════════════════════════ */
const HamburgerIcon = ({ isOpen, onClick, isDarkTheme }) => (
  <motion.button
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    className={`md:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-sm focus:outline-none backdrop-blur-sm ${
      isDarkTheme 
        ? "bg-slate-950/80 border border-slate-800 hover:bg-slate-900 text-white" 
        : "bg-white/80 border border-gray-100 hover:bg-gray-50 text-[#071B34]"
    }`}
    aria-label="Toggle navigation menu"
  >
    <svg width="18" height="18" viewBox="0 0 18 18">
      <motion.line
        x1="2" y1="4.5" x2="16" y2="4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        animate={isOpen ? { rotate: 45, y: 4.5, x: 0 } : { rotate: 0, y: 0, x: 0 }}
        style={{ transformOrigin: "center" }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      />
      <motion.line
        x1="2" y1="9" x2="16" y2="9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        animate={isOpen ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }}
        transition={{ duration: 0.15 }}
      />
      <motion.line
        x1="2" y1="13.5" x2="16" y2="13.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        animate={isOpen ? { rotate: -45, y: -4.5, x: 0 } : { rotate: 0, y: 0, x: 0 }}
        style={{ transformOrigin: "center" }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      />
    </svg>
  </motion.button>
);

/* ═══════════════════════════════════════════════════════════════════════
   MOBILE DRAWER — slide in panel with staggered menu links entrance
   ═══════════════════════════════════════════════════════════════════════ */
const drawerContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const drawerItemVariants = {
  hidden: { x: 25, opacity: 0 },
  show: {
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 150, damping: 22 },
  },
};

const MobileDrawer = ({ open, onClose, isDarkTheme }) => {
  const [svcOpen, setSvcOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (open) onClose();
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-md md:hidden"
          />

          {/* Slide-in glassmorphism panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className={`fixed top-0 right-0 z-50 h-full w-[min(320px,85vw)] md:hidden flex flex-col ${
              isDarkTheme 
                ? "bg-slate-950/95 border-l border-slate-900 shadow-2xl text-white backdrop-blur-3xl" 
                : "bg-white/92 border-l border-gray-150 shadow-[-20px_0_60px_rgba(7,27,52,0.08)] backdrop-blur-3xl"
            }`}
          >
            {/* Header */}
            <div className={`flex items-center justify-between px-5 py-4 border-b ${
              isDarkTheme ? "border-slate-900" : "border-gray-100"
            }`}>
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo.webp"
                  alt="JIPCS Logo"
                  className="w-10 h-10 object-contain"
                />
                <div className="flex flex-col text-left leading-none">
                  <span className={`text-sm font-extrabold tracking-tight font-display ${
                    isDarkTheme ? "text-white" : "text-[#071B34]"
                  }`}>
                    JIPCS
                  </span>
                  <span className={`text-[7.5px] font-bold uppercase tracking-widest mt-0.5 ${
                    isDarkTheme ? "text-white/60" : "text-[#071B34]/60"
                  }`}>
                    Jharkhand Infra Power
                  </span>
                </div>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors focus:outline-none ${
                  isDarkTheme ? "bg-slate-900 hover:bg-slate-800 text-slate-450 hover:text-white" : "bg-gray-105 hover:bg-gray-200 text-gray-500"
                }`}
              >
                <X size={15} />
              </motion.button>
            </div>

            {/* Nav list with staggered children */}
            <motion.nav
              variants={drawerContainerVariants}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="flex-1 overflow-y-auto py-4 px-3 space-y-1"
            >
              {/* Home & About Us */}
              {NAV_LINKS.slice(0, 2).map((link) => (
                <motion.div key={link.href} variants={drawerItemVariants}>
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? isDarkTheme ? "bg-[#00E5FF]/10 text-[#00E5FF]" : "bg-[#7C3AED]/5 text-[#7C3AED]"
                          : isDarkTheme ? "text-white hover:bg-slate-900 hover:text-white" : "text-black hover:bg-gray-50 hover:text-[#7C3AED]"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.label}</span>
                        {isActive && (
                          <motion.div
                            layoutId="mobile-active-dot"
                            className={`w-1.5 h-1.5 rounded-full ${
                              isDarkTheme ? "bg-[#00E5FF]" : "bg-[#7C3AED]"
                            }`}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}

              {/* Services Accordion Item */}
              <motion.div variants={drawerItemVariants} className="mt-1">
                <button
                  onClick={() => setSvcOpen((v) => !v)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 text-sm font-semibold rounded-xl transition-colors focus:outline-none ${
                    isDarkTheme 
                      ? "text-white hover:bg-slate-900" 
                      : "text-black hover:bg-gray-50"
                  }`}
                >
                  <span>Services</span>
                  <motion.span
                    animate={{ rotate: svcOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown size={14} className={isDarkTheme ? "text-white" : "text-black"} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {svcOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pl-3 pr-1 pb-1 space-y-0.5 mt-1 border-l-2 ml-5 border-slate-800">
                        {SERVICE_LINKS.map((s) => {
                          const Icon = s.icon;
                          return (
                            <NavLink
                              key={s.href}
                              to={s.href}
                              className={({ isActive }) =>
                                `flex items-start gap-2.5 px-3 py-2.5 rounded-xl transition-colors ${
                                  isActive
                                    ? isDarkTheme ? "bg-[#00E5FF]/10 text-[#00E5FF]" : "bg-[#7C3AED]/5 text-[#7C3AED]"
                                    : isDarkTheme ? "text-white/80 hover:text-white hover:bg-slate-900" : "text-black/80 hover:text-[#7C3AED] hover:bg-gray-50"
                                }`
                              }
                            >
                              {({ isActive }) => (
                                <>
                                  <div
                                    className={`w-6 h-6 rounded-md flex items-center justify-center mt-0.5 flex-shrink-0 ${
                                      isActive
                                        ? isDarkTheme ? "bg-white/20 text-[#00E5FF]" : "bg-[#7C3AED]/15 text-[#7C3AED]"
                                        : isDarkTheme ? "bg-slate-900 text-white/80" : "bg-gray-100 text-black/80"
                                    }`}
                                  >
                                    <Icon size={12} />
                                  </div>
                                  <div className="flex flex-col text-left">
                                    <span className="text-xs font-bold">{s.label}</span>
                                    <span className={`text-[10px] font-medium leading-tight mt-0.5 ${
                                      isDarkTheme ? "text-white/70" : "text-black/70"
                                    }`}>
                                      {s.desc}
                                    </span>
                                  </div>
                                </>
                              )}
                            </NavLink>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Gallery & Contact Us */}
              {NAV_LINKS.slice(2).map((link) => (
                <motion.div key={link.href} variants={drawerItemVariants}>
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? isDarkTheme ? "bg-[#00E5FF]/10 text-[#00E5FF]" : "bg-[#7C3AED]/5 text-[#7C3AED]"
                          : isDarkTheme ? "text-white hover:bg-slate-900 hover:text-white" : "text-black hover:bg-gray-50 hover:text-[#7C3AED]"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.label}</span>
                        {isActive && (
                          <motion.div
                            layoutId="mobile-active-dot"
                            className={`w-1.5 h-1.5 rounded-full ${
                              isDarkTheme ? "bg-[#00E5FF]" : "bg-[#7C3AED]"
                            }`}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </motion.nav>

            {/* Drawer CTA footer */}
            <div className={`p-4 border-t ${isDarkTheme ? "border-slate-900" : "border-gray-100"}`}>
              <Link
                to="/contact"
                className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-305 shadow-md group ${
                  isDarkTheme 
                    ? "bg-[#00E5FF] hover:bg-white text-[#071B34] shadow-[#00E5FF]/10" 
                    : "bg-[#071B34] hover:bg-[#7C3AED] text-white"
                }`}
              >
                <Zap size={14} className={isDarkTheme ? "text-[#071B34]" : "text-[#00E5FF] group-hover:text-white"} />
                <span>Enquire Now</span>
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

/* ═══════════════════════════════════════════════════════════════════════
   SCROLL PROGRESS BAR
   ═══════════════════════════════════════════════════════════════════════ */
const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "left" }}
      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#071B34] via-[#7C3AED] to-[#00E5FF]"
    />
  );
};

/* ═══════════════════════════════════════════════════════════════════════
   MAIN NAVBAR
   ═══════════════════════════════════════════════════════════════════════ */
export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isDarkPage = location.pathname === "/";
  const isDarkTheme = isDarkPage;

  // Smooth scroll-aware state update
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 30);
  });

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Framer Motion logo variants
  const logoVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };


  const logoTextVariants = {
    hidden: { opacity: 0, x: -8 },
    show: {
      opacity: 1,
      x: 0,
      transition: { ease: "easeOut", duration: 0.4, delay: 0.25 },
    },
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled 
            ? isDarkTheme ? "glass-nav-dark py-3.5" : "glass-nav py-3.5" 
            : "bg-transparent border-b border-transparent py-5.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* ── Animated Logo ── */}
            <Link to="/">
              <motion.div
                variants={logoVariants}
                initial="hidden"
                animate="show"
                className="flex items-center gap-3 group relative select-none cursor-pointer"
              >
                <motion.div
  variants={{
    hover: { rotate: 270, scale: 1.05 },
  }}
  transition={{ type: "spring", stiffness: 220, damping: 15 }}
  className="relative z-10 flex items-center justify-center"
>
<img
  src="/logo.webp"
  alt="JIPCS Logo"
  className="w-[72px] h-[72px] object-contain"
/>
</motion.div>

                {/* Logo textual branding */}
                <motion.div variants={logoTextVariants} className="flex flex-col text-left leading-none">
                  <span className={`text-[17.5px] font-extrabold tracking-tight font-display transition-colors duration-300 ${
                    isDarkTheme ? "text-white" : "text-[#071B34]"
                  }`}>
                    JIPCS
                  </span>
                  <span className={`text-[7.5px] font-bold uppercase tracking-[0.22em] mt-1 font-sans transition-colors duration-300 ${
                    isDarkTheme ? "text-white/90" : "text-[#071B34]"
                  }`}>
                    Jharkhand Infra Power
                  </span>
                </motion.div>
              </motion.div>
            </Link>

            {/* ── Desktop Navigation ── */}
            <nav
              className="hidden md:flex items-center gap-1"
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <NavItem
                href={NAV_LINKS[0].href}
                label={NAV_LINKS[0].label}
                index={0}
                hoveredIndex={hoveredIndex}
                setHoveredIndex={setHoveredIndex}
                isDarkTheme={isDarkTheme}
              />
              <NavItem
                href={NAV_LINKS[1].href}
                label={NAV_LINKS[1].label}
                index={1}
                hoveredIndex={hoveredIndex}
                setHoveredIndex={setHoveredIndex}
                isDarkTheme={isDarkTheme}
              />
              <ServicesDropdown
                index={2}
                hoveredIndex={hoveredIndex}
                setHoveredIndex={setHoveredIndex}
                isDarkTheme={isDarkTheme}
              />
              <NavItem
                href={NAV_LINKS[2].href}
                label={NAV_LINKS[2].label}
                index={3}
                hoveredIndex={hoveredIndex}
                setHoveredIndex={setHoveredIndex}
                isDarkTheme={isDarkTheme}
              />
              <NavItem
                href={NAV_LINKS[3].href}
                label={NAV_LINKS[3].label}
                index={4}
                hoveredIndex={hoveredIndex}
                setHoveredIndex={setHoveredIndex}
                isDarkTheme={isDarkTheme}
              />
            </nav>

            {/* ── Desktop CTA ── */}
            <div className="hidden md:flex items-center">
              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-bold transition-all duration-305 shadow-sm group ${
                    isDarkTheme 
                      ? "bg-white hover:bg-[#00E5FF] text-[#071B34] shadow-md shadow-white/5" 
                      : "bg-[#071B34] hover:bg-[#7C3AED] text-white"
                  }`}
                >
                  <Zap
                    size={14}
                    className={`transition-colors duration-300 ${
                      isDarkTheme ? "text-[#7C3AED] group-hover:text-[#071B34]" : "text-[#00E5FF] group-hover:text-white"
                    }`}
                  />
                  <span>Enquire Now</span>
                </Link>
              </motion.div>
            </div>

            {/* ── Mobile Hamburger (animated SVG) ── */}
            <HamburgerIcon isOpen={mobileOpen} onClick={() => setMobileOpen((v) => !v)} isDarkTheme={isDarkTheme} />
          </div>
        </div>

        {/* Scroll-progress gradient bar */}
        <ScrollProgressBar />
      </motion.header>

      {/* Mobile Drawer Slide-in */}
      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} isDarkTheme={isDarkTheme} />
    </>
  );
};

export default Navbar;
