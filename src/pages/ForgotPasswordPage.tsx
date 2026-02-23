import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Briefcase, ArrowLeft, Mail, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) { toast.error('Please enter your email'); return; }
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/auth/forgot-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            setSent(true);
        } catch (err) {
            toast.error(err instanceof Error ? err.message : 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/30 p-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <Link to="/" className="flex items-center justify-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg">
                        <Briefcase className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <span className="text-xl font-bold">JobTrack</span>
                </Link>

                <Card className="border-0 shadow-xl">
                    <CardHeader className="space-y-1 pb-4">
                        {sent ? (
                            <>
                                <div className="flex justify-center mb-2">
                                    <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                                        <CheckCircle2 className="h-7 w-7 text-green-600" />
                                    </div>
                                </div>
                                <CardTitle className="text-2xl text-center">Check your inbox</CardTitle>
                                <CardDescription className="text-center">
                                    If an account with <strong>{email}</strong> exists, we've sent a password reset link. Check your spam folder if you don't see it.
                                </CardDescription>
                            </>
                        ) : (
                            <>
                                <div className="flex justify-center mb-2">
                                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                                        <Mail className="h-7 w-7 text-primary" />
                                    </div>
                                </div>
                                <CardTitle className="text-2xl text-center">Forgot password?</CardTitle>
                                <CardDescription className="text-center">
                                    Enter your email and we'll send you a reset link.
                                </CardDescription>
                            </>
                        )}
                    </CardHeader>

                    {!sent && (
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        autoFocus
                                        required
                                    />
                                </div>
                                <Button type="submit" className="w-full" disabled={loading}>
                                    {loading ? 'Sending...' : 'Send reset link'}
                                </Button>
                            </form>
                        </CardContent>
                    )}

                    <div className="px-6 pb-6 pt-2 text-center">
                        <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors">
                            <ArrowLeft className="h-3 w-3" /> Back to sign in
                        </Link>
                    </div>
                </Card>
            </div>
        </div>
    );
}
