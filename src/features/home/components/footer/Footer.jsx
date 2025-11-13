import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

import useTheme from "../../../../stores/useTheme";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { theme } = useTheme();

  const socialLinks = [
    { Icon: FaGithub, href: "https://github.com/", label: "GitHub" },
    { Icon: FaLinkedin, href: "https://linkedin.com/", label: "LinkedIn" },
    { Icon: FaInstagram, href: "https://instagram.com/", label: "Instagram" },
  ];

  const bg = theme === "light" ? "bg-white/80" : "bg-slate-800/80";
  const border = theme === "light" ? "border-gray-200" : "border-slate-700";
  const textSecondary = theme === "light" ? "text-gray-600" : "text-gray-400";
  const accent = theme === "light" ? "text-blue-600" : "text-blue-400";

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`w-full mt-20 border-t ${border} ${bg} backdrop-blur-sm transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex flex-col items-center md:items-start text-center md:text-left"
        >
          <h1 className={`text-2xl font-extrabold bg-gradient-to-r ${theme === "light" ? "from-blue-600 to-indigo-600" : "from-blue-500 to-indigo-500"} bg-clip-text text-transparent tracking-tight`}>
            FakeStore<span className="font-light opacity-80">API</span>
          </h1>
          <p className={`text-sm mt-1 ${textSecondary}`}>Premium shopping experience</p>
        </motion.div>

        <div className="flex items-center gap-6 text-2xl">
          {socialLinks.map(({ Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className={`${textSecondary} hover:${accent} transition-all`}
              aria-label={label}
            >
              <Icon />
            </motion.a>
          ))}
        </div>

        <p className={`text-sm text-center md:text-right ${textSecondary}`}>
          © {currentYear}{" "}
          <motion.span
            whileHover={{ scale: 1.05 }}
            className={`font-semibold cursor-pointer hover:${accent} transition-colors ${accent}`}
          >
            Amirhossein Bashiri
          </motion.span>
          . All rights reserved.
        </p>
      </div>

      <div className={`mt-8 h-px bg-gradient-to-r from-transparent via-${theme === "light" ? "blue-500/40" : "blue-400/30"} to-transparent`} />
    </motion.footer>
  );
}