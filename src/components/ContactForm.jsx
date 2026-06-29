import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertTriangle } from "lucide-react";
import { Button } from "./Button";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Your Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Your Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) tempErrors.message = "Message content is required";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <div
      className="
      relative
      overflow-hidden
      rounded-[32px]
      border
      border-gray-150/80
      bg-white/90
      backdrop-blur-2xl
      p-8
      shadow-[0_25px_80px_rgba(7,27,52,0.05)]
      "
    >
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-cyan-500/5 blur-[120px] rounded-full" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-violet-500/5 blur-[120px] rounded-full" />

      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-400 via-violet-500 to-cyan-400" />
      
      <div className="mb-8 text-left">
        <h2 className="text-3xl font-extrabold text-[#071B34]">
          Send Us a Message
        </h2>

        <p className="mt-2 text-black text-sm font-semibold">
          Share your requirements and our team will connect with you shortly.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!submitSuccess ? (
          <motion.form
            key="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="text-left">
                <label htmlFor="name" className="block text-xs font-bold text-black uppercase tracking-wider mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm text-black placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 transition-all ${
                    errors.name ? "border-red-500/50" : "border-gray-200 focus:border-[#7C3AED] focus:bg-white"
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-550 flex items-center gap-1">
                    <AlertTriangle size={12} /> {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="text-left">
                <label htmlFor="email" className="block text-xs font-bold text-black uppercase tracking-wider mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm text-black placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 transition-all ${
                    errors.email ? "border-red-500/50" : "border-gray-200 focus:border-[#7C3AED] focus:bg-white"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-550 flex items-center gap-1">
                    <AlertTriangle size={12} /> {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Subject */}
            <div className="text-left">
              <label htmlFor="subject" className="block text-xs font-bold text-black uppercase tracking-wider mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Inquiry about Transmission Line works"
                className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm text-black placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 transition-all ${
                  errors.subject ? "border-red-500/50" : "border-gray-200 focus:border-[#7C3AED] focus:bg-white"
                }`}
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-red-550 flex items-center gap-1">
                  <AlertTriangle size={12} /> {errors.subject}
                </p>
              )}
            </div>

            {/* Message */}
            <div className="text-left">
              <label htmlFor="message" className="block text-xs font-bold text-black uppercase tracking-wider mb-2">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Details of your requirements..."
                className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm text-black placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 transition-all resize-none ${
                  errors.message ? "border-red-500/50" : "border-gray-200 focus:border-[#7C3AED] focus:bg-white"
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-550 flex items-center gap-1">
                  <AlertTriangle size={12} /> {errors.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full py-3.5 flex items-center justify-center gap-2 group text-base font-semibold cursor-pointer"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 rounded-full border-2 border-white/20 border-t-white animate-spin"></div>
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </motion.form>
        ) : (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-12 flex flex-col items-center text-center space-y-5"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shadow-md">
              <CheckCircle size={36} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-[#071B34]">Inquiry Sent Successfully</h3>
              <p className="text-slate-550 text-sm max-w-md mx-auto leading-relaxed">
                Thank you for reaching out! Nilesh Kr. Adhikari or our office desk will contact you at your email address shortly to discuss your grid requirements.
              </p>
            </div>
            <Button
              variant="secondary"
              onClick={() => setSubmitSuccess(false)}
              className="px-6 py-2 text-xs font-bold"
            >
              Send Another Message
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactForm;
