import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import {
  Users,
  Award,
  ShieldCheck,
  Compass,
  Target,
  Zap,
  Cable,
  ArrowRight,
  TrendingUp,
  Building2,
  Lightbulb,
  Handshake,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════
   ANIMATED COUNTER — counts up from 0 when scrolled into view
   ═══════════════════════════════════════════════════════════════════════ */
const Counter = ({ target, duration = 1800 }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true, amount: 0.5 });

  const hasDigits = /\d/.test(target);

  useEffect(() => {
    if (!isInView || !hasDigits) return;
    const end = parseInt(target.replace(/\D/g, ""));
    if (isNaN(end) || end === 0) return;

    let current = 0;
    const step = Math.max(1, Math.ceil(end / 80));
    const interval = Math.max(16, Math.floor(duration / (end / step)));

    const timer = setInterval(() => {
      current += step;
      if (current >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(current);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [isInView, target, duration, hasDigits]);

  if (!hasDigits) {
    return <span ref={nodeRef}>{target}</span>;
  }

  const suffix = target.includes("+") ? "+" : target.includes("%") ? "%" : "";
  return <span ref={nodeRef}>{count}{suffix}</span>;
};

/* ═══════════════════════════════════════════════════════════════════════
   SCROLL-REVEAL WRAPPER — fade-up on viewport entry
   ═══════════════════════════════════════════════════════════════════════ */
const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ═══════════════════════════════════════════════════════════════════════
   MILESTONE DATA
   ═══════════════════════════════════════════════════════════════════════ */
const ROADMAP_PHASES = [
  {
    period: "Phase 01 — 2023",
    title: "Incorporation & Foundations",
    desc: "JIPCS Ranchi headquarters setup, securing core ISO certifications, and coordinating initial rural distribution grids.",
    tag: "Inception",
    icon: Compass,
    color: "#7C3AED",
  },
  {
    period: "Phase 02 — 2024",
    title: "Regional Mobilization",
    desc: "Empanelment with state distribution entities, executing over 100+ local electrification sub-projects successfully.",
    tag: "Government Partner",
    icon: Award,
    color: "#00E5FF",
  },
  {
    period: "Phase 03 — 2025",
    title: "Grid Corridor Expansion",
    desc: "Scaling project consultation to cover over 500+ kilometers of high-voltage transmission lines and towers.",
    tag: "Scale Milestone",
    icon: Cable,
    color: "#F59E0B",
  },
  {
    period: "Phase 04 — 2026 & Beyond",
    title: "Smart Grid Pioneering",
    desc: "Integrating automation, fiber network designs (OPGW), and advisory on intelligent step-down substations.",
    tag: "Modern Vision",
    icon: Zap,
    color: "#10B981",
  },
];

/* ═══════════════════════════════════════════════════════════════════════
   CORE EXPERTISE DATA
   ═══════════════════════════════════════════════════════════════════════ */
const EXPERTISE = [
  {
    title: "Executive Compensation",
    desc: "Attracting and retaining top talent for government energy projects with tailored compensation solutions.",
    icon: Users,
    accent: "#7C3AED",
  },
  {
    title: "Strategic Planning",
    desc: "Well-thought-out roadmaps ensuring smooth and efficient execution of complex infrastructure programs.",
    icon: TrendingUp,
    accent: "#00E5FF",
  },
  {
    title: "Product Development",
    desc: "Cutting-edge innovations in power grid technologies making our clients' projects more competitive.",
    icon: Lightbulb,
    accent: "#F59E0B",
  },
  {
    title: "Strategic Partnerships",
    desc: "Connecting clients with the right industry leaders through our extensive network and insights.",
    icon: Handshake,
    accent: "#10B981",
  },
];

/* ═══════════════════════════════════════════════════════════════════════
   ABOUT PAGE
   ═══════════════════════════════════════════════════════════════════════ */
export const AboutPage = () => {
  const heroRef = useRef(null);

  // parallax for the hero section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  // GSAP entrance for hero text
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo(
      ".about-reveal",
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, delay: 0.2 }
    );
  }, []);

  return (
    <div className="bg-white text-[#111827]">

      {/* ═══════════════════════════════════════════════════════════════
         SECTION 1 — HERO SPLIT LAYOUT
         ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-white"
      >
        {/* Ambient glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[15%] left-[-8%] w-[500px] h-[500px] rounded-full bg-[#7C3AED]/4 blur-[140px]" />
          <div className="absolute bottom-[5%] right-[-8%] w-[500px] h-[500px] rounded-full bg-[#00E5FF]/4 blur-[140px]" />
          <div className="absolute inset-0 grid-overlay opacity-40" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* LEFT — Narrative */}
            <div className="lg:col-span-7 space-y-7 text-left">
              <div className="about-reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gray-200 bg-gray-50 text-[#071B34] text-[11px] font-bold uppercase tracking-widest shadow-sm">
                <Building2 size={13} className="text-[#7C3AED]" />
                <span>Est. 2015 — Ranchi, Jharkhand</span>
              </div>

              <h1 className="about-reveal text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-[#111827] tracking-tight leading-[1.08] font-display">
                Leading the Way in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#071B34] via-[#7C3AED] to-[#00E5FF]">
                  Power & Business
                </span>{" "}
                Consulting
              </h1>

              <p className="about-reveal text-black text-[15px] sm:text-base leading-relaxed max-w-xl font-sans">
                Jharkhand Infra Power Consultancy Services (JIPCS) is a renowned
                leader specializing in Government Projects. With an outstanding
                track record, we offer comprehensive solutions addressing
                critical issues faced by government entities and corporate
                infrastructure builders across the state.
              </p>

              <p className="about-reveal text-black font-semibold text-xs sm:text-sm leading-relaxed max-w-lg border-l-2 border-[#7C3AED]/30 pl-4">
                Our expertise spans executive compensation, strategic planning,
                product development, and fostering connections with industry
                leaders — all focused on delivering maximum value.
              </p>

              {/* CTA row */}
              <div className="about-reveal flex flex-wrap gap-3.5 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#071B34] hover:bg-[#7C3AED] text-white text-[13px] font-bold shadow-sm transition-all duration-300 group"
                >
                  <Zap size={14} className="text-[#00E5FF] group-hover:text-white transition-colors" />
                  <span>Partner With Us</span>
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-gray-200 hover:border-gray-300 text-[#071B34] text-[13px] font-bold shadow-sm transition-all hover:bg-gray-50"
                >
                  <span>View Our Work</span>
                </Link>
              </div>
            </div>

            {/* RIGHT — Image Reveal with Floating Cards */}
            <div className="lg:col-span-5 relative">
              <motion.div style={{ y: heroParallaxY }}>
                {/* Image container with clip-path reveal */}
                <motion.div
                  initial={{ clipPath: "inset(0 100% 0 0)" }}
                  animate={{ clipPath: "inset(0 0% 0 0)" }}
                  transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                  className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-stripe border border-gray-100 bg-gray-100"
                >
                  <img
                    src="power_sector_bg.png"
                    alt="Jharkhand Infra Power project infrastructure"
                    className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-[900ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B34]/25 via-transparent to-transparent" />

                  {/* Inner badge */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/85 backdrop-blur-xl rounded-2xl px-4 py-3 border border-white/50 shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#00E5FF] flex items-center justify-center flex-shrink-0">
                        <Cable size={14} className="text-white rotate-90" />
                      </div>
                      <div>
                        <p className="text-[11px] font-extrabold text-[#071B34] tracking-tight">Your Trusted Partner</p>
                        <p className="text-[9px] text-black font-bold uppercase tracking-widest">Government Projects</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Card — Experience */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
                className="absolute -top-5 -left-5 z-20"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-white/92 backdrop-blur-lg px-4 py-3 rounded-2xl border border-gray-100 shadow-apple flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/10 flex items-center justify-center text-[#7C3AED]">
                    <Award size={18} />
                  </div>
                  <div>
                    <p className="text-[15px] font-extrabold text-[#071B34] leading-none font-display">Trusted</p>
                    <p className="text-[9px] text-black font-bold uppercase tracking-widest mt-0.5">Consulting Partner</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Card — Safety */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, type: "spring", stiffness: 200 }}
                className="absolute -bottom-5 -right-3 z-20"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="bg-white/92 backdrop-blur-lg px-4 py-3 rounded-2xl border border-gray-100 shadow-apple flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <p className="text-[15px] font-extrabold text-[#071B34] leading-none font-display">100%</p>
                    <p className="text-[9px] text-black font-bold uppercase tracking-widest mt-0.5">Safety Record</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
         SECTION 2 — ANIMATED STATISTICS BAR
         ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-16 bg-[#071B34] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#7C3AED]/8 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#00E5FF]/8 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
            {[
              { target: "Trusted", label: "Consulting Partner", sub: "Statewide Presence", icon: Users, color: "#7C3AED" },
              { target: "500+", label: "Grid Kms Erected", sub: "Transmission Lines", icon: Cable, color: "#00E5FF" },
              { target: "100%", label: "Safety Record", sub: "Zero Incidents", icon: ShieldCheck, color: "#10B981" },
            ].map((stat, idx) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <div className="flex flex-col items-center gap-3">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: `${stat.color}15`, color: stat.color }}
                  >
                    <stat.icon size={24} />
                  </div>
                  <h3 className="text-4xl sm:text-5xl font-extrabold text-white font-display">
                    <Counter target={stat.target} />
                  </h3>
                  <p className="text-white/80 font-bold text-xs uppercase tracking-wider">{stat.label}</p>
                  <p className="text-white/35 text-[10px] font-bold uppercase tracking-widest">{stat.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
         SECTION 3 — VISION & MISSION
         ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
              <span className="text-xs font-bold text-[#7C3AED] uppercase tracking-widest bg-[#7C3AED]/5 px-3 py-1 rounded-full border border-[#7C3AED]/10">
                What Drives Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight font-display">
                Our Vision & Mission
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Vision */}
            <Reveal delay={0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative bg-gradient-to-br from-white to-gray-50/50 border border-gray-100 hover:border-[#00E5FF]/30 rounded-3xl p-8 sm:p-10 text-left overflow-hidden shadow-apple hover:shadow-lg transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#00E5FF]/4 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00E5FF]/15 to-[#00E5FF]/5 border border-[#00E5FF]/15 flex items-center justify-center text-[#00E5FF] mb-6">
                  <Compass size={26} />
                </div>
                <h3 className="text-2xl font-extrabold text-[#071B34] mb-4 font-display">Our Vision</h3>
                <p className="text-black font-medium text-sm sm:text-[15px] leading-relaxed font-sans">
                  Empowering communities through reliable energy grids, lighting
                  up lives across Jharkhand and beyond with sustainable,
                  state-of-the-art power infrastructure. We envision a future
                  where modern smart energy grids drive industrial expansion and
                  rural progress harmoniously.
                </p>
                {/* Decorative bottom accent */}
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#00E5FF] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            </Reveal>

            {/* Mission */}
            <Reveal delay={0.2}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative bg-gradient-to-br from-white to-gray-50/50 border border-gray-100 hover:border-[#7C3AED]/30 rounded-3xl p-8 sm:p-10 text-left overflow-hidden shadow-apple hover:shadow-lg transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#7C3AED]/4 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7C3AED]/15 to-[#7C3AED]/5 border border-[#7C3AED]/15 flex items-center justify-center text-[#7C3AED] mb-6">
                  <Target size={26} />
                </div>
                <h3 className="text-2xl font-extrabold text-[#071B34] mb-4 font-display">Our Mission</h3>
                <p className="text-black font-medium text-sm sm:text-[15px] leading-relaxed font-sans">
                  To serve as Jharkhand's premier consultancy, coordinating
                  government energy programs, transmission towers, and rural
                  grid networks with total commitment to safety, innovation, and
                  long-term value. We partner closely with key desks to ensure
                  maximum efficiency in every kilowatt delivered.
                </p>
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#7C3AED] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
         SECTION 4 — INTERACTIVE TIMELINE
         ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-24 bg-gray-50/60 border-t border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-xs font-bold text-[#7C3AED] uppercase tracking-widest bg-[#7C3AED]/5 px-3 py-1 rounded-full border border-[#7C3AED]/10">
                Our Evolution
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight font-display">
                Strategic Acceleration Roadmap
              </h2>
              <p className="text-black font-medium text-sm leading-relaxed max-w-lg mx-auto font-sans">
                As a fast-growing consulting partner, we scale rapidly to power Jharkhand's infrastructure needs.
              </p>
            </div>
          </Reveal>

          {/* Staggered Vertical Timeline */}
          <div className="relative max-w-5xl mx-auto mt-16 px-4">
            {/* Glowing Center Line */}
            <div className="absolute left-6 lg:left-[50%] top-0 bottom-0 w-[2px] bg-gray-200 transform lg:-translate-x-1/2 z-0" />
            
            <div className="space-y-12 relative z-10">
              {ROADMAP_PHASES.map((phase, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className={`flex flex-col lg:flex-row items-start lg:items-center justify-between w-full relative ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                    {/* Card Block */}
                    <div className="w-full lg:w-[45%] pl-12 lg:pl-0">
                      <motion.div
                        whileHover={{ y: -6, scale: 1.015 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="bg-white border p-6 sm:p-7 rounded-[24px] shadow-[0_15px_45px_rgba(7,27,52,0.02)] text-left relative overflow-hidden group"
                        style={{
                          borderColor: `rgba(229, 231, 235, 0.6)`,
                        }}
                      >
                        {/* Corner Glow */}
                        <div 
                          className="absolute -top-12 -right-12 w-28 h-28 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" 
                          style={{ backgroundColor: phase.color }}
                        />
                        
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div 
                              className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-sm flex-shrink-0"
                              style={{ backgroundColor: phase.color }}
                            >
                              <phase.icon size={18} />
                            </div>
                            <span className="text-[10px] font-black px-2.5 py-0.5 rounded-lg uppercase tracking-wider" style={{ backgroundColor: `${phase.color}15`, color: phase.color }}>
                              {phase.tag}
                            </span>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[11px] font-bold tracking-wider uppercase block" style={{ color: phase.color }}>{phase.period}</span>
                            <h3 className="text-lg font-black text-[#071B34] font-display">{phase.title}</h3>
                            <p className="text-[#3A506B] text-xs sm:text-[13px] leading-relaxed font-sans font-medium">
                              {phase.desc}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Connection Dot */}
                    <div className="absolute left-2.5 lg:left-1/2 top-6 lg:top-auto w-7 h-7 flex items-center justify-center z-10 transform -translate-x-1/2 lg:-translate-y-0">
                      <motion.div 
                        whileHover={{ scale: 1.3 }}
                        className="w-3.5 h-3.5 rounded-full border-[3px] border-white shadow-sm transition-all duration-300"
                        style={{ backgroundColor: phase.color }}
                      />
                    </div>

                    {/* Empty Space for Grid Alignment */}
                    <div className="w-[45%] hidden lg:block" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
         SECTION 5 — CORE EXPERTISE GRID
         ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
              <span className="text-xs font-bold text-[#071B34] uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                What We Do Best
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight font-display">
                Core Areas of Expertise
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {EXPERTISE.map((item, idx) => (
              <Reveal key={idx} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group bg-white border border-gray-100 hover:border-gray-200 rounded-2xl p-6 sm:p-7 text-left shadow-apple hover:shadow-lg transition-all duration-300 flex gap-5"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                    style={{
                      backgroundColor: `${item.accent}10`,
                      color: item.accent,
                    }}
                  >
                    <item.icon size={20} />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-[#071B34] font-bold text-sm sm:text-[15px] font-display">
                      {item.title}
                    </h3>
                    <p className="text-black font-semibold text-xs sm:text-[13px] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
         SECTION 6 — TRUST COMMITMENT CTA
         ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-gray-50/50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="space-y-6">
              <span className="text-xs font-bold text-[#7C3AED] uppercase tracking-widest bg-[#7C3AED]/5 px-3 py-1 rounded-full border border-[#7C3AED]/10">
                Delivering Integrity
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071B34] tracking-tight font-display">
                Our Responsible Advisory Commitment
              </h2>
              <p className="text-black font-semibold text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-sans">
                At JIPCS, trust and transparency define our business
                relationships. We coordinate closely with central planning desks
                to guarantee robust project parameters. If we realize a project
                exceeds our capacity to deliver 100% of its anticipated value, we
                proactively assist our clients in sourcing the right firms.
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#071B34] hover:bg-[#7C3AED] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all duration-300 group"
                >
                  <span>Get In Touch</span>
                  <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
