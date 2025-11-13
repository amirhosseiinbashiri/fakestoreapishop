// src/pages/cart/components/CartItem.jsx
import { motion } from "framer-motion";
import { IoAddCircle, IoRemoveCircle, IoTrash } from "react-icons/io5";

import useCart from "../../../stores/useCart";
import useTheme from "../../../stores/useTheme";

export default function CartItem({ id, image, title, category, price, count }) {
  const { theme } = useTheme();
  const { increase, decrease, remove } = useCart();

  const bgCard = theme === "light" ? "bg-white/80" : "bg-slate-800/80";
  const border = theme === "light" ? "border-gray-200" : "border-slate-700";
  const textPrimary = theme === "light" ? "text-gray-900" : "text-white";
  const textSecondary = theme === "light" ? "text-gray-600" : "text-gray-400";
  const accent = theme === "light" ? "text-blue-600" : "text-blue-400";
  const gradient = theme === "light" ? "from-blue-500/5 to-indigo-500/5" : "from-blue-400/10 to-indigo-400/10";
  const bar = theme === "light" ? "from-blue-600 to-indigo-600" : "from-blue-500 to-indigo-500";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      whileHover={{ scale: 1.01 }}
      className={`group relative rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 p-5 border ${border} ${bgCard} backdrop-blur-md overflow-hidden`}
    >
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-r ${gradient}`} />

      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-5 flex-1">
          <div className={`relative w-24 h-24 rounded-2xl shadow-lg p-3 flex items-center justify-center overflow-hidden ${theme === "light" ? "bg-gray-50" : "bg-slate-700"}`}>
            <img src={image} alt={title} className="w-full h-full object-contain drop-shadow-md" />
          </div>

          <div className="space-y-1 flex-1">
            <h3 className={`font-bold text-lg line-clamp-2 group-hover:${accent} transition-colors ${textPrimary}`}>
              {title}
            </h3>
            <p className={`text-sm font-medium px-3 py-1 rounded-full inline-block ${theme === "light" ? "bg-blue-100 text-blue-700" : "bg-blue-900/30 text-blue-400"}`}>
              {category}
            </p>
            <p className={`${textSecondary}`}>${price.toFixed(2)} each</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className={`flex items-center rounded-full p-1 shadow-inner ${theme === "light" ? "bg-gray-100" : "bg-slate-700"}`}>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => decrease(id)}
              className={`${accent} transition-colors`}
            >
              <IoRemoveCircle size={28} />
            </motion.button>
            <motion.span
              key={count}
              layout
              className={`mx-3 min-w-[2.5rem] font-bold text-xl ${accent} text-center`}
            >
              {count}
            </motion.span>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => increase(id)}
              className={`${accent} transition-colors`}
            >
              <IoAddCircle size={28} />
            </motion.button>
          </div>

          <div className="text-right min-w-[100px] space-y-1">
            <p className={`text-2xl font-extrabold bg-gradient-to-r ${theme === "light" ? "from-blue-600 to-indigo-600" : "from-blue-500 to-indigo-500"} bg-clip-text text-transparent`}>
              ${(price * count).toFixed(2)}
            </p>
            <motion.button
              whileHover={{ scale: 1.2, rotate: 15 }}
              whileTap={{ scale: 0.8 }}
              onClick={() => remove(id)}
              className={`${textSecondary} hover:text-red-500 transition-all`}
            >
              <IoTrash size={22} />
            </motion.button>
          </div>
        </div>
      </div>

    </motion.div>
  );
}