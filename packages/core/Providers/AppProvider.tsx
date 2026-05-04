"use client";

import ReduxProvider from "./ReduxProvider";
import AntdProvider from "./AntdProvider";
import { ThemeProvider } from "./ThemeProvider";
import { LanguageProvider } from "./LanguageProvider";
import { SocketProvider } from "./SocketProvider";
import { Toaster } from "@/components/ui/sonner";

export default function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ReduxProvider>
        <LanguageProvider>
          <SocketProvider>
            <AntdProvider>
              {children}
              <Toaster richColors position="bottom-right" />
            </AntdProvider>
          </SocketProvider>
        </LanguageProvider>
      </ReduxProvider>
    </ThemeProvider>
  );
}
