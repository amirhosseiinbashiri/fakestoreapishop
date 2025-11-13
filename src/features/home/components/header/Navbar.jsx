import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { IoCartOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { HiOutlineMenu, HiX } from "react-icons/hi";

import useCart from "../../../../stores/useCart";
import useWishlist from "../../../../stores/useWishlist";
import useTheme from "../../../../stores/useTheme";
import AuthButtons from "./AuthButtons";

export default function Navbar() {
  const { theme } = useTheme();
  const location = useLocation();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const [open, setOpen] = useState(false);

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
  ];

  const accentColor = theme === "light" ? "text-blue-600" : "text-blue-400";
  const heartColor = theme === "light" ? "text-rose-600" : "text-pink-400";
  const textSecondary = theme === "light" ? "text-gray-600" : "text-gray-400";
  const badgeBg = theme === "light" ? "bg-blue-600" : "bg-blue-400";
  const badgeHeart = theme === "light" ? "bg-rose-600" : "bg-pink-400";

  return (
    <>
      <nav className="hidden md:flex items-center gap-8">
        <div className="flex items-center gap-6">
          <Link to="/wishlist" className="relative">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <FaRegHeart size={22} className={`${textSecondary} hover:${heartColor} transition-all`} />
            </motion.div>
            {wishlist.length > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`absolute -top-2 -right-3 text-white text-xs font-bold min-w-5 h-5 flex items-center justify-center rounded-full shadow-md ${badgeHeart}`}
              >
                {wishlist.length}
              </motion.span>
            )}
          </Link>

          <Link to="/cart" className="relative">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <IoCartOutline size={24} className={`${textSecondary} hover:${accentColor} transition-all`} />
            </motion.div>
            {cart.length > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`absolute -top-2 -right-3 text-white text-xs font-bold min-w-5 h-5 flex items-center justify-center rounded-full shadow-md ${badgeBg}`}
              >
                {cart.length}
              </motion.span>
            )}
          </Link>
        </div>

        <div className="flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`relative text-base font-semibold transition-colors ${
                location.pathname === item.to ? accentColor : `${textSecondary} hover:${accentColor}`
              }`}
            >
              {item.label}
              {location.pathname === item.to && (
                <motion.div
                  layoutId="activeTab"
                  className={`absolute -bottom-1 left-0 right-0 h-0.5 rounded-full ${theme === "light" ? "bg-blue-600" : "bg-blue-400"}`}
                />
              )}
            </Link>
          ))}
        </div>
        <AuthButtons />
      </nav>

      <div className="md:hidden">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          className={`${textSecondary} text-3xl hover:${accentColor} transition-colors`}
        >
          {open ? <HiX /> : <HiOutlineMenu />}
        </motion.button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={`absolute top-20 left-0 w-full backdrop-blur-xl border-t shadow-lg flex flex-col items-center gap-6 py-6 md:hidden transition-all ${
            theme === "light" ? "bg-white/95 border-gray-200" : "bg-slate-800/95 border-slate-700"
          }`}
        >
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={`text-lg font-semibold transition-colors ${
                location.pathname === item.to ? accentColor : `${textSecondary} hover:${accentColor}`
              }`}
            >
              {item.label}
            </Link>
          ))}
          <AuthButtons />
        </motion.div>
      )}
    </>
  );
}