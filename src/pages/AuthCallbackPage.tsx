import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Briefcase, AlertCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

/**
 * Handles the redirect from Google OAuth.
 * The backend redirects to /auth/callback?token=<JWT>
 * We exchange the token for user info, set auth state, and navigate to /app.
 */
export function AuthCallbackPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { loginWithToken } = useAuth();
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const token = searchParams.get('token');
        const errorParam = searchParams.get('error');

        if (errorParam) {
            setError('Google sign-in was cancelled or failed. Please try again.');
            setTimeout(() => navigate('/login', { replace: true }), 3000);
            return;
        }

        if (!token) {
            navigate('/login', { replace: true });
            return;
        }

        // Fetch user info from backend using the new token
        fetch(`${API_URL}/auth/me`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => {
                if (!res.ok) throw new Error('Failed to validate token');
                return res.json();
            })
            .then((userData) => {
                // Set auth state directly — no hard reload needed
                loginWithToken(token, userData);
                navigate('/app', { replace: true });
            })
            .catch((err) => {
                console.error('[AuthCallback] Token validation failed:', err);
                setError('Authentication failed. Redirecting to login...');
                setTimeout(() => navigate('/login', { replace: true }), 2000);
            });
    }, [searchParams, navigate, loginWithToken]);

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="flex flex-col items-center gap-4 text-center max-w-sm">
                    <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center">
                        <AlertCircle className="h-7 w-7 text-red-500" />
                    </div>
                    <p className="font-semibold text-lg">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="flex flex-col items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center animate-pulse shadow-lg">
                    <Briefcase className="h-7 w-7 text-primary-foreground" />
                </div>
                <div className="text-center">
                    <p className="font-semibold text-lg">Signing you in...</p>
                    <p className="text-sm text-muted-foreground mt-1">Just a moment</p>
                </div>
            </div>
        </div>
    );
}
