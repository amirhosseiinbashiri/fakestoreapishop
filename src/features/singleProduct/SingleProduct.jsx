import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

import useGetSingleProduct from "../../hooks/useGetSingleProduct";
import useTheme from "../../stores/useTheme";
import LargeAddToCartButton from "../home/components/products/LargeAddToCartButton";
import WishlistButton from "../home/components/products/WishlistButton";
import Header from "../home/components/header/Header";
import RelatedProducts from "./components/RelatedProducts";

export default function SingleProduct() {
  const { id } = useParams();
  const { data, isLoading, isError } = useGetSingleProduct(id);
  const { theme } = useTheme();

  const bg = theme === "light" ? "bg-gray-50" : "bg-slate-900";
  const cardBg = theme === "light" ? "bg-white/90" : "bg-slate-800/90";
  const border = theme === "light" ? "border-gray-200" : "border-slate-700";
  const textPrimary = theme === "light" ? "text-gray-900" : "text-white";
  const textSecondary = theme === "light" ? "text-gray-600" : "text-gray-400";
  const badgeBg = theme === "light" ? "from-blue-600 to-indigo-600" : "from-blue-500 to-indigo-500";

  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${bg}`}>
        <div className="animate-pulse flex gap-8 p-8 max-w-5xl w-full">
          <div className={`bg-gray-200 dark:bg-slate-700 rounded-3xl h-96 w-1/2`} />
          <div className="flex-1 space-y-6">
            <div className={`h-10 bg-gray-200 dark:bg-slate-700 rounded w-3/4`} />
            <div className={`h-6 bg-gray-200 dark:bg-slate-700 rounded w-1/2`} />
            <div className={`h-28 bg-gray-200 dark:bg-slate-700 rounded`} />
            <div className={`h-10 bg-gray-200 dark:bg-slate-700 rounded w-1/3`} />
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${bg}`}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`font-bold text-xl px-10 py-6 rounded-3xl shadow-2xl border ${
            theme === "light" ? "bg-red-50 text-red-600 border-red-200" : "bg-red-900/40 text-red-300 border-red-700"
          }`}
        >
          Failed to load product
        </motion.div>
      </div>
    );
  }

  return (
    <div className={bg}>
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start"
        >
          {/* Image */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative group"
          >
            <div className={`rounded-3xl shadow-2xl p-6 lg:p-10 border ${cardBg} ${border} backdrop-blur-md hover:shadow-3xl transition-shadow duration-500`}>
              <img
                src={data.image}
                alt={data.title}
                className="w-full max-h-96 object-contain drop-shadow-2xl mx-auto"
              />
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={`absolute -top-3 -left-3 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg bg-gradient-to-r ${badgeBg}`}
            >
              New Arrival
            </motion.div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className={`flex flex-col justify-center space-y-6 rounded-3xl shadow-2xl p-8 lg:p-10 border ${cardBg} ${border} backdrop-blur-md`}
          >
            <div>
              <h1 className={`text-3xl lg:text-4xl font-extrabold ${textPrimary} leading-tight`}>
                {data.title}
              </h1>
              <p className={`mt-2 text-sm font-bold uppercase tracking-widest inline-block px-4 py-1.5 rounded-full ${
                theme === "light" ? "bg-blue-100 text-blue-700" : "bg-blue-900/30 text-blue-400"
              }`}>
                {data.category}
              </p>
            </div>

            <p className={`${textSecondary} text-base leading-relaxed`}>
              {data.description}
            </p>

            <div className="flex items-center gap-2">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    {i < Math.floor(data.rating.rate) ? "★" : "☆"}
                  </motion.span>
                ))}
              </div>
              <span className={`font-bold ${textPrimary}`}>{data.rating.rate}</span>
              <span className={`text-sm ${textSecondary}`}>({data.rating.count} reviews)</span>
            </div>

            <div className="flex items-center justify-between mt-8">
              <div>
                <motion.p
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className={`text-4xl lg:text-5xl font-extrabold bg-gradient-to-r ${badgeBg} bg-clip-text text-transparent`}
                >
                  ${data.price.toFixed(2)}
                </motion.p>
                <p className={`text-sm ${textSecondary} mt-1`}>Free shipping available</p>
              </div>

              <div className="flex items-center gap-4">
                <LargeAddToCartButton id={data.id} />
                <WishlistButton id={data.id} />
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <h2 className={`text-2xl font-bold mb-6 ${textPrimary}`}>Related Products</h2>
          <RelatedProducts category={data.category} currentId={data.id} />
        </motion.section>
      </main>
    </div>
  );
}