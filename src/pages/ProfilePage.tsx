import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Briefcase, ArrowLeft, User, Shield, TriangleAlert, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export function ProfilePage() {
    const { user, token, logout, loginWithToken } = useAuth();
    const navigate = useNavigate();

    // Profile form
    const [name, setName] = useState(user?.name || '');
    const [avatar, setAvatar] = useState(user?.avatar || '');
    const [savingProfile, setSavingProfile] = useState(false);

    // Password form
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [savingPassword, setSavingPassword] = useState(false);

    const authHeaders = { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` };

    const handleProfileSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) { toast.error('Name cannot be empty'); return; }
        setSavingProfile(true);
        try {
            const res = await fetch(`${API_URL}/auth/profile`, {
                method: 'PUT', headers: authHeaders,
                body: JSON.stringify({ name: name.trim(), avatar: avatar.trim() || null }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            // Update auth context with updated user info
            loginWithToken(token!, data);
            toast.success('Profile updated!');
        } catch (err) {
            toast.error(err instanceof Error ? err.message : 'Failed to update profile');
        } finally {
            setSavingProfile(false);
        }
    };

    const handlePasswordChange = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword.length < 6) { toast.error('New password must be at least 6 characters'); return; }
        if (newPassword !== confirmPassword) { toast.error('Passwords do not match'); return; }
        setSavingPassword(true);
        try {
            const res = await fetch(`${API_URL}/auth/change-password`, {
                method: 'PUT', headers: authHeaders,
                body: JSON.stringify({ currentPassword, newPassword }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            toast.success('Password changed successfully!');
            setCurrentPassword(''); setNewPassword(''); setConfirmPassword('');
        } catch (err) {
            toast.error(err instanceof Error ? err.message : 'Failed to change password');
        } finally {
            setSavingPassword(false);
        }
    };

    const handleResetData = async () => {
        try {
            const res = await fetch(`${API_URL}/auth/account/data`, { method: 'DELETE', headers: authHeaders });
            if (!res.ok) throw new Error((await res.json()).error);
            toast.success('All application data cleared');
        } catch {
            toast.error('Failed to reset data');
        }
    };

    const handleDeleteAccount = async () => {
        try {
            const res = await fetch(`${API_URL}/auth/account`, { method: 'DELETE', headers: authHeaders });
            if (!res.ok) throw new Error((await res.json()).error);
            logout();
            navigate('/', { replace: true });
        } catch {
            toast.error('Failed to delete account');
        }
    };

    const initials = user?.name
        ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
        : 'U';

    const joinedDate = user && 'createdAt' in user
        ? new Date((user as any).createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        : null;

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b bg-card sticky top-0 z-10">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">
                    <Link to="/app" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                        <ArrowLeft className="h-4 w-4" />
                        <span className="text-sm">Back to Dashboard</span>
                    </Link>
                    <Separator orientation="vertical" className="h-5" />
                    <div className="flex items-center gap-2">
                        <Briefcase className="h-5 w-5 text-primary" />
                        <span className="font-semibold">Profile Settings</span>
                    </div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
                {/* Profile Hero */}
                <div className="flex items-center gap-5 mb-8">
                    <Avatar className="h-20 w-20 border-4 border-background shadow-lg">
                        <AvatarImage src={user?.avatar || undefined} />
                        <AvatarFallback className="bg-gradient-to-br from-primary to-primary/60 text-primary-foreground text-2xl font-bold">
                            {initials}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <h1 className="text-2xl font-bold">{user?.name}</h1>
                        <p className="text-muted-foreground">{user?.email}</p>
                        {joinedDate && <p className="text-xs text-muted-foreground mt-1">Member since {joinedDate}</p>}
                    </div>
                </div>

                <Tabs defaultValue="account" className="space-y-6">
                    <TabsList>
                        <TabsTrigger value="account" className="gap-2">
                            <User className="h-4 w-4" /> Account
                        </TabsTrigger>
                        <TabsTrigger value="security" className="gap-2">
                            <Shield className="h-4 w-4" /> Security
                        </TabsTrigger>
                        <TabsTrigger value="danger" className="gap-2 text-destructive data-[state=active]:text-destructive">
                            <TriangleAlert className="h-4 w-4" /> Danger Zone
                        </TabsTrigger>
                    </TabsList>

                    {/* ── Account Tab ──────────────────────────────────────────── */}
                    <TabsContent value="account">
                        <Card>
                            <CardHeader>
                                <CardTitle>Account Information</CardTitle>
                                <CardDescription>Update your display name and profile picture.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleProfileSave} className="space-y-5">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Full Name</Label>
                                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="avatar">Avatar URL <span className="text-muted-foreground text-xs">(optional)</span></Label>
                                        <div className="flex gap-3 items-center">
                                            <Input
                                                id="avatar"
                                                value={avatar}
                                                onChange={(e) => setAvatar(e.target.value)}
                                                placeholder="https://example.com/photo.jpg"
                                                className="flex-1"
                                            />
                                            {avatar && (
                                                <Avatar className="h-9 w-9 shrink-0">
                                                    <AvatarImage src={avatar} />
                                                    <AvatarFallback>{initials}</AvatarFallback>
                                                </Avatar>
                                            )}
                                        </div>
                                        <p className="text-xs text-muted-foreground">Tip: Use a Gravatar URL or a direct link to an image.</p>
                                    </div>
                                    <div className="space-y-1">
                                        <Label>Email</Label>
                                        <Input value={user?.email} disabled className="text-muted-foreground" />
                                        <p className="text-xs text-muted-foreground">Email address cannot be changed.</p>
                                    </div>
                                    <Button type="submit" disabled={savingProfile}>
                                        {savingProfile ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Saving...</> : 'Save Changes'}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* ── Security Tab ─────────────────────────────────────────── */}
                    <TabsContent value="security">
                        <Card>
                            <CardHeader>
                                <CardTitle>Change Password</CardTitle>
                                <CardDescription>
                                    {(user as any)?.hasPassword === false
                                        ? 'Your account uses Google Sign-In. Set a password to also enable email login.'
                                        : 'Choose a strong password to keep your account secure.'}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handlePasswordChange} className="space-y-5">
                                    {(user as any)?.hasPassword !== false && (
                                        <div className="space-y-2">
                                            <Label htmlFor="currentPw">Current Password</Label>
                                            <div className="relative">
                                                <Input
                                                    id="currentPw"
                                                    type={showCurrent ? 'text' : 'password'}
                                                    value={currentPassword}
                                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                                    className="pr-10"
                                                    placeholder="Your current password"
                                                />
                                                <button type="button" onClick={() => setShowCurrent(!showCurrent)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                                                    {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                    <div className="space-y-2">
                                        <Label htmlFor="newPw">New Password</Label>
                                        <div className="relative">
                                            <Input
                                                id="newPw"
                                                type={showNew ? 'text' : 'password'}
                                                value={newPassword}
                                                onChange={(e) => setNewPassword(e.target.value)}
                                                className="pr-10"
                                                placeholder="At least 6 characters"
                                            />
                                            <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                                                {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="confirmPw">Confirm New Password</Label>
                                        <Input
                                            id="confirmPw"
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="Repeat new password"
                                        />
                                    </div>
                                    <Button type="submit" disabled={savingPassword}>
                                        {savingPassword ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Updating...</> : 'Update Password'}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* ── Danger Zone Tab ──────────────────────────────────────── */}
                    <TabsContent value="danger">
                        <div className="space-y-4">
                            {/* Reset Data */}
                            <Card className="border-orange-200 dark:border-orange-900">
                                <CardHeader>
                                    <CardTitle className="text-orange-600">Reset Application Data</CardTitle>
                                    <CardDescription>Permanently delete all your job applications. Your account will remain active.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="outline" className="border-orange-300 text-orange-600 hover:bg-orange-50 hover:text-orange-700">
                                                Clear All Applications
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Clear all applications?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This will permanently delete all your job applications. This action cannot be undone.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={handleResetData} className="bg-orange-600 hover:bg-orange-700">
                                                    Yes, clear everything
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </CardContent>
                            </Card>

                            {/* Delete Account */}
                            <Card className="border-destructive/40">
                                <CardHeader>
                                    <CardTitle className="text-destructive">Delete Account</CardTitle>
                                    <CardDescription>Permanently delete your account and all associated data. This cannot be undone.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="destructive">Delete My Account</Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Delete your account?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This will permanently delete your account, all your applications, and all your data. This action <strong>cannot be undone</strong>.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={handleDeleteAccount} className="bg-destructive hover:bg-destructive/90">
                                                    Yes, delete my account
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    );
}
