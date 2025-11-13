// src/pages/category/SingleCategory.jsx
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";


import useTheme from "../../stores/useTheme";
import Header from "../home/components/header/Header";
import Categories from "../home/components/categories/Categories";
import SingleCategoryProducts from "./components/SingleCategoryProducts";

export default function SingleCategory() {
  const { category } = useParams();
  const { theme } = useTheme();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const bg = theme === "light" ? "bg-gray-50" : "bg-slate-900";
  const textPrimary = theme === "light" ? "text-gray-900" : "text-white";

  return (
    <div className={`min-h-screen flex flex-col ${bg} ${textPrimary} transition-colors duration-500`}>
      <Header />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex-1 pt-20 pb-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Categories />
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-12"
          >
            <SingleCategoryProducts category={category} />
          </motion.div>
        </div>
      </motion.main>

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