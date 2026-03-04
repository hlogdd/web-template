/**
 * WebSocket Manager for Real-time Market Data
 * Supports reconnection, heartbeat, and event handling
 */

type SocketEventHandler = (data: any) => void;
type SocketStatus = "connecting" | "connected" | "disconnected" | "error";

interface SocketConfig {
  url: string;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
  heartbeatInterval?: number;
  debug?: boolean;
}

class SocketManager {
  private ws: WebSocket | null = null;
  private config: Required<SocketConfig>;
  private listeners: Map<string, Set<SocketEventHandler>> = new Map();
  private reconnectAttempts = 0;
  private reconnectTimer: NodeJS.Timeout | null = null;
  private heartbeatTimer: NodeJS.Timeout | null = null;
  private status: SocketStatus = "disconnected";
  private statusListeners: Set<(status: SocketStatus) => void> = new Set();

  constructor(config: SocketConfig) {
    this.config = {
      url: config.url,
      reconnectInterval: config.reconnectInterval ?? 3000,
      maxReconnectAttempts: config.maxReconnectAttempts ?? 10,
      heartbeatInterval: config.heartbeatInterval ?? 30000,
      debug: config.debug ?? false,
    };
  }

  private log(...args: any[]) {
    if (this.config.debug) {
      console.log("[SocketManager]", ...args);
    }
  }

  private setStatus(status: SocketStatus) {
    this.status = status;
    this.statusListeners.forEach((listener) => listener(status));
    this.log("Status changed:", status);
  }

  connect() {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.log("Already connected");
      return;
    }

    this.setStatus("connecting");
    this.log("Connecting to", this.config.url);

    try {
      this.ws = new WebSocket(this.config.url);

      this.ws.onopen = () => {
        this.log("Connected");
        this.setStatus("connected");
        this.reconnectAttempts = 0;
        this.startHeartbeat();
        this.emit("connected", {});
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.log("Received:", data);

          // Handle heartbeat response
          if (data.type === "pong") {
            return;
          }

          // Emit event to listeners
          if (data.type) {
            this.emit(data.type, data.payload || data);
          }
        } catch (error) {
          this.log("Parse error:", error);
        }
      };

      this.ws.onerror = (error) => {
        this.log("Error:", error);
        this.setStatus("error");
      };

      this.ws.onclose = () => {
        this.log("Disconnected");
        this.setStatus("disconnected");
        this.stopHeartbeat();
        this.emit("disconnected", {});
        this.attemptReconnect();
      };
    } catch (error) {
      this.log("Connection error:", error);
      this.setStatus("error");
      this.attemptReconnect();
    }
  }

  disconnect() {
    this.log("Disconnecting...");
    this.stopReconnect();
    this.stopHeartbeat();

    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }

    this.setStatus("disconnected");
  }

  private attemptReconnect() {
    if (this.reconnectAttempts >= this.config.maxReconnectAttempts) {
      this.log("Max reconnect attempts reached");
      return;
    }

    this.stopReconnect();
    this.reconnectAttempts++;

    this.log(`Reconnecting in ${this.config.reconnectInterval}ms (attempt ${this.reconnectAttempts})`);

    this.reconnectTimer = setTimeout(() => {
      this.connect();
    }, this.config.reconnectInterval);
  }

  private stopReconnect() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  private startHeartbeat() {
    this.stopHeartbeat();

    this.heartbeatTimer = setInterval(() => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.send({ type: "ping" });
      }
    }, this.config.heartbeatInterval);
  }

  private stopHeartbeat() {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  send(data: any) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
      this.log("Sent:", data);
    } else {
      this.log("Cannot send, socket not open");
    }
  }

  on(event: string, handler: SocketEventHandler) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(handler);
  }

  off(event: string, handler: SocketEventHandler) {
    const handlers = this.listeners.get(event);
    if (handlers) {
      handlers.delete(handler);
    }
  }

  private emit(event: string, data: any) {
    const handlers = this.listeners.get(event);
    if (handlers) {
      handlers.forEach((handler) => handler(data));
    }
  }

  onStatusChange(listener: (status: SocketStatus) => void) {
    this.statusListeners.add(listener);
    return () => this.statusListeners.delete(listener);
  }

  getStatus(): SocketStatus {
    return this.status;
  }

  isConnected(): boolean {
    return this.status === "connected" && this.ws?.readyState === WebSocket.OPEN;
  }
}

// Multiple socket instances support
const socketInstances: Map<string, SocketManager> = new Map();

export function createSocket(config: SocketConfig): SocketManager {
  const instance = new SocketManager(config);
  socketInstances.set(config.url, instance);
  return instance;
}

export function getSocket(url: string): SocketManager | null {
  return socketInstances.get(url) || null;
}

export function getAllSockets(): Map<string, SocketManager> {
  return socketInstances;
}

export default SocketManager;
