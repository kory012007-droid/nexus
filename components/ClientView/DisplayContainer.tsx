import React, { useEffect, useState } from 'react';
import { DEFAULT_DISPLAY_STATE } from '../../constants';
import { commService } from '../../services/commService';
import { getDeviceInfo } from '../../services/deviceService';
import { CommandType, DisplayState, LayoutType, NetworkMessage } from '../../types';
import { ClockLayout } from './ClockLayout';
import { TextLayout } from './TextLayout';

export const DisplayContainer: React.FC = () => {
    const [state, setState] = useState<DisplayState>(DEFAULT_DISPLAY_STATE);
    const [clientId, setClientId] = useState<string>('');

    useEffect(() => {
        // Initialize Device
        const device = getDeviceInfo();
        setClientId(device.id || 'unknown');

        // Start Heartbeat
        const heartbeatInterval = setInterval(() => {
            const hbMsg: NetworkMessage = {
                type: 'HEARTBEAT',
                payload: { ...device, timestamp: Date.now() },
                sender: 'CLIENT'
            };
            commService.send(hbMsg);
        }, 2000);

        // Listen for commands
        const unsubscribe = commService.subscribe((msg) => {
            if (msg.sender !== 'ADMIN') return;

            // Filter: Is this for me?
            if (msg.targetId && msg.targetId !== 'ALL' && msg.targetId !== device.id) {
                return; 
            }

            switch (msg.type) {
                case 'COMMAND':
                    const cmd = msg.payload;
                    handleCommand(cmd);
                    break;
            }
        });

        return () => {
            clearInterval(heartbeatInterval);
            unsubscribe();
        };
    }, []);

    const handleCommand = (cmd: any) => {
        switch (cmd.action) {
            case CommandType.UPDATE_LAYOUT:
                setState(prev => ({ ...prev, layout: cmd.layout, content: cmd.content }));
                break;
            case CommandType.SET_STYLE:
                setState(prev => ({ ...prev, style: { ...prev.style, ...cmd.style } }));
                break;
            case CommandType.RELOAD:
                window.location.reload();
                break;
            case CommandType.BLINK:
                setState(prev => ({ ...prev, isBlinking: true }));
                setTimeout(() => setState(prev => ({ ...prev, isBlinking: false })), 5000);
                break;
        }
    };

    // Style Calculation
    const containerStyle: React.CSSProperties = {
        backgroundColor: state.style.backgroundColor,
        filter: `brightness(${state.style.brightness}%)`,
        transition: 'background-color 0.5s ease, filter 0.3s ease',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        position: 'relative'
    };

    const renderLayout = () => {
        switch (state.layout) {
            case LayoutType.CLOCK:
                return <ClockLayout title={state.content.title} message={state.content.message} textColor={state.style.textColor} />;
            case LayoutType.WELCOME:
            case LayoutType.TEXT_ONLY:
                return <TextLayout title={state.content.title} message={state.content.message} textColor={state.style.textColor} />;
            case LayoutType.BLACKOUT:
                return <div className="w-full h-full bg-black"></div>;
            case LayoutType.IMAGE:
                 return (
                    <div className="w-full h-full flex items-center justify-center">
                         {state.content.imageUrl && (
                             <img src={state.content.imageUrl} alt="Display" className="max-w-full max-h-full object-contain" />
                         )}
                    </div>
                 );
            default:
                return <ClockLayout textColor={state.style.textColor} />;
        }
    };

    return (
        <div style={containerStyle} className={state.isBlinking ? 'animate-blink' : ''}>
            {renderLayout()}
            
            {/* Debug Info Overlay (Only visible on hover in bottom right for maintenance) */}
            <div className="fixed bottom-0 right-0 p-2 opacity-0 hover:opacity-50 text-xs text-white bg-black pointer-events-auto transition-opacity">
                ID: {clientId}
            </div>
        </div>
    );
};
