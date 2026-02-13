import { BROADCAST_CHANNEL_NAME, HEARTBEAT_INTERVAL_MS } from "../constants";
import { NetworkMessage } from "../types";

// This service simulates a WebSocket connection using BroadcastChannel
// allowing tabs (Admin and Clients) to talk to each other without a backend.

type MessageHandler = (msg: NetworkMessage) => void;

class CommunicationService {
    private channel: BroadcastChannel;
    private listeners: MessageHandler[] = [];

    constructor() {
        this.channel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
        this.channel.onmessage = (event) => {
            const msg = event.data as NetworkMessage;
            this.notifyListeners(msg);
        };
    }

    public subscribe(callback: MessageHandler) {
        this.listeners.push(callback);
        return () => {
            this.listeners = this.listeners.filter(l => l !== callback);
        };
    }

    private notifyListeners(msg: NetworkMessage) {
        this.listeners.forEach(l => l(msg));
    }

    public send(msg: NetworkMessage) {
        this.channel.postMessage(msg);
    }

    public close() {
        this.channel.close();
    }
}

export const commService = new CommunicationService();
