import { useEffect } from "react";
import { useSocketContext } from "../core/Providers/SocketProvider";

/**
 * Hook để tự động kết nối socket khi user đã authenticated
 * Sử dụng trong các layout hoặc page cần real-time data
 */
export function useAutoConnectSocket() {
  const { 
    marketSocket, 
    notificationSocket,
    marketStatus,
    notificationStatus,
    connectMarket,
    connectNotification 
  } = useSocketContext();

  useEffect(() => {
    // Check authentication
    const isAuthenticated = () => {
      if (typeof window === "undefined") return false;
      
      const token = localStorage.getItem("token");
      const userInfo = localStorage.getItem("userInfo");
      
      return !!(token || userInfo);
    };

    if (!isAuthenticated()) {
      console.log("[useAutoConnectSocket] User not authenticated, skipping auto-connect");
      return;
    }

    // Auto-connect market socket if not connected
    if (marketSocket && marketStatus === "disconnected") {
      console.log("[useAutoConnectSocket] Auto-connecting market socket");
      connectMarket();
    }

    // Auto-connect notification socket if not connected
    if (notificationSocket && notificationStatus === "disconnected") {
      console.log("[useAutoConnectSocket] Auto-connecting notification socket");
      connectNotification();
    }
  }, [
    marketSocket, 
    notificationSocket, 
    marketStatus, 
    notificationStatus,
    connectMarket,
    connectNotification
  ]);
}
