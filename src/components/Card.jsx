import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

export const Card = ({
  title,
  description,
  iconName,
  className = "",
  delay = 0,
  children,
  onClick,
  ...props
}) => {
  const IconComponent = iconName ? Icons[iconName] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ 
        y: -4, 
        borderColor: "rgba(7, 27, 52, 0.1)",
        boxShadow: "0 20px 40px -15px rgba(0,0,0,0.06)"
      }}
      onClick={onClick}
      className={`bg-white border border-gray-100/80 p-6 rounded-2xl shadow-apple transition-all duration-350 text-left ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      {...props}
    >
      {IconComponent && (
        <div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-[#7C3AED] mb-5 shadow-sm">
          <IconComponent size={20} />
        </div>
      )}
      {title && <h3 className="text-base font-bold text-[#111827] mb-1.5 tracking-tight font-display">{title}</h3>}
      {description && <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-4">{description}</p>}
      {children}
    </motion.div>
  );
};

export default Card;
