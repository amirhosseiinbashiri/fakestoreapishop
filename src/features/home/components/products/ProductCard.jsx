import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import useTheme from "../../../../stores/useTheme";
import AddToCartButton from "./AddToCartButton";
import WishlistButton from "./WishlistButton";

export default function ProductCard({ id, title, category, price, image }) {
  const navigate = useNavigate();
  const { theme } = useTheme();

  const handleClick = useCallback(() => navigate(`/product/${id}`), [id, navigate]);
  const shortTitle = title.length > 30 ? `${title.slice(0, 30)}...` : title;

  const bgGradient = theme === "light"
    ? "bg-gradient-to-br from-gray-50 to-gray-100"
    : "bg-gradient-to-br from-slate-800 to-slate-900";

  const cardBg = theme === "light" ? "bg-white/70" : "bg-slate-800/70";

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className="group relative rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
    >
      <div className={`relative h-64 p-6 flex items-center justify-center ${bgGradient}`}>
        <img
          src={image}
          alt={title}
          className="max-h-48 object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <div className={`p-5 space-y-3 ${cardBg} backdrop-blur-xl`}>
        <div className="flex justify-between items-start">
          <h3 className={`text-lg font-bold line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors ${theme === "light" ? "text-gray-900" : "text-white"}`}>
            {shortTitle}
          </h3>
          <WishlistButton id={id} />
        </div>

        <p className={`text-sm font-medium px-3 py-1 rounded-full inline-block ${theme === "light" ? "bg-blue-100 text-blue-700" : "bg-blue-900/30 text-blue-400"}`}>
          {category}
        </p>

        <div className="flex justify-between items-center pt-2">
          <span className={`text-2xl font-extrabold ${theme === "light" ? "text-gray-900" : "text-white"}`}>
            ${price.toFixed(2)}
          </span>
          <AddToCartButton id={id} />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className={`absolute top-3 right-3 px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-sm shadow-md ${theme === "light" ? "bg-white/90 text-blue-600" : "bg-slate-700/90 text-blue-400"}`}
      >
        View Details
      </motion.div>
    </motion.div>
  );
}