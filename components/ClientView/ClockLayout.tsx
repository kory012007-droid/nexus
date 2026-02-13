import React, { useEffect, useState } from 'react';
import { getTimeOffset } from '../../services/timeService';

interface ClockLayoutProps {
    title?: string;
    message?: string;
    textColor: string;
}

export const ClockLayout: React.FC<ClockLayoutProps> = ({ title, message, textColor }) => {
    const [time, setTime] = useState<Date>(new Date());
    const [offset, setOffset] = useState<number>(0);

    // Sync time offset on mount
    useEffect(() => {
        getTimeOffset().then(setOffset);
    }, []);

    // Tick logic
    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date(Date.now() + offset));
        }, 1000);
        return () => clearInterval(timer);
    }, [offset]);

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    };

    return (
        <div className="flex flex-col items-center justify-center h-full w-full text-center space-y-8 p-4">
            <div className="flex flex-col animate-fade-in">
                <h2 style={{ color: textColor }} className="text-4xl md:text-6xl font-light opacity-80 mb-4 tracking-widest uppercase">
                    {formatDate(time)}
                </h2>
                <h1 style={{ color: textColor }} className="text-8xl md:text-9xl lg:text-[12rem] font-bold leading-none tracking-tighter tabular-nums">
                    {formatTime(time)}
                </h1>
            </div>
            
            {(title || message) && (
                <div className="absolute bottom-10 w-full px-8">
                    {title && <h3 style={{ color: textColor }} className="text-3xl font-bold mb-2">{title}</h3>}
                    {message && <p style={{ color: textColor }} className="text-xl opacity-90">{message}</p>}
                </div>
            )}
        </div>
    );
};
