import React from 'react';

interface TextLayoutProps {
    title?: string;
    message?: string;
    textColor: string;
}

export const TextLayout: React.FC<TextLayoutProps> = ({ title, message, textColor }) => {
    return (
        <div className="flex flex-col items-center justify-center h-full w-full text-center p-8 lg:p-24">
             {title && (
                 <h1 style={{ color: textColor }} className="text-6xl md:text-8xl font-black mb-8 leading-tight">
                     {title}
                 </h1>
             )}
             {message && (
                 <p style={{ color: textColor }} className="text-2xl md:text-4xl font-light max-w-5xl leading-relaxed">
                     {message}
                 </p>
             )}
        </div>
    );
};
