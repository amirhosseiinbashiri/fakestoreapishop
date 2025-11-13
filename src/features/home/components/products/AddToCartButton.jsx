import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { IoCartOutline } from "react-icons/io5";
import { FaCheck } from "react-icons/fa6";

import useCart from "../../../../stores/useCart";
import useTheme from "../../../../stores/useTheme";

export default function AddToCartButton({ id }) {
  const [status, setStatus] = useState(false);
  const { cart, add, remove } = useCart();
  const { theme } = useTheme();

  useEffect(() => {
    setStatus(cart.some((item) => item.id === id));
  }, [cart, id]);

  const handleToggle = useCallback((e) => {
    e.stopPropagation();
    status ? remove(id) : add(id);
  }, [status, id, add, remove]);

  const bg = status
    ? theme === "light"
      ? "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
      : "bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400"
    : theme === "light"
    ? "bg-white/90 border border-gray-300 hover:bg-gray-50"
    : "bg-slate-700/90 border border-slate-600 hover:bg-slate-600";

  return (
    <motion.button
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleToggle}
      className={`relative w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-all duration-300 ${bg}`}
      aria-label={status ? "Remove from cart" : "Add to cart"}
    >
      {status ? (
        <FaCheck size={20} className="text-white" />
      ) : (
        <IoCartOutline size={26} className={theme === "light" ? "text-gray-700" : "text-gray-300"} />
      )}
      {status && (
        <motion.div
          layoutId={`cart-${id}`}
          className="absolute inset-0 bg-white/20 rounded-full"
        />
      )}
    </motion.button>
  );
}