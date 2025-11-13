import { motion } from "framer-motion";
import useTheme from "../../../stores/useTheme";

export default function ProductItem({ product, onUpdate, onDelete }) {
  const { theme } = useTheme();

  const cardBg = theme === "light" ? "bg-white" : "bg-slate-800";
  const border = theme === "light" ? "border-gray-100" : "border-slate-700";
  const textPrimary = theme === "light" ? "text-gray-800" : "text-white";
  const textSecondary = theme === "light" ? "text-gray-500" : "text-gray-400";
  const hoverGradient = theme === "light" ? "from-indigo-500/5 to-sky-500/5" : "from-blue-500/10 to-indigo-500/10";
  const titleHover = theme === "light" ? "group-hover:text-indigo-700" : "group-hover:text-blue-400";
  const priceGradient = theme === "light" ? "from-indigo-600 to-sky-600" : "from-blue-500 to-indigo-500";
  const categoryBg = theme === "light" ? "bg-indigo-50 text-indigo-600" : "bg-blue-900/30 text-blue-400";
  const editBtn = theme === "light" ? "from-amber-500 to-orange-600" : "from-orange-500 to-amber-600";
  const deleteBtn = theme === "light" ? "from-rose-500 to-pink-600" : "from-pink-500 to-rose-600";
  const barGradient = theme === "light" ? "from-indigo-500 to-sky-500" : "from-blue-500 to-indigo-500";

  return (
    <motion.div
      whileHover={{ scale: 1.02, shadow: "0 20px 40px rgba(0,0,0,0.1)" }}
      className={`group relative ${cardBg} rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-5 ${border} overflow-hidden`}
    >
      <div className={`absolute inset-0 bg-gradient-to-r ${hoverGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className={`relative flex-shrink-0 w-24 h-24 ${theme === "light" ? "bg-gradient-to-br from-gray-50 to-white" : "bg-gradient-to-br from-slate-700 to-slate-800"} rounded-xl shadow-lg p-3 flex items-center justify-center overflow-hidden`}
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-contain drop-shadow-md"
            />
          </motion.div>

          <div className="space-y-1.5 min-w-0 flex-1">
            <h3 className={`font-bold text-base ${textPrimary} ${titleHover} transition-colors line-clamp-1`}>
              {product.title.length > 25 ? `${product.title.slice(0, 25)}...` : product.title}
            </h3>
            <p className={`text-xs ${textSecondary} line-clamp-1`}>
              {product.description || "No description"}
            </p>
            <div className="flex items-center gap-2">
              <span className={`text-lg font-extrabold bg-gradient-to-r ${priceGradient} bg-clip-text text-transparent`}>
                ${product.price.toFixed(2)}
              </span>
              <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${categoryBg}`}>
                {product.category}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-center">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={onUpdate}
            className={`px-4 py-2 bg-gradient-to-r ${editBtn} text-white font-bold text-sm rounded-lg shadow-md hover:shadow-lg transition-all duration-300 whitespace-nowrap`}
          >
            Edit
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={onDelete}
            className={`px-4 py-2 bg-gradient-to-r ${deleteBtn} text-white font-bold text-sm rounded-lg shadow-md hover:shadow-lg transition-all duration-300 whitespace-nowrap`}
          >
            Delete
          </motion.button>
        </div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${barGradient} origin-left`}
      />
    </motion.div>
  );
}