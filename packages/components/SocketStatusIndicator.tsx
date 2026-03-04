"use client";

import { Badge } from "antd";
import { useSocketContext } from "../core/Providers/SocketProvider";

interface SocketStatusIndicatorProps {
  type?: "market" | "notification" | "both";
  showText?: boolean;
}

export function SocketStatusIndicator({ 
  type = "market", 
  showText = true 
}: SocketStatusIndicatorProps) {
  const { 
    marketStatus, 
    notificationStatus,
    isMarketConnected,
    isNotificationConnected 
  } = useSocketContext();

  if (type === "both") {
    const allConnected = isMarketConnected && isNotificationConnected;
    const anyConnecting = marketStatus === "connecting" || notificationStatus === "connecting";
    const anyError = marketStatus === "error" || notificationStatus === "error";

    return (
      <Badge
        status={
          allConnected ? "success" :
          anyConnecting ? "processing" :
          anyError ? "error" :
          "default"
        }
        text={showText ? (
          allConnected ? "Kết nối" :
          anyConnecting ? "Đang kết nối..." :
          anyError ? "Lỗi" :
          "Chưa kết nối"
        ) : undefined}
      />
    );
  }

  const status = type === "market" ? marketStatus : notificationStatus;
  const isConnected = type === "market" ? isMarketConnected : isNotificationConnected;

  return (
    <Badge
      status={
        isConnected ? "success" :
        status === "connecting" ? "processing" :
        status === "error" ? "error" :
        "default"
      }
      text={showText ? (
        status === "connecting" ? "Đang kết nối..." :
        status === "connected" ? "Real-time" :
        status === "error" ? "Lỗi kết nối" :
        "Chưa kết nối"
      ) : undefined}
    />
  );
}
