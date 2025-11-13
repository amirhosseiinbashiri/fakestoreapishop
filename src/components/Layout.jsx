import { Outlet, ScrollRestoration } from "react-router-dom";
import { motion } from "framer-motion";

import useTheme from "../stores/useTheme";
import Footer from "../features/home/components/footer/Footer";
import AboutMapSection from "../features/home/components/AboutMapSection";

export default function Layout() {
  const { theme } = useTheme();

  const bg = theme === "light" ? "bg-gray-50 text-gray-900" : "bg-slate-900 text-gray-100";

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${bg}`}>
      <ScrollRestoration />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="flex-1 flex flex-col px-4 sm:px-6 lg:px-8 py-8"
      >
        <Outlet />
      </motion.main>
      <AboutMapSection />
      <Footer />
    </div>
  );
}