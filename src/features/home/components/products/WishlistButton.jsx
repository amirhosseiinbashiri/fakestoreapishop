import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { IoMdHeartEmpty } from "react-icons/io";
import { IoHeart } from "react-icons/io5";


import useWishlist from "../../../../stores/useWishlist";
import useTheme from "../../../../stores/useTheme";

export default function WishlistButton({ id }) {
  const { wishlist, add, remove } = useWishlist();
  const { theme } = useTheme();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(wishlist.includes(id));
  }, [wishlist, id]);

  const toggle = useCallback((e) => {
    e.stopPropagation();
    active ? remove(id) : add(id);
  }, [active, id, add, remove]);

  return (
    <motion.button
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggle}
      className={`p-1.5 rounded-full transition-all ${active ? "text-rose-600" : theme === "light" ? "text-gray-600 hover:text-rose-600" : "text-gray-400 hover:text-pink-400"}`}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
    >
      <motion.div
        animate={{ scale: active ? [1, 1.3, 1] : 1 }}
        transition={{ duration: 0.3 }}
      >
        {active ? <IoHeart size={26} /> : <IoMdHeartEmpty size={26} />}
      </motion.div>
    </motion.button>
  );
}