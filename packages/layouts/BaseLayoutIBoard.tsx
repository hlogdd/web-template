"use client";

import Header from "../components/Header";
import { useAutoConnectSocket } from "../hooks/useAutoConnectSocket";

export default function BaseLayoutIBoard({ children }: { children: React.ReactNode }) {
  // Auto-connect socket when user is authenticated
  useAutoConnectSocket();

  return (
    <div className="min-h-screen">
      <Header />
      <main>{children}</main>
    </div>
  );
}
