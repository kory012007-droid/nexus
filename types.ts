// Data Structures

export enum LayoutType {
    CLOCK = 'CLOCK',
    WELCOME = 'WELCOME',
    TEXT_ONLY = 'TEXT_ONLY',
    BLACKOUT = 'BLACKOUT',
    IMAGE = 'IMAGE'
}

export enum CommandType {
    UPDATE_LAYOUT = 'UPDATE_LAYOUT',
    RELOAD = 'RELOAD',
    BLINK = 'BLINK',
    IDENTIFY = 'IDENTIFY',
    SET_STYLE = 'SET_STYLE'
}

export interface ClientDevice {
    id: string;
    ip: string; // Simulated for this demo
    name: string;
    deviceType: 'TV' | 'Tablet' | 'Desktop' | 'Mobile' | 'Unknown';
    userAgent: string;
    lastSeen: number;
    group: string;
    status: 'online' | 'offline';
}

export interface DisplayStyle {
    backgroundColor: string;
    textColor: string;
    fontSize: string; // e.g., 'normal', 'large', 'huge'
    brightness: number; // 0-100
}

export interface DisplayState {
    layout: LayoutType;
    content: {
        title?: string;
        message?: string;
        imageUrl?: string;
    };
    style: DisplayStyle;
    isBlinking: boolean;
}

export interface NetworkMessage {
    type: 'HEARTBEAT' | 'COMMAND';
    payload: any;
    targetId?: string | 'ALL'; // Specific ID or broadcast
    sender: 'ADMIN' | 'CLIENT';
}
