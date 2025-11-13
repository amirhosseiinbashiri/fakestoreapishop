// src/pages/cart/Cart.jsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import useCart from "../../stores/useCart";
import useGetAllProducts from "../../hooks/useGetAllProducts";
import useTheme from "../../stores/useTheme";
import Header from "../home/components/header/Header";
import CartItem from "./components/CartItem";

export default function Cart() {
  const { theme } = useTheme();
  const { cart, clear } = useCart();
  const { data, isLoading, isError } = useGetAllProducts();
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    if (!isError && !isLoading && data) {
      const ci = data
        .filter((p) => cart.some((item) => item.id === p.id))
        .map((p) => ({
          ...p,
          count: cart.find((item) => item.id === p.id)?.count || 1,
        }));
      const total = ci.reduce((acc, item) => acc + item.price * item.count, 0);
      setCartItems(ci);
      setTotalPrice(total);
    }
  }, [data, isLoading, isError, cart]);

  const bg = theme === "light" ? "bg-gray-50" : "bg-slate-900";
  const textPrimary = theme === "light" ? "text-gray-900" : "text-white";
  const textSecondary = theme === "light" ? "text-gray-600" : "text-gray-400";
  const accent = theme === "light" ? "from-blue-600 to-indigo-600" : "from-blue-500 to-indigo-500";
  const clearBtn = theme === "light" ? "from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700" : "from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500";
  const checkoutBtn = theme === "light" ? "from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700" : "from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400";

  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${bg}`}>
        <motion.div
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={`text-xl font-semibold bg-gradient-to-r ${accent} bg-clip-text text-transparent`}
        >
          Loading your cart...
        </motion.div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${bg}`}>
        <motion.p
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className={`text-2xl font-bold text-red-600 bg-red-50 dark:bg-red-900/20 px-8 py-4 rounded-2xl shadow-lg border ${theme === "light" ? "border-red-200" : "border-red-700"}`}
        >
          Failed to load products
        </motion.p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${bg} ${textPrimary} transition-colors duration-500`}>
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-10"
        >
          <h2 className={`text-4xl font-extrabold bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>
            Your Cart
          </h2>

          {cart.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={clear}
              className={`font-bold py-3 px-6 rounded-xl shadow-xl text-white transition-all duration-300 bg-gradient-to-r ${clearBtn}`}
            >
              Clear Cart
            </motion.button>
          )}
        </motion.div>

        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32"
          >
            <p className={`text-2xl font-bold ${textPrimary} mb-2`}>Your cart is empty</p>
            <p className={`${textSecondary} opacity-70`}>Explore products and add your favorites!</p>
          </motion.div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.08 }}
              className="space-y-5 mb-12"
            >
              {cartItems.map((product) => (
                <CartItem key={product.id} {...product} />
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`p-6 rounded-3xl shadow-2xl border ${theme === "light" ? "border-gray-200 bg-white/80" : "border-slate-700 bg-slate-800/80"} backdrop-blur-md`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className={`text-lg ${textSecondary}`}>Total Amount</p>
                  <p className={`text-3xl font-extrabold bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>
                    ${totalPrice.toFixed(2)}
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`font-bold text-lg py-4 px-10 rounded-2xl shadow-xl text-white transition-all duration-300 bg-gradient-to-r ${checkoutBtn}`}
                >
                  Proceed to Checkout
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </main>
    </div>
  );
}