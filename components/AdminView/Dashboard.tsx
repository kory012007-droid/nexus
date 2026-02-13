import React, { useEffect, useState } from 'react';
import { CLIENT_TIMEOUT_MS } from '../../constants';
import { commService } from '../../services/commService';
import { ClientDevice, CommandType, LayoutType, NetworkMessage } from '../../types';
import { ClientList } from './ClientList';
import { ControlPanel } from './ControlPanel';

export const Dashboard: React.FC = () => {
    const [clients, setClients] = useState<Record<string, ClientDevice>>({});
    const [selectedClientIds, setSelectedClientIds] = useState<string[]>([]);
    
    useEffect(() => {
        const unsubscribe = commService.subscribe((msg) => {
            if (msg.sender === 'CLIENT' && msg.type === 'HEARTBEAT') {
                const device = msg.payload as ClientDevice;
                setClients(prev => ({
                    ...prev,
                    [device.id]: { ...device, lastSeen: Date.now(), status: 'online' }
                }));
            }
        });

        // Prune offline clients logic
        const pruneInterval = setInterval(() => {
            const now = Date.now();
            setClients(prev => {
                const next = { ...prev };
                let changed = false;
                Object.keys(next).forEach(key => {
                    if (now - next[key].lastSeen > CLIENT_TIMEOUT_MS) {
                        if (next[key].status !== 'offline') {
                            next[key].status = 'offline';
                            changed = true;
                        }
                    }
                });
                return changed ? next : prev;
            });
        }, 5000);

        return () => {
            unsubscribe();
            clearInterval(pruneInterval);
        };
    }, []);

    const toggleClientSelection = (id: string) => {
        if (id === 'ALL') {
            if (selectedClientIds.includes('ALL')) setSelectedClientIds([]);
            else setSelectedClientIds(['ALL']);
        } else {
             // Remove ALL if specific is clicked
            let newSelection = selectedClientIds.filter(i => i !== 'ALL');
            if (newSelection.includes(id)) {
                newSelection = newSelection.filter(i => i !== id);
            } else {
                newSelection.push(id);
            }
            setSelectedClientIds(newSelection);
        }
    };

    const sendCommand = (type: CommandType, payload: any) => {
        const msg: NetworkMessage = {
            type: 'COMMAND',
            payload: { action: type, ...payload },
            sender: 'ADMIN',
            targetId: selectedClientIds.includes('ALL') ? 'ALL' : undefined
        };

        if (msg.targetId === 'ALL') {
            commService.send(msg);
        } else {
            // Send to each selected ID
            selectedClientIds.forEach(id => {
                commService.send({ ...msg, targetId: id });
            });
        }
    };

    return (
        <div className="flex flex-col md:flex-row h-screen bg-nexus-dark text-nexus-text">
            {/* Sidebar / Client List */}
            <div className="w-full md:w-1/3 lg:w-1/4 border-r border-nexus-panel bg-nexus-dark flex flex-col">
                <div className="p-4 border-b border-nexus-panel bg-nexus-panel">
                    <h1 className="text-xl font-bold text-nexus-accent">Nexus Control</h1>
                    <p className="text-xs text-gray-400">System V1.0</p>
                </div>
                <div className="flex-1 overflow-y-auto">
                    <ClientList 
                        clients={Object.values(clients)} 
                        selectedIds={selectedClientIds} 
                        onToggle={toggleClientSelection} 
                    />
                </div>
            </div>

            {/* Main Control Area */}
            <div className="flex-1 flex flex-col overflow-y-auto bg-gray-900">
                <header className="p-6 bg-nexus-panel shadow-md flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold">Main Console</h2>
                        <p className="text-sm text-gray-400">
                            Targets: {selectedClientIds.includes('ALL') ? "Global Broadcast" : `${selectedClientIds.length} Screens Selected`}
                        </p>
                    </div>
                </header>

                <main className="flex-1 p-6">
                    {selectedClientIds.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center opacity-30">
                            <svg className="w-24 h-24 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            <p className="text-xl">Select a screen to begin transmission</p>
                        </div>
                    ) : (
                        <ControlPanel onCommand={sendCommand} />
                    )}
                </main>
            </div>
        </div>
    );
};
