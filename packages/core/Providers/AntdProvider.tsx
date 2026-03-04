"use client";

import { ConfigProvider } from "antd";
import { useContext, useMemo } from "react";
import { ThemeContext } from "@/packages/core/Providers/ThemeProvider";
import { AntdConfigTheme } from "../Themes";

export default function AntdProvider({ children }: { children: React.ReactNode }) {
  const { theme, fontSize, ready } = useContext(ThemeContext);

  const themeConfig = useMemo(
    () => AntdConfigTheme({ isDarkMode: theme === "dark", fontSize }),
    [theme, fontSize]
  );

  if (!ready) return null;

  return <ConfigProvider theme={themeConfig}>{children}</ConfigProvider>;
}
