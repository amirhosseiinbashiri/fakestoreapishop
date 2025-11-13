import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { IoCartOutline } from "react-icons/io5";
import { FaCheck } from "react-icons/fa6";

import useCart from "../../../../stores/useCart";
import useTheme from "../../../../stores/useTheme";

export default function LargeAddToCartButton({ id }) {
  const [status, setStatus] = useState(false);
  const { cart, add, remove } = useCart();
  const { theme } = useTheme();

  useEffect(() => {
    setStatus(cart.some((item) => item.id === id));
  }, [cart, id]);

  const handleToggle = useCallback(
    (e) => {
      e.stopPropagation();
      status ? remove(id) : add(id);
    },
    [status, id, add, remove]
  );

  const btnBg = status
    ? theme === "light"
      ? "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
      : "bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400"
    : theme === "light"
    ? "bg-white border-2 border-gray-300 hover:bg-gray-50 hover:border-gray-400"
    : "bg-slate-700 border-2 border-slate-600 hover:bg-slate-600 hover:border-slate-500";

  const textColor = status ? "text-white" : theme === "light" ? "text-gray-800" : "text-gray-200";
  const iconColor = status ? "text-white" : theme === "light" ? "text-gray-700" : "text-gray-300";

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleToggle}
      className={`relative flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg shadow-xl transition-all duration-300 overflow-hidden ${btnBg}`}
      aria-label={status ? "Remove from cart" : "Add to cart"}
    >
      <div className={`relative z-10 flex items-center gap-2.5 ${textColor}`}>
        {status ? (
          <>
            <FaCheck size={22} />
            <span>Added to Cart</span>
          </>
        ) : (
          <>
            <IoCartOutline size={24} className={iconColor} />
            <span>Add to Cart</span>
          </>
        )}
      </div>

      <motion.div
        className="absolute inset-0 rounded-2xl"
        initial={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 2, opacity: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          background: status
            ? "radial-gradient(circle at center, rgba(255,255,255,0.4) 0%, transparent 70%)"
            : theme === "light"
            ? "radial-gradient(circle at center, rgba(0,0,0,0.1) 0%, transparent 70%)"
            : "radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 70%)",
        }}
      />

      {status && (
        <motion.div
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0 rounded-2xl bg-white/40"
        />
      )}
    </motion.button>
  );
}