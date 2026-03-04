"use client";

import { ProtectedRoute } from "../components/ProtectedRoute";

export default function BaseLayoutAuthenticate({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute requireAuth={false}>
      {children}
    </ProtectedRoute>
  );
}
