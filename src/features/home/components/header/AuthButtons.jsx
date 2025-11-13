import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import useTheme from "../../../../stores/useTheme";

export default function AuthButtons() {
  const navigate = useNavigate();
  const { theme } = useTheme();

  const gradient = theme === "light"
    ? "from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
    : "from-blue-500 to-indigo-500 hover:from-blue-400 hover:to-indigo-400";

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => navigate("/login")}
      className={`relative px-6 py-2.5 font-bold text-sm rounded-xl shadow-lg text-white transition-all duration-300 overflow-hidden bg-gradient-to-r ${gradient}`}
    >
      <span className="relative z-10">Login</span>
      <motion.div
        className="absolute inset-0 bg-white/20"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  );
}