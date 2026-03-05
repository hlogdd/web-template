import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import AppProvider from "@/packages/core/Providers/AppProvider";

import "./globals.css";

const robotoSans = Roboto({
  variable: "--font-rototo-sans",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Web Template",
  description: "Enterprise NextJS Starter",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        className={`
          ${robotoSans.variable}
          antialiased
          bg-background
          min-h-screen
        `}
      >
         <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
