import { DisplayState, LayoutType } from "./types";

export const APP_NAME = "Nexus Display Controller";
export const BROADCAST_CHANNEL_NAME = "nexus-signage-network";
export const HEARTBEAT_INTERVAL_MS = 3000;
export const CLIENT_TIMEOUT_MS = 10000; // Consider offline if no heartbeat for 10s

export const DEFAULT_DISPLAY_STATE: DisplayState = {
    layout: LayoutType.CLOCK,
    content: {
        title: "Welcome",
        message: "Welcome to our space"
    },
    style: {
        backgroundColor: "#000000",
        textColor: "#ffffff",
        fontSize: "normal",
        brightness: 100
    },
    isBlinking: false
};

// Mock admin credentials
export const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "password123"
};

export const TIME_API_URL = "https://worldtimeapi.org/api/ip";
