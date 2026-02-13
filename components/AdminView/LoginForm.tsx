import React, { useState } from 'react';

interface LoginFormProps {
    onLogin: (u: string, p: string) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
    const [user, setUser] = useState('');
    const [pass, setPass] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onLogin(user, pass);
    };

    return (
        <div className="min-h-screen bg-nexus-dark flex items-center justify-center p-4">
            <div className="bg-nexus-panel p-8 rounded-lg shadow-2xl max-w-md w-full border border-gray-700">
                <h2 className="text-3xl font-bold text-nexus-accent mb-6 text-center tracking-tighter">Nexus Admin</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Username</label>
                        <input 
                            type="text" 
                            className="w-full bg-gray-900 border border-gray-600 rounded px-4 py-3 text-white focus:border-nexus-accent focus:ring-1 focus:ring-nexus-accent outline-none transition"
                            value={user}
                            onChange={e => setUser(e.target.value)}
                            placeholder="admin"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                        <input 
                            type="password" 
                            className="w-full bg-gray-900 border border-gray-600 rounded px-4 py-3 text-white focus:border-nexus-accent focus:ring-1 focus:ring-nexus-accent outline-none transition"
                            value={pass}
                            onChange={e => setPass(e.target.value)}
                            placeholder="••••••••"
                        />
                    </div>
                    <button 
                        type="submit"
                        className="w-full bg-nexus-accent text-nexus-dark font-bold py-3 rounded hover:bg-blue-400 transition transform active:scale-95"
                    >
                        Authenticate
                    </button>
                    <div className="text-center text-xs text-gray-500 mt-4">
                        Unauthorized access is prohibited.
                    </div>
                </form>
            </div>
        </div>
    );
};
