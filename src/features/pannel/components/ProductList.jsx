import ProductItem from "./ProductItem";
import { motion } from "framer-motion";
import useTheme from "../../../stores/useTheme";

export default function ProductList({ data, isLoading, isError, onUpdate, onDelete }) {
  const { theme } = useTheme();

  const cardBg = theme === "light" ? "bg-white/80" : "bg-slate-800/80";
  const border = theme === "light" ? "border-white/50" : "border-slate-700/50";
  const titleGradient = theme === "light" ? "from-indigo-600 to-sky-600" : "from-blue-500 to-indigo-500";
  const scrollbarThumb = theme === "light" ? "scrollbar-thumb-indigo-400" : "scrollbar-thumb-blue-500";

  if (isLoading)
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`${cardBg} backdrop-blur-xl p-8 rounded-3xl shadow-2xl ${border}`}
      >
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className={`w-6 h-6 border-2 ${theme === "light" ? "border-indigo-500" : "border-blue-500"} border-t-transparent rounded-full`}
          />
          <span className={`${theme === "light" ? "text-gray-600" : "text-gray-400"} font-medium`}>Loading products...</span>
        </div>
      </motion.div>
    );

  if (isError)
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`${theme === "light" ? "bg-red-50 text-red-600 border-red-200" : "bg-red-900/30 text-red-400 border-red-800"} p-8 rounded-3xl shadow-xl border text-center`}
      >
        <p className="font-bold text-lg">Failed to load products</p>
      </motion.div>
    );

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 }}
      className={`${cardBg} backdrop-blur-2xl rounded-3xl shadow-2xl ${border} overflow-hidden h-[790px] flex flex-col`}
    >
      <div className={`p-6 ${theme === "light" ? "border-b border-gray-100" : "border-b border-slate-700"}`}>
        <h2 className={`text-xl font-extrabold bg-gradient-to-r ${titleGradient} bg-clip-text text-transparent`}>
          All Products
        </h2>
      </div>

      <div className={`flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin ${scrollbarThumb} scrollbar-track-gray-100`}>
        {data?.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <ProductItem product={p} onUpdate={() => onUpdate(p.id)} onDelete={() => onDelete(p.id)} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}