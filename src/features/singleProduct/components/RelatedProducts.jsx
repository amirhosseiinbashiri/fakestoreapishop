import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import useGetProductsByCategory from "../../../hooks/useGetProductsByCategory";
import useFilter from "../../../stores/useFilter";
import useTheme from "../../../stores/useTheme";
import ProductCard from "../../home/components/products/ProductCard";

export default function RelatedProducts({ category, currentId }) {
  const { theme } = useTheme();
  const { data, isLoading, isError } = useGetProductsByCategory(category);
  const { search } = useFilter();
  const [filteredItems, setFilteredItems] = useState([]);

  useEffect(() => {
    if (!isLoading && !isError && data) {
      let items = data.filter(p => p.id !== currentId);
      if (search.trim()) {
        items = items.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
      }
      const shuffled = [...items].sort(() => Math.random() - 0.5);
      setFilteredItems(shuffled.slice(0, 4));
    }
  }, [search, data, isLoading, isError, category, currentId]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className={`rounded-3xl h-80 border shadow-lg animate-pulse ${
              theme === "light" ? "bg-gray-100/60 border-gray-200" : "bg-slate-800/60 border-slate-700"
            }`}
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
        className={`text-center mt-16 text-xl font-semibold py-6 px-8 rounded-2xl shadow-inner border ${
          theme === "light" ? "text-red-600 bg-red-50 border-red-200" : "text-red-400 bg-red-900/20 border-red-800"
        }`}
      >
        Error loading related products
      </motion.p>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ staggerChildren: 0.1 }}
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mt-8"
    >
      {filteredItems.length > 0 ? (
        filteredItems.map((product) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <ProductCard {...product} />
          </motion.div>
        ))
      ) : (
        <p className={`col-span-full text-center mt-20 text-2xl font-bold ${
          theme === "light" ? "text-gray-500" : "text-gray-400"
        }`}>
          No related products found
        </p>
      )}
    </motion.div>
  );
}