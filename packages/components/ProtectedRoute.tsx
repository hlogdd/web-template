"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "../hooks/useAuth";
import { Spin } from "antd";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  redirectTo?: string;
}

export function ProtectedRoute({
  children,
  requireAuth = true,
  redirectTo = "/login",
}: ProtectedRouteProps) {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading) {
      if (requireAuth && !isAuthenticated) {
        // Redirect to login with return URL
        router.push(`${redirectTo}?from=${encodeURIComponent(pathname)}`);
      } else if (!requireAuth && isAuthenticated) {
        // Already logged in, redirect to home
        router.push("/iboard");
      }
    }
  }, [isAuthenticated, loading, requireAuth, router, pathname, redirectTo]);

  // Show loading overlay while checking auth
  if (loading) {
    return (
      <>
        {children}
        <div className="fixed inset-0 bg-white/60 dark:bg-gray-900/60 backdrop-blur-[1px] flex items-center justify-center z-50">
          <Spin size="large" />
        </div>
      </>
    );
  }

  // If require auth and not authenticated, don't render children
  if (requireAuth && !isAuthenticated) {
    return null;
  }

  // If don't require auth but authenticated, don't render children
  if (!requireAuth && isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
