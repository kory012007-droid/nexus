import React, { useState } from 'react';
import { CommandType, LayoutType } from '../../types';

interface ControlPanelProps {
    onCommand: (type: CommandType, payload: any) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ onCommand }) => {
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [bgColor, setBgColor] = useState('#000000');
    const [textColor, setTextColor] = useState('#ffffff');
    const [imageUrl, setImageUrl] = useState('https://picsum.photos/1920/1080');

    const handleLayoutChange = (layout: LayoutType) => {
        onCommand(CommandType.UPDATE_LAYOUT, {
            layout,
            content: { title, message, imageUrl }
        });
    };

    const handleStyleChange = () => {
        onCommand(CommandType.SET_STYLE, {
            style: {
                backgroundColor: bgColor,
                textColor: textColor,
            }
        });
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Quick Layouts */}
            <div className="bg-nexus-panel p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-bold mb-4 text-nexus-accent border-b border-gray-700 pb-2">Layout Mode</h3>
                <div className="grid grid-cols-2 gap-3">
                    <button 
                        onClick={() => handleLayoutChange(LayoutType.CLOCK)}
                        className="p-4 bg-gray-800 hover:bg-nexus-accent hover:text-black rounded transition flex flex-col items-center gap-2"
                    >
                        <span className="text-2xl">⏰</span>
                        <span className="font-bold">Standard Clock</span>
                    </button>
                    <button 
                        onClick={() => handleLayoutChange(LayoutType.WELCOME)}
                        className="p-4 bg-gray-800 hover:bg-nexus-accent hover:text-black rounded transition flex flex-col items-center gap-2"
                    >
                         <span className="text-2xl">👋</span>
                         <span className="font-bold">Welcome Screen</span>
                    </button>
                    <button 
                        onClick={() => handleLayoutChange(LayoutType.IMAGE)}
                        className="p-4 bg-gray-800 hover:bg-nexus-accent hover:text-black rounded transition flex flex-col items-center gap-2"
                    >
                         <span className="text-2xl">🖼️</span>
                         <span className="font-bold">Image URL</span>
                    </button>
                    <button 
                        onClick={() => handleLayoutChange(LayoutType.BLACKOUT)}
                        className="p-4 bg-black border border-gray-600 hover:border-nexus-danger text-gray-400 hover:text-red-500 rounded transition flex flex-col items-center gap-2"
                    >
                         <span className="text-2xl">🌑</span>
                         <span className="font-bold">Blackout</span>
                    </button>
                </div>
            </div>

            {/* Content Editor */}
            <div className="bg-nexus-panel p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-bold mb-4 text-nexus-accent border-b border-gray-700 pb-2">Content Editor</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs uppercase text-gray-500 mb-1">Title / Headline</label>
                        <input 
                            type="text" 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter headline..."
                            className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-white focus:border-nexus-accent outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs uppercase text-gray-500 mb-1">Subtitle / Message</label>
                        <textarea 
                            value={message} 
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Enter detailed message..."
                            rows={3}
                            className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-white focus:border-nexus-accent outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs uppercase text-gray-500 mb-1">Image URL (for Image Layout)</label>
                        <input 
                            type="text" 
                            value={imageUrl} 
                            onChange={(e) => setImageUrl(e.target.value)}
                            className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-white focus:border-nexus-accent outline-none text-xs font-mono"
                        />
                    </div>
                    <button 
                        onClick={() => handleLayoutChange(LayoutType.WELCOME)} // Just re-trigger current with new text
                        className="w-full bg-nexus-success text-black font-bold py-2 rounded hover:bg-green-400 transition"
                    >
                        Push Content Update
                    </button>
                </div>
            </div>

            {/* Emergency & Utilities */}
            <div className="bg-nexus-panel p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-bold mb-4 text-nexus-danger border-b border-gray-700 pb-2">Emergency / Utils</h3>
                <div className="grid grid-cols-2 gap-3">
                    <button 
                        onClick={() => onCommand(CommandType.RELOAD, {})}
                        className="p-3 border border-red-900 text-red-500 hover:bg-red-900/30 rounded"
                    >
                        Force Reload
                    </button>
                    <button 
                        onClick={() => onCommand(CommandType.BLINK, {})}
                        className="p-3 border border-yellow-900 text-yellow-500 hover:bg-yellow-900/30 rounded"
                    >
                        Identify (Blink)
                    </button>
                </div>
            </div>

            {/* Styling */}
            <div className="bg-nexus-panel p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-bold mb-4 text-nexus-accent border-b border-gray-700 pb-2">Appearance</h3>
                <div className="flex gap-4 mb-4">
                    <div className="flex-1">
                        <label className="block text-xs mb-1">Background</label>
                        <div className="flex items-center gap-2">
                            <input 
                                type="color" 
                                value={bgColor} 
                                onChange={(e) => setBgColor(e.target.value)} 
                                className="h-8 w-8 bg-transparent border-none cursor-pointer"
                            />
                            <span className="text-xs font-mono">{bgColor}</span>
                        </div>
                    </div>
                    <div className="flex-1">
                        <label className="block text-xs mb-1">Text Color</label>
                        <div className="flex items-center gap-2">
                            <input 
                                type="color" 
                                value={textColor} 
                                onChange={(e) => setTextColor(e.target.value)} 
                                className="h-8 w-8 bg-transparent border-none cursor-pointer"
                            />
                            <span className="text-xs font-mono">{textColor}</span>
                        </div>
                    </div>
                </div>
                <button 
                    onClick={handleStyleChange}
                    className="w-full border border-gray-600 hover:bg-gray-700 py-2 rounded transition text-sm"
                >
                    Apply Colors
                </button>
            </div>
        </div>
    );
};
