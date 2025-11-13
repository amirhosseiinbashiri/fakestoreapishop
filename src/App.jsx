import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

import router from "./configs/router";
import useWishlist from "./stores/useWishlist";
import useCart from "./stores/useCart";
import useTheme from "./stores/useTheme";

const queryClient = new QueryClient();

export default function App() {
  const { wishlist } = useWishlist();
  const { cart } = useCart();
  const { theme } = useTheme();

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen">
        <RouterProvider router={router} />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: theme === "light" ? "#ffffff" : "#1e293b",
              color: theme === "light" ? "#0f172a" : "#f8fafc",
              border: `1px solid ${theme === "light" ? "#e2e8f0" : "#334155"}`,
              borderRadius: "12px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              fontSize: "14px",
            },
            duration: 3000,
          }}
        />
      </div>
    </QueryClientProvider>
  );
}