import { motion } from "framer-motion";

import useTheme from "../../stores/useTheme";
import Header from "../home/components/header/Header";
import LoginForm from "./components/LoginForm";

export default function Login() {
  const { theme } = useTheme();

  const blob1 = theme === "light" ? "bg-indigo-200/40" : "bg-blue-500/15";
  const blob2 = theme === "light" ? "bg-sky-200/40" : "bg-indigo-500/15";

  return (
    <div className="relative min-h-screen overflow-hidden transition-colors duration-500">
      <Header />

      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute top-0 left-1/3 w-96 h-96 ${blob1} rounded-full blur-3xl -z-10 opacity-50`}
      />
      <motion.div
        animate={{ x: [0, -40, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute bottom-0 right-1/4 w-80 h-80 ${blob2} rounded-full blur-3xl -z-10 opacity-50`}
      />

      <div className="relative pt-32 pb-20 flex justify-center items-center px-4 sm:px-6">
        <LoginForm />
      </div>
    </div>
  );
}