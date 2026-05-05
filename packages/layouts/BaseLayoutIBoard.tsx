"use client";

import Header from "../components/Header";

export default function BaseLayoutIBoard({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main>{children}</main>
    </div>
  );
}
