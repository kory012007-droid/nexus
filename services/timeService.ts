import { TIME_API_URL } from "../constants";

// Handles reliable time fetching with fallback
export const fetchAccurateTime = async (): Promise<Date> => {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000); // 3s timeout

        const res = await fetch(TIME_API_URL, { signal: controller.signal });
        clearTimeout(timeoutId);

        if (!res.ok) throw new Error("Time API failed");
        
        const data = await res.json();
        // Return date object from ISO string
        return new Date(data.datetime);
    } catch (e) {
        console.warn("Using system time fallback due to:", e);
        return new Date();
    }
};

// Hook-like helper for components to get offset-corrected time
export const getTimeOffset = async (): Promise<number> => {
    const serverTime = await fetchAccurateTime();
    const localTime = new Date();
    return serverTime.getTime() - localTime.getTime();
};
