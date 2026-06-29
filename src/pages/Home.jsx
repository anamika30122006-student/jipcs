import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Mail } from "lucide-react";
import Hero from "../sections/Hero";
import ServicesOverview from "../sections/ServicesOverview";
import WhyChooseUs from "../sections/WhyChooseUs";
import Button from "../components/Button";

export const Home = () => {
  return (
    <div className="space-y-0">
      <Hero />
      
      <ServicesOverview />
      
      <WhyChooseUs />

      {/* Connection CTA Section */}
      <section className="py-20 relative bg-gradient-to-b from-slate-900 to-slate-950 overflow-hidden border-t border-slate-900">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest bg-blue-500/5 px-3 py-1 rounded-full border border-blue-500/20">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Get in Touch for a Brighter Connection
          </h2>
          <p className="text-white text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Connect with us to power up your inquiries and brighten the way forward. We coordinate with central planning desks to supply robust project details.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact">
              <Button variant="accent" size="lg" className="w-full sm:w-auto flex items-center justify-center gap-2 group">
                <span>Enquiry Now</span>
                <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <a href="mailto:jinfrapower@gmail.com">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto flex items-center justify-center gap-2">
                <Mail size={16} className="text-blue-400" />
                <span>Email Office</span>
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
