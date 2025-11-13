import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import useTheme from "../../../../stores/useTheme";

export default function CategoryButton({ label }) {
  const navigate = useNavigate();
  const { theme } = useTheme();

  const handleClick = useCallback(() => {
    label === "All" ? navigate("/") : navigate(`/category/${label}`);
  }, [label, navigate]);

  const bg = theme === "light" ? "bg-white/70 border-gray-300" : "bg-slate-700/70 border-slate-600";
  const text = theme === "light" ? "text-gray-800" : "text-gray-200";
  const hover = theme === "light" ? "hover:bg-white/90 hover:border-blue-500 hover:text-blue-600" : "hover:bg-slate-700/90 hover:border-blue-400 hover:text-blue-400";

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      className={`px-6 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all duration-300 border shadow-sm hover:shadow-md ${bg} ${text} ${hover}`}
    >
      {label}
    </motion.button>
  );
}