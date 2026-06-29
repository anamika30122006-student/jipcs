import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, X, ZoomIn } from "lucide-react";
import { galleryData } from "../data/galleryData";
import { fadeIn, staggerContainer } from "../animations/variants";

export const GalleryPage = () => {
  const [filter, setFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);

  const categories = ["All", "Transmission Line", "Power Sector", "Rural Electrification"];

  const filteredData = filter === "All"
    ? galleryData
    : galleryData.filter((item) => item.category === filter);

  return (
    <div className="pt-24 min-h-screen pb-16">
      
      {/* Page Header */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest bg-blue-500/5 px-3 py-1 rounded-full border border-blue-500/20">
          Project Portfolio
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-black-400 tracking-tight leading-tight font-sans">
          Jharkhand Infra Power Gallery
        </h1>
        <p className="text-black text-sm max-w-2xl mx-auto leading-relaxed font-semibold">
          Jharkhand Infra Power stands at the forefront of excellence. Our commitment to reliable power supply, cutting-edge technology, and a skilled team sets us apart.
        </p>
      </section>

      {/* Categories Filter Selector */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center flex-wrap gap-2.5 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              filter === cat
                ? "bg-blue-600 border border-blue-500 text-white shadow-lg shadow-blue-500/10"
                : "bg-slate-900 border border-slate-800/80 text-white hover:text-slate-200 hover:border-slate-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid Portfolio */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          layout
          variants={staggerContainer(0.1, 0.05)}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredData.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedItem(item)}
                className="glass-panel rounded-2xl border border-slate-800 overflow-hidden cursor-pointer group shadow-lg relative"
              >
                {/* Image Wrap */}
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-slate-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-blue-600/90 border border-blue-500 text-white flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <Eye size={18} />
                    </div>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-5 text-left space-y-1.5">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">
                    {item.category}
                  </span>
                  <h3 className="text-white font-bold text-base leading-tight group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-white/90 text-xs leading-relaxed line-clamp-2">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Image Modal Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-950/80 hover:bg-slate-950 border border-slate-850 hover:border-slate-800 text-white hover:text-white flex items-center justify-center transition-all shadow-md"
              >
                <X size={16} />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-950">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 text-left space-y-2 bg-gradient-to-b from-slate-900 to-slate-950">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                  {selectedItem.category}
                </span>
                <h3 className="text-xl font-extrabold text-white">
                  {selectedItem.title}
                </h3>
                <p className="text-white text-sm leading-relaxed">
                  {selectedItem.desc}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default GalleryPage;
