import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import useTheme from "../../stores/useTheme";
import Header from "./components/header/Header";
import Categories from "./components/categories/Categories";
import Products from "./components/products/Products";

export default function Home() {
  const { theme } = useTheme();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const bg = theme === "light" ? "bg-gray-50 text-gray-900" : "bg-slate-900 text-gray-100";
  const gradient = theme === "light" ? "from-blue-500/15" : "from-blue-400/20";

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${bg}`}>
      <Header />

      <main className="flex-1 pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <Categories />
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-12"
          >
            <Products />
          </motion.section>
        </div>
      </main>

      <div className={`absolute bottom-0 left-0 w-full h-48 pointer-events-none blur-3xl opacity-50 transition-opacity duration-500 bg-gradient-to-t ${gradient} via-transparent`} />

      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`fixed bottom-8 right-8 z-50 p-3 w-12 h-12 flex justify-center items-center rounded-full shadow-xl backdrop-blur-md border transition-all duration-300 ${
            theme === "light"
              ? "bg-white/90 border-gray-200 text-blue-600"
              : "bg-slate-800/90 border-slate-700 text-blue-400"
          }`}
          aria-label="Back to top"
        >
          <span className="text-xl font-bold">↑</span>
        </motion.button>
      )}
    </div>
  );
}