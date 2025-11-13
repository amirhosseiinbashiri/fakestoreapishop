import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import useTheme from "../../../../stores/useTheme";

export default function Logo() {
  const navigate = useNavigate();
  const { theme } = useTheme();

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate("/")}
      className="flex items-center gap-3 cursor-pointer"
    >
      <div className="relative">
        <img
          src="/logo.jpg"
          alt="FakeStore Logo"
          className={`w-11 h-11 rounded-xl object-cover ring-2 shadow-md transition-all ${
            theme === "light"
              ? "ring-white group-hover:ring-blue-500"
              : "ring-slate-700 group-hover:ring-blue-400"
          }`}
        />
      </div>
      <h1 className={`text-2xl font-bold ${theme === "light" ? "text-gray-900" : "text-white"}`}>
        Fake<span className={theme === "light" ? "text-blue-600" : "text-blue-400"}>Store</span>API
      </h1>
    </motion.div>
  );
}