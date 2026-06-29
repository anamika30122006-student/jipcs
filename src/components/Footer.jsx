import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { contactData } from "../data/contactData";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071B34] border-t border-white/5 pt-16 pb-8 text-left text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand/About */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3 text-white font-extrabold text-xl tracking-wider group">
              <img
                src="/logo.webp"
                alt="JIPCS Logo"
                className="w-14 h-14 object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div className="flex flex-col">
                <span className="text-lg font-black leading-none uppercase tracking-wide">JIPCS</span>
                <span className="text-[8.5px] text-white/65 font-bold uppercase tracking-widest leading-none mt-1.5">Jharkhand Infra Power</span>
              </div>
            </Link>
            <p className="text-white text-sm leading-relaxed font-sans">
              Jharkhand Infra Power Consultancy Services (JIPCS) is a renowned leader in Power & Business Consulting, specializing in Government Projects and Infrastructure.
            </p>
            <div className="flex space-x-3 pt-2">
              {/* Facebook */}
              <a 
                href={contactData.socials.facebook} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:bg-[#7C3AED] hover:border-[#7C3AED] text-white hover:text-white flex items-center justify-center transition-all shadow-sm"
                aria-label="Facebook"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              {/* Twitter / X */}
              <a 
                href={contactData.socials.twitter} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:bg-[#7C3AED] hover:border-[#7C3AED] text-white hover:text-white flex items-center justify-center transition-all shadow-sm"
                aria-label="Twitter"
              >
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              {/* LinkedIn */}
              <a 
                href={contactData.socials.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:bg-[#7C3AED] hover:border-[#7C3AED] text-white hover:text-white flex items-center justify-center transition-all shadow-sm"
                aria-label="LinkedIn"
              >
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-wider mb-5 font-display border-b border-white/10 pb-2.5">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-white hover:text-[#00E5FF] text-sm font-semibold transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-white hover:text-[#00E5FF] text-sm font-semibold transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/gallery" className="text-white hover:text-[#00E5FF] text-sm font-semibold transition-colors">Gallery</Link>
              </li>
              <li>
                <Link to="/contact" className="text-white hover:text-[#00E5FF] text-sm font-semibold transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-wider mb-5 font-display border-b border-white/10 pb-2.5">Services</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/services/transmission-line" className="text-white hover:text-[#00E5FF] text-sm font-semibold transition-colors">Transmission Line</Link>
              </li>
              <li>
                <Link to="/services/power-sector" className="text-white hover:text-[#00E5FF] text-sm font-semibold transition-colors">Power Sector</Link>
              </li>
              <li>
                <Link to="/services/rural-electrification-sector" className="text-white hover:text-[#00E5FF] text-sm font-semibold transition-colors">Rural Electrification</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-wider mb-5 font-display border-b border-white/10 pb-2.5">Office Address</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-white text-sm">
                <MapPin size={18} className="text-[#00E5FF] flex-shrink-0 mt-0.5" />
                <span>{contactData.address}</span>
              </li>
              <li className="flex items-center space-x-3 text-white text-sm">
                <Phone size={18} className="text-[#00E5FF] flex-shrink-0" />
                <div className="flex flex-col">
                  <a href={`tel:${contactData.ceo.phone}`} className="hover:text-[#00E5FF] font-bold transition-colors text-white">
                    {contactData.ceo.formattedPhone} (CEO)
                  </a>
                  <a href={`tel:${contactData.alternatePhone.phone}`} className="hover:text-[#00E5FF] transition-colors text-xs text-white/60 font-medium">
                    Alt: {contactData.alternatePhone.formattedPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-white text-sm">
                <Mail size={18} className="text-[#00E5FF] flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <a href={`mailto:${contactData.emails.primary}`} className="hover:text-[#00E5FF] font-bold transition-colors text-white">
                    {contactData.emails.primary}
                  </a>
                  <a href={`mailto:${contactData.emails.md}`} className="hover:text-[#00E5FF] transition-colors text-xs text-white/60 font-medium">
                    {contactData.emails.md} (MD Desk)
                  </a>
                  <a href={`mailto:${contactData.emails.office}`} className="hover:text-[#00E5FF] transition-colors text-xs text-white/60 font-medium">
                    {contactData.emails.office} (Office Desk)
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white">
          <p>
            Copyright © {currentYear} JIPCS. All Rights Reserved. | Designed by{" "}
            <a
              href="https://jharkhanditsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00E5FF] font-extrabold hover:text-white transition-all duration-300 drop-shadow-[0_0_9px_rgba(0,229,255,0.85)] hover:drop-shadow-[0_0_15px_rgba(0,229,255,1)] ml-1"
            >
              Jharkhand IT Solutions
            </a>
          </p>
          <p className="mt-2 md:mt-0 font-medium">
            Designed with excellence. Empowering Jharkhand's Grid.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
