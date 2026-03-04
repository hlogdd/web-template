"use client";

import React, { createContext, useEffect, useState } from "react";

type Theme = "light" | "dark";
type FontSize = "small" | "medium" | "large";

export const ThemeContext = createContext<{
  theme: Theme;
  fontSize: FontSize;
  setTheme: (t: Theme) => void;
  setFontSize: (v: FontSize) => void;
  ready: boolean;
}>({
  theme: "light",
  fontSize: "medium",
  setTheme: () => {},
  setFontSize: () => {},
  ready: false,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [fontSize, setFontSizeState] = useState<FontSize>("medium");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedTheme = (localStorage.getItem("theme") as Theme) || "light";
    const savedFont = (localStorage.getItem("fontSize") as FontSize) || "medium";

    document.documentElement.setAttribute("data-theme", savedTheme);
     document.documentElement.classList.toggle("dark", savedTheme === "dark");

    setThemeState(savedTheme);
    setFontSizeState(savedFont);
    setReady(true);
  }, []);

  const setTheme = (t: Theme) => {
    localStorage.setItem("theme", t);
    document.documentElement.setAttribute("data-theme", t);
    document.documentElement.classList.toggle("dark", t === "dark");
    setThemeState(t);
  };

  const setFontSize = (v: FontSize) => {
    localStorage.setItem("fontSize", v);
    setFontSizeState(v);
  };

  if (!ready) return null;

  return (
    <ThemeContext.Provider value={{ theme, fontSize, setTheme, setFontSize, ready }}>
      {children}
    </ThemeContext.Provider>
  );
}
