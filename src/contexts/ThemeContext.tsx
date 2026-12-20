import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { ThemeContext } from "./ThemeContextValue";

type Theme = "light" | "dark";

// Only a theme the visitor picked with the toggle is stored. Everyone else
// gets dark, the site's default. (The old "theme" key was saved for every
// visitor automatically, so it is ignored and cleared.)
export const THEME_STORAGE_KEY = "theme-preference";

const readTheme = (): Theme => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(readTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.removeItem("theme");
    } catch {
      // storage unavailable (private mode); nothing to clear
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // storage unavailable; the choice lasts for this visit only
      }
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
