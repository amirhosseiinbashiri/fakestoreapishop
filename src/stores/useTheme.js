// src/store/useTheme.js
import { create } from "zustand";

const useTheme = create((set) => {
  const getInitialTheme = () => {
    if (typeof window === "undefined") return "light";
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  return {
    theme: getInitialTheme(),

    toggleTheme: () =>
      set((state) => {
        const newTheme = state.theme === "light" ? "dark" : "light";
        localStorage.setItem("theme", newTheme);
        return { theme: newTheme };
      }),

    setTheme: (value) =>
      set(() => {
        localStorage.setItem("theme", value);
        return { theme: value };
      }),
  };
});

export default useTheme;