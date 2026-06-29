import React from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  ExternalLink,
} from "lucide-react";

import { contactData } from "../data/contactData";
import ContactForm from "../components/ContactForm";

export const ContactPage = () => {
  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=105%2FD+Mandir+Marg+Road+No+1+Ashok+Nagar+Ranchi+Jharkhand";

  return (
    <div className="relative min-h-screen pt-24 pb-20 overflow-hidden bg-white text-slate-900">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-violet-500/5 blur-[140px] rounded-full pointer-events-none" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#071B34 1px, transparent 1px), linear-gradient(90deg,#071B34 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="
          relative
          overflow-hidden
          rounded-[36px]
          border
          border-slate-800
          bg-gradient-to-br
          from-[#071B34]
          via-[#0B2348]
          to-[#071B34]
          px-8
          py-16
          lg:px-16
          text-center
          shadow-[0_25px_80px_rgba(0,0,0,0.2)]
          "
        >

          {/* Hero Glow */}
          <div className="absolute -top-20 left-10 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full" />
          <div className="absolute -bottom-20 right-10 w-72 h-72 bg-violet-500/20 blur-[120px] rounded-full" />

          <div className="relative z-10">

            <span
              className="
              inline-flex
              items-center
              px-4
              py-2
              rounded-full
              text-xs
              font-bold
              uppercase
              tracking-[0.25em]
              bg-white/5
              border
              border-white/10
              text-cyan-300
              "
            >
              Get In Touch
            </span>

            <h1
              className="
              mt-6
              text-4xl
              md:text-5xl
              lg:text-6xl
              font-black
              text-white
              leading-tight
              "
            >
              Contact Jharkhand Infra Power
            </h1>

            <p
              className="
              mt-5
              text-white
              max-w-2xl
              mx-auto
              text-base
              md:text-lg
              leading-relaxed
              "
            >
              Connect with us to power up your inquiries and brighten
              the way forward.
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-10">

              <div className="text-center">
                <h3 className="text-3xl font-black text-cyan-400">
                  ISO
                </h3>
                <p className="text-white text-sm font-bold">
                  Certified Standards
                </p>
              </div>

              <div className="text-center">
                <h3 className="text-3xl font-black text-violet-400">
                  100+
                </h3>
                <p className="text-white text-sm font-bold">
                  Projects Delivered
                </p>
              </div>

              <div className="text-center">
                <h3 className="text-3xl font-black text-cyan-400">
                  24/7
                </h3>
                <p className="text-white text-sm font-bold">
                  Client Support
                </p>
              </div>

            </div>
          </div>
        </motion.div>
      </section>

      {/* MAIN GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-12 gap-8">

          {/* LEFT SIDE */}
          <div className="lg:col-span-5 space-y-6">
                      {/* Executive Desk */}
            <motion.div
              whileHover={{ y: -4 }}
              className="
              relative
              overflow-hidden
              rounded-[28px]
              border
              border-gray-150/80
              bg-white/90
              backdrop-blur-xl
              p-7
              shadow-[0_20px_50px_rgba(7,27,52,0.04)]
              "
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-violet-500" />

              <h3 className="text-lg font-extrabold text-[#071B34] mb-6">
                Executive Desk
              </h3>

              <div className="space-y-5">

                <div className="flex items-start gap-4 text-left">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500">
                    <Phone size={18} />
                  </div>

                  <div>
                    <span className="text-xs uppercase tracking-wider text-black block font-bold">
                      CEO Phone
                    </span>

                    <a
                      href={`tel:${contactData.ceo.phone}`}
                      className="text-[#071B34] font-extrabold hover:text-[#7C3AED] transition-colors"
                    >
                      {contactData.ceo.formattedPhone}
                    </a>

                    <p className="text-black text-sm mt-1 font-semibold">
                      Nilesh Kr. Adhikari (CEO)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 text-left">
                  <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-500">
                    <Phone size={18} />
                  </div>

                  <div>
                    <span className="text-xs uppercase tracking-wider text-black block font-bold">
                      Alternate Line
                    </span>

                    <a
                      href={`tel:${contactData.alternatePhone.phone}`}
                      className="text-[#071B34] font-extrabold hover:text-[#7C3AED] transition-colors"
                    >
                      {contactData.alternatePhone.formattedPhone}
                    </a>

                    <p className="text-black text-sm mt-1 font-semibold">
                      Office Desk
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Email Channels */}
            <motion.div
              whileHover={{ y: -4 }}
              className="
              relative
              overflow-hidden
              rounded-[28px]
              border
              border-gray-150/80
              bg-white/90
              backdrop-blur-xl
              p-7
              shadow-[0_20px_50px_rgba(7,27,52,0.04)]
              "
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-cyan-400" />

              <h3 className="text-lg font-extrabold text-[#071B34] mb-6">
                Email Channels
              </h3>

              <div className="space-y-5">

                <div className="flex items-start gap-4 text-left">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500">
                    <Mail size={18} />
                  </div>

                  <div>
                    <span className="text-xs uppercase tracking-wider text-black block font-bold">
                      Primary Contact
                    </span>

                    <a
                      href={`mailto:${contactData.emails.primary}`}
                      className="text-[#071B34] font-extrabold hover:text-[#7C3AED] break-all transition-colors"
                    >
                      {contactData.emails.primary}
                    </a>
                  </div>
                </div>

                <div className="space-y-3 pt-2 text-left">

                  <a
                    href={`mailto:${contactData.emails.md}`}
                    className="block text-black hover:text-[#7C3AED] transition-colors text-sm font-extrabold"
                  >
                    {contactData.emails.md} (MD Desk)
                  </a>

                  <a
                    href={`mailto:${contactData.emails.office}`}
                    className="block text-black hover:text-[#7C3AED] transition-colors text-sm font-extrabold"
                  >
                    {contactData.emails.office} (Office Desk)
                  </a>

                </div>

              </div>
            </motion.div>

            {/* Headquarters */}
            <motion.div
              whileHover={{ y: -4 }}
              className="
              relative
              overflow-hidden
              rounded-[28px]
              border
              border-gray-150/80
              bg-white/90
              backdrop-blur-xl
              p-7
              shadow-[0_20px_50px_rgba(7,27,52,0.04)]
              "
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-violet-500 to-cyan-400" />

              <h3 className="text-lg font-extrabold text-[#071B34] mb-6">
                Headquarters
              </h3>

              <div className="flex items-start gap-4 text-left">

                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500">
                  <MapPin size={18} />
                </div>

                <div>
                  <span className="text-xs uppercase tracking-wider text-black block font-bold">
                    Street Address
                  </span>

                  <p className="text-black leading-relaxed mt-2 text-sm font-bold">
                    {contactData.address}
                  </p>
                </div>

              </div>

              {/* Premium Map Card */}
              <div className="mt-6 overflow-hidden rounded-2xl border border-gray-150">

                <div className="h-56 relative bg-gray-100">
                  <iframe
                    title="Jharkhand Infra Power Headquarters Location"
                    src="https://maps.google.com/maps?q=105%2FD%20Mandir%20Marg%2C%20Road%20No%201%2C%20Ashok%20Nagar%2C%20Ranchi%2C%20Jharkhand&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>

                <div className="p-4 bg-gray-50/50">
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                    flex
                    items-center
                    justify-center
                    gap-2
                    py-3
                    rounded-xl
                    bg-[#071B34]/5
                    border
                    border-[#071B34]/10
                    text-[#071B34]
                    hover:bg-[#071B34]/10
                    transition-all
                    text-xs
                    font-bold
                    shadow-sm
                    "
                  >
                    Open in Google Maps
                    <ExternalLink size={14} />
                  </a>
                </div>

              </div>
            </motion.div>

          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-7 relative">

            <div className="absolute -top-10 -right-10 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full" />

            <ContactForm />

          </div>

        </div>

      </section>

    </div>
  );
};

export default ContactPage;