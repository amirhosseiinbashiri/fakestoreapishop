import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import useLogin from "../../../hooks/useLogin";
import useTheme from "../../../stores/useTheme";

const schema = yup.object({
  username: yup.string().required("Username is required"),
  password: yup.string().required("Password is required"),
});

export default function LoginForm() {
  const navigate = useNavigate();
  const { mutate, isPending, isError } = useLogin();
  const { theme } = useTheme();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = (data) => {
    mutate(data, {
      onSuccess: (res) => {
        Cookies.set("token", res.token, { expires: 7 });
        navigate("/pannel");
      },
    });
  };

  const cardBg = theme === "light" ? "bg-white/95" : "bg-slate-800/95";
  const border = theme === "light" ? "border-white/40" : "border-slate-700/40";
  const textPrimary = theme === "light" ? "text-gray-900" : "text-white";
  const textSecondary = theme === "light" ? "text-gray-600" : "text-gray-400";
  const inputBg = theme === "light" ? "bg-gray-100 border-gray-300" : "bg-slate-700 border-slate-600";
  const inputFocus = theme === "light" ? "focus:ring-indigo-500 focus:border-indigo-500" : "focus:ring-blue-500 focus:border-blue-500";
  const errorBg = theme === "light" ? "bg-red-50 text-red-600" : "bg-red-900/30 text-red-400";
  const btnGradient = theme === "light"
    ? "from-indigo-600 to-sky-600 hover:from-indigo-700 hover:to-sky-700"
    : "from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
      className="relative w-full max-w-lg"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0.7 }}
        className={`absolute -inset-1 bg-gradient-to-r ${
          theme === "light" ? "from-indigo-500/30 via-sky-500/30 to-blue-600/30" : "from-blue-500/20 via-indigo-500/20 to-sky-500/20"
        } rounded-3xl blur-xl -z-10`}
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className={`${cardBg} backdrop-blur-2xl ${border} shadow-2xl rounded-3xl p-8 sm:p-10 flex flex-col space-y-7`}
      >
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={`text-4xl font-extrabold bg-gradient-to-r ${btnGradient} bg-clip-text text-transparent`}
          >
            Login to FakeStore
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={`mt-2 text-sm ${textSecondary}`}
          >
            Enter your credentials to continue
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-2"
        >
          <label className={`font-bold text-sm ${textSecondary}`}>Username</label>
          <input
            {...register("username")}
            type="text"
            placeholder="john_doe"
            className={`w-full px-5 py-3.5 ${inputBg} rounded-xl ${textPrimary} placeholder-gray-400 outline-none transition-all duration-300 focus:ring-2 ${inputFocus}`}
          />
          {errors.username && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 text-xs"
            >
              {errors.username.message}
            </motion.p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-2"
        >
          <label className={`font-bold text-sm ${textSecondary}`}>Password</label>
          <input
            {...register("password")}
            type="password"
            placeholder="••••••••"
            className={`w-full px-5 py-3.5 ${inputBg} rounded-xl ${textPrimary} placeholder-gray-400 outline-none transition-all duration-300 focus:ring-2 ${inputFocus}`}
          />
          {errors.password && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 text-xs"
            >
              {errors.password.message}
            </motion.p>
          )}
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={isPending}
          className={`w-full bg-gradient-to-r ${btnGradient} text-white font-bold text-lg py-4 rounded-2xl shadow-xl transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed`}
        >
          {isPending ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
              <span>Logging in...</span>
            </>
          ) : (
            "Login"
          )}
        </motion.button>

        {isError && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-center font-medium text-sm py-3 px-4 rounded-xl ${errorBg}`}
          >
            Invalid username or password
          </motion.p>
        )}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className={`text-center text-sm ${textSecondary}`}
        >
          New here?{" "}
          <span
            onClick={() => navigate("/register")}
            className={`font-bold cursor-pointer hover:underline ${theme === "light" ? "text-indigo-600" : "text-blue-400"}`}
          >
            Create an account
          </span>{" "}
          or{" "}
          <span
            onClick={() => navigate("/")}
            className={`font-bold cursor-pointer hover:underline ${theme === "light" ? "text-sky-600" : "text-indigo-400"}`}
          >
            go back
          </span>
        </motion.p>
      </form>
    </motion.div>
  );
}