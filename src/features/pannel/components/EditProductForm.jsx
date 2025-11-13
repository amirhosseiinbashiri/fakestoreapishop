import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import useGetSingleProduct from "../../../hooks/useGetSingleProduct";
import useUpdateProduct from "../../../hooks/useUpdateProduct";
import { useEffect } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import useTheme from "../../../stores/useTheme";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  price: yup.number().typeError("Price must be a number").positive("Price must be positive").required("Price is required"),
  description: yup.string().min(10, "Description must be at least 10 characters").required("Description is required"),
  category: yup.string().required("Category is required"),
  image: yup.string().url("Invalid image URL").required("Image URL is required"),
});

export default function EditProductForm({ id, onSuccess, onCancel }) {
  const { theme } = useTheme();
  const { data, isLoading } = useGetSingleProduct(id);
  const update = useUpdateProduct();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  useEffect(() => {
    if (data) reset(data);
  }, [data, reset]);

  const onSubmit = async (formData) => {
    try {
      const { id: _, ...cleanData } = formData;
      const res = await update.mutateAsync({ id, data: cleanData });
      if (res?.id) {
        toast.success("Product updated successfully!");
        if (onSuccess) onSuccess(res);
      } else {
        toast.error("Update failed. Please try again.");
      }
    } catch (err) {
      toast.error("Failed to update product. Server error.");
    }
  };

  const cardBg = theme === "light" ? "bg-white/80" : "bg-slate-800/80";
  const border = theme === "light" ? "border-white/50" : "border-slate-700/50";
  const inputBg = theme === "light" ? "bg-gray-50 border-gray-200" : "bg-slate-700 border-slate-600";
  const textPrimary = theme === "light" ? "text-gray-800" : "text-white";
  const placeholder = theme === "light" ? "placeholder-gray-400" : "placeholder-gray-500";
  const focusRing = theme === "light" ? "focus:ring-amber-500 focus:border-amber-500" : "focus:ring-orange-500 focus:border-orange-500";
  const titleGradient = theme === "light" ? "from-amber-500 to-orange-600" : "from-orange-500 to-amber-600";
  const updateBtn = theme === "light" ? "from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700" : "from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500";
  const cancelBtn = theme === "light" ? "from-gray-400 to-gray-600 hover:from-gray-500 hover:to-gray-700" : "from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600";

  if (isLoading)
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`${cardBg} backdrop-blur-xl p-8 rounded-3xl shadow-2xl ${border} flex items-center justify-center h-[650px]`}
      >
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className={`w-6 h-6 border-2 ${theme === "light" ? "border-amber-500" : "border-orange-500"} border-t-transparent rounded-full`}
          />
          <span className={`${theme === "light" ? "text-gray-600" : "text-gray-400"} font-medium`}>Loading product...</span>
        </div>
      </motion.div>
    );

  return (
    <motion.form
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 }}
      onSubmit={handleSubmit(onSubmit)}
      className={`${cardBg} backdrop-blur-2xl rounded-3xl shadow-2xl ${border} p-8 flex flex-col min-h-[650px]`}
    >
      <motion.h2
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        className={`text-2xl font-extrabold bg-gradient-to-r ${titleGradient} bg-clip-text text-transparent mb-6`}
      >
        Edit Product
      </motion.h2>

      <div className="space-y-5 flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-orange-400">
        {[
          { label: "Title", name: "title", type: "text", placeholder: "Enter product title" },
          { label: "Price ($)", name: "price", type: "number", step: "0.01", placeholder: "29.99" },
          { label: "Description", name: "description", type: "textarea", rows: 3, placeholder: "Write a detailed description..." },
          { label: "Category", name: "category", type: "select", options: [
            { value: "", label: "Select a category" },
            { value: "electronics", label: "Electronics" },
            { value: "men's clothing", label: "Men’s Clothing" },
            { value: "women's clothing", label: "Women’s Clothing" },
            { value: "jewelery", label: "Jewelry" },
          ]},
          { label: "Image URL", name: "image", type: "text", placeholder: "https://example.com/image.jpg" },
        ].map((field, i) => (
          <motion.div
            key={field.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="space-y-2"
          >
            <label className={`text-sm font-bold ${theme === "light" ? "text-gray-700" : "text-gray-300"}`}>{field.label}</label>
            {field.type === "textarea" ? (
              <textarea
                {...register(field.name)}
                rows={field.rows}
                placeholder={field.placeholder}
                className={`w-full px-4 py-3 ${inputBg} rounded-xl ${textPrimary} ${placeholder} outline-none focus:ring-2 ${focusRing} transition-all resize-none`}
              />
            ) : field.type === "select" ? (
              <select
                {...register(field.name)}
                className={`w-full px-4 py-3 ${inputBg} rounded-xl ${textPrimary} outline-none focus:ring-2 ${focusRing} transition-all`}
              >
                {field.options.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            ) : (
              <input
                {...register(field.name)}
                type={field.type}
                step={field.step}
                placeholder={field.placeholder}
                className={`w-full px-4 py-3 ${inputBg} rounded-xl ${textPrimary} ${placeholder} outline-none focus:ring-2 ${focusRing} transition-all`}
              />
            )}
            {errors[field.name] && (
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-red-500 text-xs font-medium"
              >
                {errors[field.name].message}
              </motion.p>
            )}
          </motion.div>
        ))}
      </div>

      <div className="flex gap-3 mt-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={update.isPending}
          className={`flex-1 bg-gradient-to-r ${updateBtn} text-white font-bold text-lg py-4 rounded-2xl shadow-xl transition-all duration-300 disabled:opacity-70`}
        >
          {update.isPending ? "Updating..." : "Update Product"}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={onCancel}
          className={`flex-1 bg-gradient-to-r ${cancelBtn} text-white font-bold text-lg py-4 rounded-2xl shadow-xl transition-all duration-300`}
        >
          Cancel
        </motion.button>
      </div>
    </motion.form>
  );
}