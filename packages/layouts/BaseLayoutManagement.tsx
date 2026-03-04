"use client";

import Footer from "../components/Footer";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { useAutoConnectSocket } from "../hooks/useAutoConnectSocket";

export default function BaseLayoutManagement({ children }: { children: React.ReactNode }) {
  // Auto-connect socket when user is authenticated
  useAutoConnectSocket();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
