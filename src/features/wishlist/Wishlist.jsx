// src/pages/wishlist/Wishlist.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import useWishlist from "../../stores/useWishlist";
import useGetAllProducts from "../../hooks/useGetAllProducts";
import useTheme from "../../stores/useTheme";
import Header from "../home/components/header/Header";
import ProductCard from "../home/components/products/ProductCard";

export default function Wishlist() {
  const { theme } = useTheme();
  const { wishlist, clear } = useWishlist();
  const { data, isLoading, isError } = useGetAllProducts();

  const wishlistItems = !isLoading && !isError
    ? data.filter((item) => wishlist.includes(item.id))
    : [];

  const bg = theme === "light" ? "bg-gray-50" : "bg-slate-900";
  const textPrimary = theme === "light" ? "text-gray-900" : "text-white";
  const textSecondary = theme === "light" ? "text-gray-600" : "text-gray-400";
  const accent = theme === "light" ? "from-rose-600 to-pink-600" : "from-pink-500 to-rose-500";
  const btnBg = theme === "light" ? "from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700" : "from-pink-500 to-rose-600 hover:from-pink-400 hover:to-rose-500";

  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${bg}`}>
        <motion.div
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={`text-xl font-semibold bg-gradient-to-r ${accent} bg-clip-text text-transparent`}
        >
          Loading your wishlist...
        </motion.div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${bg}`}>
        <motion.p
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`text-2xl font-bold text-red-600 bg-red-50 dark:bg-red-900/20 px-10 py-5 rounded-3xl shadow-xl border ${theme === "light" ? "border-red-200" : "border-red-700"}`}
        >
          Failed to load wishlist
        </motion.p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${bg} ${textPrimary} transition-colors duration-500`}>
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-10"
        >
          <h2 className={`text-4xl font-extrabold bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>
            My Wishlist
          </h2>

          {wishlist.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={clear}
              className={`font-bold py-3 px-7 rounded-2xl shadow-lg text-white transition-all duration-300 bg-gradient-to-r ${btnBg}`}
            >
              Clear All
            </motion.button>
          )}
        </motion.div>

        {wishlistItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-32"
          >
            <p className={`text-2xl font-bold ${textPrimary} mb-2`}>Your wishlist is empty</p>
            <p className={`${textSecondary} text-lg mb-8`}>Add products you love to keep track of them!</p>
            <Link
              to="/"
              className={`inline-block bg-gradient-to-r ${btnBg} text-white font-semibold py-3 px-8 rounded-xl shadow-lg hover:shadow-2xl transition-all`}
            >
              Go Shopping
            </Link>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {wishlistItems.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative"
              >
                <ProductCard {...product} />
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={`absolute -top-2 -right-2 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg bg-gradient-to-r ${theme === "light" ? "from-rose-500 to-pink-500" : "from-pink-500 to-rose-600"}`}
                >
                  Wishlisted
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </main>
    </div>
  );
}