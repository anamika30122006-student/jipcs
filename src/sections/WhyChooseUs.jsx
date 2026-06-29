import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Users, Award } from "lucide-react";

export const WhyChooseUs = () => {
  const pillars = [
    {
      title: "Reliable Supply",
      desc: "Committed to maintaining optimal grids that deliver electricity consistently.",
      icon: ShieldCheck,
      color: "text-[#00E5FF] bg-[#00E5FF]/10 border-[#00E5FF]/20"
    },
    {
      title: "Advanced Technology",
      desc: "Employing premium installation techniques (OPGW, ADSS, step-down grids).",
      icon: Cpu,
      color: "text-[#7C3AED] bg-[#7C3AED]/10 border-[#7C3AED]/20"
    },
    {
      title: "Skilled Team",
      desc: "Highly qualified engineers specializing in high-voltage grid corridors.",
      icon: Users,
      color: "text-[#3B82F6] bg-[#3B82F6]/10 border-[#3B82F6]/20"
    },
    {
      title: "Proven Excellence",
      desc: "A trusted advisor to government entities and corporate infrastructure projects.",
      icon: Award,
      color: "text-[#10B981] bg-[#10B981]/10 border-[#10B981]/20"
    }
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-white">

      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#071B34 1px, transparent 1px), linear-gradient(90deg, #071B34 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#7C3AED]/10 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#00E5FF]/10 blur-[140px] rounded-full" />

      {/* Background Power Image */}
      <img
        src="/transmission_line_bg.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-[0.04] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid lg:grid-cols-12 gap-14 items-center">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-6">

            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-4 py-2 rounded-full text-xs font-bold tracking-[0.25em] uppercase text-[#7C3AED] border border-[#7C3AED]/20 bg-[#7C3AED]/5"
            >
              Our Value Proposition
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-6 text-4xl lg:text-5xl font-black text-[#071B34] font-display leading-tight"
            >
              Why Choose Jharkhand Infra Power
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-[17px] leading-relaxed text-[#3A506B] font-medium font-sans"
            >
              Pioneering next-generation grid networks and advisory solutions, we bridge the gap between technical complexity and regional infrastructure development. JIPCS is committed to engineering transmission systems with uncompromising safety standards, robust compliance protocols, and sustainability-first engineering. By integrating advanced technology and state-wide mobilization, we ensure that power grids are built to endure, scale, and power the future.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 pl-5 border-l-4 border-[#7C3AED]"
            >
              <p className="text-[#071B34] font-semibold text-[15px] leading-relaxed">
                With an unwavering dedication to rural electrification and
                industrial growth, we light up lives and empower progress.
                Make the smart choice – trust Jharkhand Infra Power for a
                brighter, more connected future.
              </p>
            </motion.div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-10">

              <div>
                <h3 className="text-3xl font-extrabold text-[#071B34]">
                  500+
                </h3>
                <p className="text-sm text-black font-semibold">
                  Grid KMs
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-[#071B34]">
                  100+
                </h3>
                <p className="text-sm text-black font-semibold">
                  Projects
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-[#071B34]">
                  ISO
                </h3>
                <p className="text-sm text-black font-semibold">
                  Certified Standards
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT CARDS */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-6">

            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.02
                  }}
                  className="group relative overflow-hidden rounded-3xl border border-gray-150 bg-white/80 backdrop-blur-xl p-6 shadow-[0_20px_50px_rgba(7,27,52,0.03)] transition-all duration-500"
                >

                  {/* Top Gradient */}
                  <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[#7C3AED] via-[#00E5FF] to-[#7C3AED]" />

                  {/* Hover Glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#7C3AED]/5 via-transparent to-[#00E5FF]/5" />

                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-5 ${pillar.color}`}
                  >
                    <Icon size={20} />
                  </div>

                  <h3 className="text-lg font-bold text-[#071B34] font-display mb-3">
                    {pillar.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#3A506B] font-semibold">
                    {pillar.desc}
                  </p>

                </motion.div>
              );
            })}

          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;