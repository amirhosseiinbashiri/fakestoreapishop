import { motion } from "framer-motion";
import { IoSearch, IoClose } from "react-icons/io5";

import useFilter from "../../../../stores/useFilter";
import useTheme from "../../../../stores/useTheme";

export default function Search() {
  const { theme } = useTheme();
  const { search, setSearch } = useFilter();

  const bg = theme === "light" ? "bg-white/80 border-gray-300" : "bg-slate-700/80 border-slate-600";
  const text = theme === "light" ? "text-gray-900" : "text-white";
  const placeholder = theme === "light" ? "placeholder-gray-500" : "placeholder-gray-400";
  const focus = theme === "light" ? "focus:border-blue-500 focus:ring-blue-500" : "focus:border-blue-400 focus:ring-blue-400";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="relative w-full max-w-xs md:max-w-sm"
    >
      <div className="relative">
        <IoSearch
          size={22}
          className={`absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
            theme === "light" ? "text-gray-500" : "text-gray-400"
          }`}
        />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className={`w-full h-12 pl-12 pr-10 text-base font-medium rounded-full outline-none transition-all duration-300 ${bg} ${text} ${placeholder} ${focus} border focus:ring-2 focus:shadow-md`}
        />

        {search && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setSearch("")}
            className={`absolute right-3 top-1/2 -translate-y-1/2 transition-colors ${
              theme === "light" ? "text-gray-500 hover:text-red-500" : "text-gray-400 hover:text-red-400"
            }`}
            aria-label="Clear search"
          >
            <IoClose size={20} />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}