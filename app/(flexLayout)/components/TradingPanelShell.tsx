"use client";

import type { ReactNode } from "react";
import { cn } from "@/packages/lib/utils";

type TradingPanelShellProps = {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
};

export default function TradingPanelShell({
  children,
  className,
}: TradingPanelShellProps) {
  return (
    <div
      className={cn(
        "flex h-full min-h-0 flex-col overflow-hidden",
        "border border-border/70 bg-card",
        "shadow-sm shadow-black/5 dark:shadow-black/40",
        className
      )}
    >
      <div className="min-h-0 flex-1 overflow-hidden bg-background/40 dark:bg-background/25">{children}</div>
    </div>
  );
}
