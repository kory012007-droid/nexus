import React from 'react';
import { ClientDevice } from '../../types';

interface ClientListProps {
    clients: ClientDevice[];
    selectedIds: string[];
    onToggle: (id: string) => void;
}

export const ClientList: React.FC<ClientListProps> = ({ clients, selectedIds, onToggle }) => {
    
    // Sort clients: Online first, then by name
    const sortedClients = [...clients].sort((a, b) => {
        if (a.status === b.status) return a.name.localeCompare(b.name);
        return a.status === 'online' ? -1 : 1;
    });

    const isAllSelected = selectedIds.includes('ALL');

    return (
        <div className="flex flex-col gap-1 p-2">
            <button 
                onClick={() => onToggle('ALL')}
                className={`w-full p-3 rounded-md flex items-center justify-between transition-all ${
                    isAllSelected ? 'bg-nexus-accent text-black font-bold' : 'bg-nexus-panel hover:bg-gray-700'
                }`}
            >
                <span>Broadcast All</span>
                <span className="text-xs bg-black/20 px-2 py-1 rounded-full">{clients.filter(c => c.status === 'online').length} Online</span>
            </button>

            <div className="mt-4 text-xs font-bold text-gray-500 uppercase tracking-wider px-2 mb-2">Connected Devices</div>

            {sortedClients.length === 0 && (
                <div className="text-center p-4 text-gray-500 text-sm">No devices detected. Open the home page in a new tab.</div>
            )}

            {sortedClients.map(client => {
                const isSelected = selectedIds.includes(client.id) || isAllSelected;
                return (
                    <button
                        key={client.id}
                        onClick={() => onToggle(client.id)}
                        disabled={isAllSelected}
                        className={`group w-full text-left p-3 rounded-md border border-transparent transition-all relative ${
                            isSelected 
                                ? 'bg-blue-900 border-blue-500' 
                                : 'bg-nexus-panel hover:bg-gray-700'
                        } ${client.status === 'offline' ? 'opacity-50 grayscale' : ''}`}
                    >
                        <div className="flex justify-between items-start">
                            <span className="font-medium text-sm truncate">{client.name}</span>
                            <span className={`h-2 w-2 rounded-full ${client.status === 'online' ? 'bg-nexus-success shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-nexus-danger'}`}></span>
                        </div>
                        <div className="flex justify-between mt-1 text-xs text-gray-400">
                            <span>{client.deviceType}</span>
                            <span>{client.ip}</span>
                        </div>
                    </button>
                );
            })}
        </div>
    );
};
