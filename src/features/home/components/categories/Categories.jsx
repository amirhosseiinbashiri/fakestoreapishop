import { useRef } from "react";
import { motion } from "framer-motion";

import useGetAllCategories from "../../../../hooks/useGetAllCategories";
import useTheme from "../../../../stores/useTheme";
import Search from "./Search";
import CategoryButton from "./CategoryButton";

export default function Categories() {
  const { theme } = useTheme();
  const { data, isLoading, isError } = useGetAllCategories();
  const scrollRef = useRef(null);

  const bg = theme === "light" ? "bg-white/80 border-gray-200" : "bg-slate-800/80 border-slate-700";

  if (isLoading) {
    return (
      <div className="flex gap-3 overflow-hidden py-2 px-1">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={`h-10 w-28 rounded-full animate-pulse ${theme === "light" ? "bg-gray-200" : "bg-slate-700"}`}
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`text-center font-medium py-3 px-6 rounded-xl border ${
          theme === "light"
            ? "text-red-600 bg-red-50 border-red-200"
            : "text-red-400 bg-red-900/20 border-red-800"
        }`}
      >
        Error loading categories
      </motion.p>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`w-full flex flex-col md:flex-row justify-between items-center gap-6 rounded-2xl shadow-xl backdrop-blur-xl py-5 px-6 sm:px-8 transition-all duration-300 ${bg} border`}
    >
      <div
        ref={scrollRef}
        className="flex items-center gap-3 overflow-x-auto scrollbar-hide w-full md:w-auto py-1 px-4"
      >
        <CategoryButton label="All" />
        {data?.map((cat) => (
          <CategoryButton key={cat} label={cat} />
        ))}
      </div>

      <Search />
    </motion.div>
  );
}