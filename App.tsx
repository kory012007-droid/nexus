import React, { useEffect, useState } from 'react';
import { Dashboard } from './components/AdminView/Dashboard';
import { LoginForm } from './components/AdminView/LoginForm';
import { DisplayContainer } from './components/ClientView/DisplayContainer';
import { ADMIN_CREDENTIALS } from './constants';
import { authService } from './services/authService';

const App: React.FC = () => {
    const [route, setRoute] = useState(window.location.hash);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const handleHashChange = () => setRoute(window.location.hash);
        window.addEventListener('hashchange', handleHashChange);
        
        // Check initial auth
        setIsAuthenticated(authService.checkAuth());

        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const handleLogin = (u: string, p: string) => {
        if (u === ADMIN_CREDENTIALS.username && p === ADMIN_CREDENTIALS.password) {
            authService.login();
            setIsAuthenticated(true);
        } else {
            alert("Invalid credentials");
        }
    };

    // Render Logic
    if (route.startsWith('#/admin')) {
        if (!isAuthenticated) {
            return <LoginForm onLogin={handleLogin} />;
        }
        return <Dashboard />;
    }

    // Default to Client View
    return <DisplayContainer />;
};

export default App;
