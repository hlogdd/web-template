"use client";

import React, { createContext, useEffect, useState, useRef } from "react";
import { createSocket } from "@/packages/lib/socket";
import SocketManager from "@/packages/lib/socket";

type SocketStatus = "connecting" | "connected" | "disconnected" | "error";

interface SocketContextValue {
  marketSocket: SocketManager | null;
  notificationSocket: SocketManager | null;
  marketStatus: SocketStatus;
  notificationStatus: SocketStatus;
  isMarketConnected: boolean;
  isNotificationConnected: boolean;
  connectMarket: () => void;
  disconnectMarket: () => void;
  connectNotification: () => void;
  disconnectNotification: () => void;
}

export const SocketContext = createContext<SocketContextValue>({
  marketSocket: null,
  notificationSocket: null,
  marketStatus: "disconnected",
  notificationStatus: "disconnected",
  isMarketConnected: false,
  isNotificationConnected: false,
  connectMarket: () => {},
  disconnectMarket: () => {},
  connectNotification: () => {},
  disconnectNotification: () => {},
});

interface SocketProviderProps {
  children: React.ReactNode;
}

export function SocketProvider({ children }: SocketProviderProps) {
  const [marketSocket, setMarketSocket] = useState<SocketManager | null>(null);
  const [notificationSocket, setNotificationSocket] = useState<SocketManager | null>(null);
  const [marketStatus, setMarketStatus] = useState<SocketStatus>("disconnected");
  const [notificationStatus, setNotificationStatus] = useState<SocketStatus>("disconnected");
  
  const marketSocketRef = useRef<SocketManager | null>(null);
  const notificationSocketRef = useRef<SocketManager | null>(null);

  // Initialize sockets
  useEffect(() => {
    if (marketSocketRef.current) {
      setMarketSocket(marketSocketRef.current);
      return;
    }

    const marketUrl = process.env.NEXT_PUBLIC_WS_MARKET_URL;
    if (!marketUrl) {
      console.error("[SocketProvider] NEXT_PUBLIC_WS_MARKET_URL not configured");
      return;
    }

    console.log("[SocketProvider] Initializing market socket");

    const marketSocketInstance = createSocket({
      url: marketUrl,
      reconnectInterval: 3000,
      maxReconnectAttempts: 10,
      heartbeatInterval: 30000,
      debug: process.env.NODE_ENV === "development",
    });

    marketSocketRef.current = marketSocketInstance;
    setMarketSocket(marketSocketInstance);

    marketSocketInstance.onStatusChange((status) => {
      setMarketStatus(status);
    });

    return () => {
      // Don't disconnect on cleanup in dev mode
    };
  }, []);

  useEffect(() => {
    if (notificationSocketRef.current) {
      setNotificationSocket(notificationSocketRef.current);
      return;
    }

    const notificationUrl = process.env.NEXT_PUBLIC_WS_NOTIFICATION_URL;
    if (!notificationUrl) {
      console.warn("[SocketProvider] NEXT_PUBLIC_WS_NOTIFICATION_URL not configured");
      return;
    }

    console.log("[SocketProvider] Initializing notification socket");

    const notificationSocketInstance = createSocket({
      url: notificationUrl,
      reconnectInterval: 3000,
      maxReconnectAttempts: 10,
      heartbeatInterval: 30000,
      debug: process.env.NODE_ENV === "development",
    });

    notificationSocketRef.current = notificationSocketInstance;
    setNotificationSocket(notificationSocketInstance);

    notificationSocketInstance.onStatusChange((status) => {
      setNotificationStatus(status);
    });

    return () => {
      // Don't disconnect on cleanup in dev mode
    };
  }, []);

  // Auto-connect based on authentication
  useEffect(() => {
    if (!marketSocket) return;

    // Check if user is authenticated
    const checkAuth = () => {
      if (typeof window === "undefined") return false;

      // Check multiple auth sources
      const token = localStorage.getItem("token");
      const userInfo = localStorage.getItem("userInfo");
      
      return !!(token || userInfo);
    };

    const isAuthenticated = checkAuth();

    if (isAuthenticated && marketStatus === "disconnected") {
      console.log("[SocketProvider] User authenticated, auto-connecting market socket");
      marketSocket.connect();
    }

    // Listen for storage changes (login/logout in other tabs)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "token" || e.key === "userInfo") {
        const isAuth = checkAuth();
        
        if (isAuth && marketStatus === "disconnected") {
          console.log("[SocketProvider] Auth detected, connecting market socket");
          marketSocket.connect();
        } else if (!isAuth && marketStatus === "connected") {
          console.log("[SocketProvider] Auth removed, disconnecting market socket");
          marketSocket.disconnect();
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [marketSocket, marketStatus]);

  // Auto-connect notification socket when authenticated
  useEffect(() => {
    if (!notificationSocket) return;

    const checkAuth = () => {
      if (typeof window === "undefined") return false;
      const token = localStorage.getItem("token");
      const userInfo = localStorage.getItem("userInfo");
      return !!(token || userInfo);
    };

    const isAuthenticated = checkAuth();

    if (isAuthenticated && notificationStatus === "disconnected") {
      console.log("[SocketProvider] User authenticated, auto-connecting notification socket");
      notificationSocket.connect();
    }

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "token" || e.key === "userInfo") {
        const isAuth = checkAuth();
        
        if (isAuth && notificationStatus === "disconnected") {
          console.log("[SocketProvider] Auth detected, connecting notification socket");
          notificationSocket.connect();
        } else if (!isAuth && notificationStatus === "connected") {
          console.log("[SocketProvider] Auth removed, disconnecting notification socket");
          notificationSocket.disconnect();
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [notificationSocket, notificationStatus]);

  const connectMarket = () => {
    console.log("[SocketProvider] Manual connect market socket");
    marketSocket?.connect();
  };

  const disconnectMarket = () => {
    console.log("[SocketProvider] Manual disconnect market socket");
    marketSocket?.disconnect();
  };

  const connectNotification = () => {
    console.log("[SocketProvider] Manual connect notification socket");
    notificationSocket?.connect();
  };

  const disconnectNotification = () => {
    console.log("[SocketProvider] Manual disconnect notification socket");
    notificationSocket?.disconnect();
  };

  const value: SocketContextValue = {
    marketSocket,
    notificationSocket,
    marketStatus,
    notificationStatus,
    isMarketConnected: marketStatus === "connected",
    isNotificationConnected: notificationStatus === "connected",
    connectMarket,
    disconnectMarket,
    connectNotification,
    disconnectNotification,
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocketContext() {
  const context = React.useContext(SocketContext);
  if (!context) {
    throw new Error("useSocketContext must be used within SocketProvider");
  }
  return context;
}
