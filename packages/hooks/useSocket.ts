import { useEffect, useRef, useState } from "react";
import { useSocketContext } from "../core/Providers/SocketProvider";
import SocketManager from "../lib/socket";

type SocketStatus = "connecting" | "connected" | "disconnected" | "error";
type SocketType = "market" | "notification";

/**
 * Hook để sử dụng WebSocket trong React components
 * @param socketType - Loại socket: "market" hoặc "notification"
 * @param event - Tên event cần lắng nghe
 * @param handler - Callback function khi nhận được data
 */
export function useSocket<T = any>(
  socketType: SocketType,
  event: string,
  handler?: (data: T) => void
) {
  const { marketSocket, notificationSocket, marketStatus, notificationStatus } = useSocketContext();
  const [lastMessage, setLastMessage] = useState<T | null>(null);
  const handlerRef = useRef(handler);

  const socket = socketType === "market" ? marketSocket : notificationSocket;
  const status = socketType === "market" ? marketStatus : notificationStatus;

  // Update handler ref when it changes
  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    if (!socket) {
      // Socket not ready yet, wait for it
      return;
    }

    // Listen to specific event
    const eventHandler = (data: T) => {
      setLastMessage(data);
      handlerRef.current?.(data);
    };

    socket.on(event, eventHandler);

    return () => {
      socket.off(event, eventHandler);
    };
  }, [socket, event, socketType]);

  return {
    status,
    lastMessage,
    isConnected: status === "connected",
    send: (data: any) => socket?.send(data),
    socket,
  };
}

/**
 * Hook để lắng nghe nhiều events cùng lúc
 * @param socketType - Loại socket: "market" hoặc "notification"
 * @param events - Object chứa các event và handler tương ứng
 */
export function useSocketEvents(
  socketType: SocketType,
  events: Record<string, (data: any) => void>
) {
  const { marketSocket, notificationSocket, marketStatus, notificationStatus } = useSocketContext();
  const handlersRef = useRef(events);

  const socket = socketType === "market" ? marketSocket : notificationSocket;
  const status = socketType === "market" ? marketStatus : notificationStatus;

  useEffect(() => {
    handlersRef.current = events;
  }, [events]);

  useEffect(() => {
    if (!socket) return;

    // Register all event handlers
    const wrappedHandlers: Record<string, (data: any) => void> = {};

    Object.entries(handlersRef.current).forEach(([event, handler]) => {
      const wrappedHandler = (data: any) => handlersRef.current[event]?.(data);
      wrappedHandlers[event] = wrappedHandler;
      socket.on(event, wrappedHandler);
    });

    return () => {
      Object.entries(wrappedHandlers).forEach(([event, handler]) => {
        socket.off(event, handler);
      });
    };
  }, [socket]);

  return {
    status,
    isConnected: status === "connected",
    socket,
  };
}
