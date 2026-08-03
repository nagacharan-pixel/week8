import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { WebSocketMessage } from '../types/task';

export class WebSocketService {
  private client: Client | null = null;
  private isConnected: boolean = false;
  private listeners: ((message: WebSocketMessage) => void)[] = [];

  connect(onStatusChange?: (connected: boolean) => void) {
    const wsUrl = import.meta.env.VITE_WS_URL || '/ws';

    this.client = new Client({
      webSocketFactory: () => new SockJS(wsUrl),
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        this.isConnected = true;
        if (onStatusChange) onStatusChange(true);
        console.log('Connected to STOMP WebSocket broker');

        this.client?.subscribe('/topic/tasks', (message) => {
          if (message.body) {
            try {
              const parsed: WebSocketMessage = JSON.parse(message.body);
              this.notifyListeners(parsed);
            } catch (e) {
              console.error('Failed to parse WS message', e);
            }
          }
        });
      },
      onDisconnect: () => {
        this.isConnected = false;
        if (onStatusChange) onStatusChange(false);
      },
      onStompError: (frame) => {
        console.error('Broker reported error: ' + frame.headers['message']);
        console.error('Additional details: ' + frame.body);
      },
    });

    this.client.activate();
  }

  disconnect() {
    if (this.client) {
      this.client.deactivate();
      this.client = null;
      this.isConnected = false;
    }
  }

  subscribe(callback: (message: WebSocketMessage) => void): () => void {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== callback);
    };
  }

  private notifyListeners(message: WebSocketMessage) {
    this.listeners.forEach((listener) => listener(message));
  }

  getIsConnected(): boolean {
    return this.isConnected;
  }
}

export const webSocketService = new WebSocketService();
