import { useState, useEffect } from "react";

export default function ThemeToggle() {
  const getInitialTheme = () => {
    if (typeof window === "undefined") return "light";
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    if (document.documentElement.classList.contains("dark")) return "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      /* ignore */
    }
  }, [theme]);

  return (
    <button
      onClick={() => setTheme(prev => (prev === "light" ? "dark" : "light"))}
      className="px-3 py-1 border rounded dark:border-gray-700 dark:text-white"
      aria-label="Toggle theme"
    >
      {theme === "light" ? "Jour" : "Nuit"}
    </button>
  );
}
