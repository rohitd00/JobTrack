import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string | null;
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    loginWithToken: (token: string, user: User) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(() => localStorage.getItem('jobtrack_token'));
    const [loading, setLoading] = useState(true);

    const saveAuth = (newToken: string, newUser: User) => {
        localStorage.setItem('jobtrack_token', newToken);
        setToken(newToken);
        setUser(newUser);
    };

    const logout = useCallback(() => {
        localStorage.removeItem('jobtrack_token');
        setToken(null);
        setUser(null);
    }, []);

    // Used by OAuth callback page to set auth state directly (no page reload needed)
    const loginWithToken = useCallback((newToken: string, newUser: User) => {
        saveAuth(newToken, newUser);
    }, []);

    // Validate token on mount
    useEffect(() => {
        const storedToken = localStorage.getItem('jobtrack_token');
        if (!storedToken) {
            setLoading(false);
            return;
        }

        fetch(`${API_URL}/auth/me`, {
            headers: { Authorization: `Bearer ${storedToken}` },
        })
            .then((res) => {
                if (!res.ok) throw new Error('Token invalid');
                return res.json();
            })
            .then((userData) => {
                setUser(userData);
                setToken(storedToken);
            })
            .catch(() => {
                localStorage.removeItem('jobtrack_token');
                setToken(null);
            })
            .finally(() => setLoading(false));
    }, []);

    const login = async (email: string, password: string) => {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Login failed');
        saveAuth(data.token, data.user);
    };

    const register = async (name: string, email: string, password: string) => {
        const res = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Registration failed');
        saveAuth(data.token, data.user);
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, loginWithToken, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
