"use client";

import { Switch } from "antd";
import { Moon, Sun } from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../core/Providers/ThemeProvider";

export function ThemeSwitch() {
  const { theme, setTheme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  return (
    <Switch
      checked={isDark}
      onChange={(checked) => setTheme(checked ? "dark" : "light")}
      checkedChildren={<Moon className="h-3 w-3" />}
      unCheckedChildren={<Sun className="h-3 w-3" />}
    />
  );
}
