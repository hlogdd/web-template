"use client";

import ReduxProvider from "./ReduxProvider";
import AntdProvider from "./AntdProvider";
import { ThemeProvider } from "./ThemeProvider";
import { LanguageProvider } from "./LanguageProvider";
import { SocketProvider } from "./SocketProvider";

export default function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ReduxProvider>
        <LanguageProvider>
          <SocketProvider>
            <AntdProvider>{children}</AntdProvider>
          </SocketProvider>
        </LanguageProvider>
      </ReduxProvider>
    </ThemeProvider>
  );
}
