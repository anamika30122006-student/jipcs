import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, Zap } from "lucide-react";

export const Hero = () => {
  const containerRef = useRef(null);

  // Parallax Scroll Transitions (driven by Framer Motion)
  const { scrollY } = useScroll();
  const videoY = useTransform(scrollY, [0, 800], [0, 200]);
  const videoScale = useTransform(scrollY, [0, 800], [1.05, 1.15]);
  const videoOpacity = useTransform(scrollY, [0, 800], [1, 0.45]);

  const textY = useTransform(scrollY, [0, 600], [0, -50]);
  const textOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    // Cinematic Text Entrance Timeline (driven by GSAP)
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(
      ".hero-reveal-line",
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.4, stagger: 0.2, delay: 0.3 }
    )
      .fromTo(
        ".hero-reveal-sub",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2 },
        "-=1.0"
      )
      .fromTo(
        ".hero-reveal-cta",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1 },
        "-=0.9"
      )
      .fromTo(
        ".hero-reveal-stats",
        { scale: 0.96, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2 },
        "-=0.8"
      );
  }, []);

  const stats = [
    { value: "ISO", label: "Certified Excellence", suffix: "ISO 9001:2015 Standards", color: "text-[#7C3AED]" },
    { value: "500+", label: "Grid Kms Erected", suffix: "Transmission Line", color: "text-[#00E5FF]" },
    { value: "100%", label: "Safety Record", suffix: "Zero Incidents", color: "text-emerald-400" },
  ];

  return (
    <section
      ref={containerRef}
      className="relative min-h-[750px] md:h-screen flex items-center justify-center overflow-hidden bg-slate-950 text-white"
    >
      {/* ── Background Drone Video (with parallax) ── */}
      <motion.div
        style={{ y: videoY, scale: videoScale, opacity: videoOpacity }}
        className="absolute inset-0 z-0 select-none pointer-events-none"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="/hero.mp4"
            type="video/mp4"
          />
        </video>
      </motion.div>

      {/* ── Dark Overlay Mask ── */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-slate-950/70 via-slate-950/45 to-slate-950 pointer-events-none" />

      {/* ── Content Container (with parallax) ── */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center pt-28 pb-16"
      >
        {/* Tagline */}
        <div className="overflow-hidden py-1 mb-4">
          <div className="hero-reveal-line inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[#00E5FF] text-xs font-semibold uppercase tracking-wider shadow-sm">
            <Zap size={12} className="animate-pulse" />
            <span>Jharkhand's Digital Grid Consulting</span>
          </div>
        </div>

        {/* Cinematic Headline */}
        <div className="max-w-4xl mx-auto mb-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] font-display">
            <div className="overflow-hidden py-1">
              <span className="hero-reveal-line block">
                Empowering{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] via-[#7C3AED] to-amber-400">
                  Jharkhand
                </span>
              </span>
            </div>
            <div className="overflow-hidden py-1">
              <span className="hero-reveal-line block">Through Technology</span>
            </div>
            <div className="overflow-hidden py-1">
              <span className="hero-reveal-line block">& Innovation</span>
            </div>
          </h1>
        </div>

        {/* Subtitle */}
        <div className="max-w-xl mx-auto mb-10">
          <p className="hero-reveal-sub text-white text-base sm:text-lg lg:text-xl font-normal leading-relaxed font-sans">
            Building the Future Through Digital Excellence.
          </p>
        </div>

        {/* Action Button Row */}
        <div className="hero-reveal-cta flex flex-wrap justify-center gap-4.5 mb-14">
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#7C3AED] via-[#5B21B6] to-[#7C3AED] bg-[length:200%_auto] hover:bg-right text-white text-[13.5px] font-bold shadow-[0_12px_30px_rgba(124,58,237,0.3)] transition-all duration-500 cursor-pointer group focus:outline-none"
            >
              <span>Partner With Us</span>
              <ArrowRight
                size={16}
                className="transform group-hover:translate-x-1 transition-transform duration-350"
              />
              {/* Shimmer Light Streak */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            </motion.button>
          </Link>

          <Link to="/about">
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white text-[13.5px] font-bold backdrop-blur-md transition-all duration-300 cursor-pointer focus:outline-none"
            >
              <span>Learn More</span>
            </motion.button>
          </Link>
        </div>

        {/* ── Stats horizontal overlay row ── */}
        <div className="hero-reveal-stats w-full max-w-4xl mx-auto">
          <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center sm:items-start text-center sm:text-left sm:first:pl-0 sm:pl-8 pt-4 sm:pt-0 first:pt-0"
              >
                <span
                  className={`text-3xl sm:text-4xl font-extrabold font-display leading-none mb-1.5 ${stat.color}`}
                >
                  {stat.value}
                </span>
                <span className="text-white font-bold text-xs uppercase tracking-wide">
                  {stat.label}
                </span>
                <span className="text-white/40 text-[9.5px] font-bold tracking-wider mt-1 uppercase font-sans">
                  {stat.suffix}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Mouse Scroll Down Indicator ── */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none select-none">
        <span className="text-[9px] uppercase tracking-[0.25em] text-white/45 font-extrabold">
          Scroll Down
        </span>
        <div className="w-5.5 h-9 rounded-full border-2 border-white/25 flex justify-center p-1.5">
          <motion.div
            animate={{
              y: [0, 10, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1 h-1 rounded-full bg-white"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
