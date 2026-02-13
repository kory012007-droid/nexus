
export const authService = {
    login: () => {
        sessionStorage.setItem('nexus_auth', 'true');
    },
    logout: () => {
        sessionStorage.removeItem('nexus_auth');
    },
    checkAuth: () => {
        return sessionStorage.getItem('nexus_auth') === 'true';
    }
};
