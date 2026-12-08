import { useEffect, useState } from "react";

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "paper" || saved === "ink") return saved;
  } catch {
    // Ignore storage access errors
  }
  if (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches
  ) {
    return "ink";
  }
  return "paper";
};

export const useTheme = () => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "ink" ? "#141311" : "#f3f0e8");
    }
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "paper" ? "ink" : "paper"));
  };

  return { theme, toggleTheme };
};
