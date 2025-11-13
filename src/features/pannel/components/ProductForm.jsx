import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";
import useTheme from "../../../stores/useTheme";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  price: yup.number().typeError("Price must be a number").positive("Price must be positive").required("Price is required"),
  description: yup.string().min(10, "Description must be at least 10 characters").required("Description is required"),
  category: yup.string().required("Category is required"),
  image: yup.string().url("Invalid image URL").required("Image URL is required"),
});

export default function ProductForm({ onSubmit }) {
  const { theme } = useTheme();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: yupResolver(schema) });

  const submitHandler = async (data) => {
    await onSubmit(data);
    reset();
  };

  const cardBg = theme === "light" ? "bg-white/90" : "bg-slate-800/90";
  const border = theme === "light" ? "border-white/40" : "border-slate-700/40";
  const inputBg = theme === "light" ? "bg-gray-50 border-gray-200" : "bg-slate-700 border-slate-600";
  const textPrimary = theme === "light" ? "text-gray-800" : "text-white";
  const placeholder = theme === "light" ? "placeholder-gray-400" : "placeholder-gray-500";
  const focusRing = theme === "light" ? "focus:ring-sky-500 focus:border-sky-500" : "focus:ring-blue-500 focus:border-blue-500";
  const titleGradient = theme === "light" ? "from-indigo-600 to-sky-600" : "from-blue-500 to-indigo-500";
  const btnGradient = theme === "light" ? "from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700" : "from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500";

  return (
    <motion.form
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 }}
      onSubmit={handleSubmit(submitHandler)}
      className={`${cardBg} backdrop-blur-2xl rounded-3xl shadow-2xl ${border} p-8 flex flex-col min-h-[650px]`}
    >
      <motion.h2
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        className={`text-2xl font-extrabold bg-gradient-to-r ${titleGradient} bg-clip-text text-transparent mb-6`}
      >
        Create New Product
      </motion.h2>

      <div className="space-y-6 flex-1">
        {[
          { label: "Title", name: "title", type: "text", placeholder: "Enter product title" },
          { label: "Price ($)", name: "price", type: "number", step: "0.01", placeholder: "29.99" },
          { label: "Description", name: "description", type: "textarea", rows: 5, placeholder: "Write a detailed description..." },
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

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        className={`mt-8 bg-gradient-to-r ${btnGradient} text-white font-bold text-lg py-4 rounded-2xl shadow-xl transition-all duration-300`}
      >
        Create Product
      </motion.button>
    </motion.form>
  );
}