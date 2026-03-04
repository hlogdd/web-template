"use client";

import ReduxProvider from "./ReduxProvider";
import AntdProvider from "./AntdProvider";
import { ThemeProvider } from "./ThemeProvider";
import { LanguageProvider } from "./LanguageProvider";

export default function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ReduxProvider>
        <LanguageProvider>
          <AntdProvider>{children}</AntdProvider>
        </LanguageProvider>
      </ReduxProvider>
    </ThemeProvider>
  );
}
