import { motion } from "framer-motion";
import { BsSunFill, BsMoonStarsFill } from "react-icons/bs";

import useTheme from "../../../../stores/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className={`p-2 rounded-full border shadow-sm transition-all ${
        theme === "light"
          ? "border-gray-300 bg-white/80 hover:bg-gray-50"
          : "border-slate-600 bg-slate-700/80 hover:bg-slate-600"
      }`}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <BsSunFill className="text-amber-400" size={20} />
      ) : (
        <BsMoonStarsFill className="text-blue-600" size={18} />
      )}
    </motion.button>
  );
}