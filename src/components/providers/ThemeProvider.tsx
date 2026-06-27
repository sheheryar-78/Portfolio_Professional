"use client";

import { useEffect, useState, createContext, useContext, useCallback } from "react";

type Theme = "dark" | "light";

const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
}>({ theme: "dark", toggleTheme: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    if (saved) setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    if (theme === "light") {
      document.body.style.background = "#f1f5f9";
      document.body.style.color = "#0f172a";
    } else {
      document.body.style.background = "#050816";
      document.body.style.color = "#f8fafc";
    }
  }, [theme]);

  useEffect(() => {
    const handler = () => toggleTheme();
    document.addEventListener("toggle-theme", handler);
    return () => document.removeEventListener("toggle-theme", handler);
  }, [toggleTheme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
