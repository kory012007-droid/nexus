import { ClientDevice } from "../types";

export const getDeviceInfo = (): Partial<ClientDevice> => {
    const ua = navigator.userAgent;
    let deviceType: ClientDevice['deviceType'] = 'Unknown';

    if (/smart-tv|tv|viera|bravia/i.test(ua)) {
        deviceType = 'TV';
    } else if (/tablet|ipad/i.test(ua)) {
        deviceType = 'Tablet';
    } else if (/mobile|iphone|android/i.test(ua)) {
        deviceType = 'Mobile';
    } else {
        deviceType = 'Desktop';
    }

    // Generate a pseudo-persistent ID for this session
    let id = sessionStorage.getItem('nexus_client_id');
    if (!id) {
        id = 'client_' + Math.random().toString(36).substr(2, 9);
        sessionStorage.setItem('nexus_client_id', id);
    }

    // Mock IP generation (since JS can't get real local IP easily)
    let ip = sessionStorage.getItem('nexus_client_ip');
    if(!ip) {
        ip = `192.168.1.${Math.floor(Math.random() * 255)}`;
        sessionStorage.setItem('nexus_client_ip', ip);
    }

    return {
        id,
        ip,
        deviceType,
        userAgent: ua,
        name: `${deviceType} - ${id.substr(-4)}`
    };
};
