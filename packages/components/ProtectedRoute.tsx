"use client";

import { useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import PasswordChangeModal from "./PasswordChangeModal";
import PinChangeModal from "./PinChangeModal";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.replace(`/login?from=${window.location.pathname}`);
    } else {
      setChecking(false);
    }
  }, [router]);

  if (checking) {
    return (
      <div className="flex h-screen items-center justify-center bg-muted/40">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" />
          <p>Đang kiểm tra phiên đăng nhập...</p>
        </div>
    </div>
  );
  }

  return (
    <>
      {children}
      <PasswordChangeModal />
      <PinChangeModal />
    </>
  );
}
