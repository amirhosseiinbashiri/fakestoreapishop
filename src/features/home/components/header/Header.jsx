import { motion } from "framer-motion";

import useTheme from "../../../../stores/useTheme";
import Logo from "./Logo";
import Navbar from "./Navbar";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const { theme } = useTheme();

  const bg = theme === "light" ? "bg-white/80 border-gray-200" : "bg-slate-800/80 border-slate-700";

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-lg ${bg} border-b shadow-sm transition-all duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Logo />
        <div className="flex items-center gap-4">
          <Navbar />
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
}