// pages/About.jsx
import {
  FaRocket,
  FaHeart,
  FaCode,
  FaPalette,
  FaGithub,
  FaLinkedin,
  FaShoppingCart,
} from "react-icons/fa";
import useTheme from "../../stores/useTheme";

import Header from "../home/components/header/Header";

export default function About() {
  const { theme } = useTheme();

  const textPrimary = theme === "light" ? "text-gray-900" : "text-white";
  const textSecondary = theme === "light" ? "text-gray-600" : "text-gray-400";
  const bgCard = theme === "light" ? "bg-white/90" : "bg-slate-800/90";
  const border = theme === "light" ? "border-gray-200" : "border-slate-700";
  const accent = theme === "light" ? "text-blue-600" : "text-blue-400";
  const accentBg =
    theme === "light"
      ? "bg-blue-600 hover:bg-blue-700"
      : "bg-blue-500 hover:bg-blue-400";

  const features = [
    {
      icon: <FaRocket className="text-5xl text-emerald-500" />,
      label: "Blazing Fast",
      desc: "Optimized with TanStack Query & code splitting",
    },
    {
      icon: <FaHeart className="text-5xl text-rose-500" />,
      label: "User-Centric",
      desc: "Wishlist, cart & auth — intuitive UX",
    },
    {
      icon: <FaCode className="text-5xl text-cyan-500" />,
      label: "Clean Code",
      desc: "Zustand, hooks & modular components",
    },
    {
      icon: <FaPalette className="text-5xl text-purple-600" />,
      label: "Stunning UI",
      desc: "Glassmorphism, gradients & Framer Motion",
    },
  ];

  return (
    <div
      className={`min-h-screen ${
        theme === "light" ? "bg-gray-50" : "bg-slate-900"
      } transition-colors duration-300`}
    >
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1
            className={`text-7xl md:text-9xl font-black ${accent} tracking-tight`}
          >
            FAKESTORE
          </h1>
          <p className={`mt-6 text-xl md:text-2xl font-light ${textSecondary}`}>
            A React Masterpiece — Built with Passion, Precision & Power
          </p>
        </div>
      </section>

      {/* Developer + Features */}
      <section className="px-4 sm:px-6 pb-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Developer Card */}
          <div className="order-2 md:order-1">
            <div
              className={`rounded-3xl p-8 shadow-xl border ${bgCard} ${border} backdrop-blur-md space-y-6`}
            >
              <div className="flex items-center gap-5">
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg ${accentBg}`}
                >
                  AB
                </div>
                <div>
                  <h3 className={`text-2xl font-bold ${textPrimary}`}>
                    Amirhossein Bashiri
                  </h3>
                  <p className={`${accent} font-semibold`}>
                    Full Stack Developer (React + Laravel)
                  </p>
                </div>
              </div>
              <p className={`leading-relaxed ${textSecondary}`}>
                I'm a passionate React developer who turns ideas into
                pixel-perfect, high-performance web experiences. This project is
                my love letter to modern frontend — combining cutting-edge tools
                with elegant design.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md transition-all hover:scale-110 ${
                    theme === "light"
                      ? "border border-gray-300 text-gray-700 hover:bg-gray-50"
                      : "border border-slate-600 text-gray-400 hover:bg-slate-700"
                  }`}
                >
                  <FaGithub className="text-xl" />
                </a>
                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md text-white transition-all hover:scale-110 ${accentBg}`}
                >
                  <FaLinkedin className="text-xl" />
                </a>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="order-1 md:order-2 grid grid-cols-2 gap-6">
            {features.map((item, i) => (
              <div
                key={i}
                className={`group rounded-2xl p-6 shadow-lg border ${bgCard} ${border} backdrop-blur-md text-center space-y-3 transition-all hover:shadow-xl hover:-translate-y-1`}
              >
                <div className="flex justify-center">{item.icon}</div>
                <p
                  className={`font-bold ${textPrimary} group-hover:${accent} transition-colors`}
                >
                  {item.label}
                </p>
                <p className={`text-xs leading-tight ${textSecondary}`}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
