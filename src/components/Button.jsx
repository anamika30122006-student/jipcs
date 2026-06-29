import React from "react";
import { motion } from "framer-motion";

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
  disabled = false,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#7C3AED]/40 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

  const variants = {
    primary: "bg-[#071B34] hover:bg-[#0c2e56] text-white shadow-sm border border-[#071B34]/10 hover:shadow-md",
    secondary: "bg-white hover:bg-gray-550 text-[#111827] border border-gray-200 shadow-sm hover:border-gray-300",
    accent: "bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-sm hover:shadow-[#7C3AED]/15 hover:shadow-md",
    cyan: "bg-[#00E5FF] hover:bg-[#00d4ec] text-[#071B34] font-bold shadow-sm",
    outline: "bg-transparent border border-[#071B34]/20 hover:border-[#071B34] text-[#071B34] hover:bg-[#071B34]/5",
    ghost: "bg-transparent hover:bg-gray-100 text-[#111827]"
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3.5 text-base"
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ y: -1, transition: { duration: 0.1 } }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
