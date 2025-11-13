// src/pages/admin/components/PannelHeader.jsx
import { motion } from "framer-motion";
import useTheme from "../../../stores/useTheme";
import ThemeToggle from "../../home/components/header/ThemeToggle";

export default function PannelHeader({ onLogout }) {
  const { theme } = useTheme();

  const headerBg = theme === "light"
    ? "bg-white/80 backdrop-blur-xl shadow-xl border-b border-white/30"
    : "bg-slate-800/80 backdrop-blur-xl shadow-xl border-b border-slate-700/50";

  const textGradient = theme === "light"
    ? "from-indigo-600 to-sky-600"
    : "from-blue-500 to-indigo-500";

  const logoutBtn = theme === "light"
    ? "from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700"
    : "from-pink-500 to-rose-600 hover:from-pink-400 hover:to-rose-500";

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={headerBg}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3"
        >
          <div className="text-3xl">Panel</div>
          <h1 className={`text-2xl font-extrabold bg-gradient-to-r ${textGradient} bg-clip-text text-transparent`}>
            Admin Dashboard
          </h1>
        </motion.div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLogout}
            className={`bg-gradient-to-r ${logoutBtn} text-white font-bold px-6 py-3 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-2`}
          >
            <span>Logout</span>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}