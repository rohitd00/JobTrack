import { useState } from 'react';
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Plus, Briefcase, BarChart3, List, RefreshCw, LogOut, User } from 'lucide-react';
import { useApiJobApplications } from '@/hooks/useApiJobApplications';
import { useAuth } from '@/contexts/AuthContext';
import type { JobApplication } from '@/types/jobApplication';
import { StatsDashboard } from '@/components/StatsDashboard';
import { ApplicationForm } from '@/components/ApplicationForm';
import { ApplicationList } from '@/components/ApplicationList';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/LoginPage';
import { SignupPage } from '@/pages/SignupPage';
import { AuthCallbackPage } from '@/pages/AuthCallbackPage';
import { ForgotPasswordPage } from '@/pages/ForgotPasswordPage';
import { ResetPasswordPage } from '@/pages/ResetPasswordPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

// ─── Main App Dashboard (shown at /app) ──────────────────────────────────────
function AppDashboard() {
  const { applications, addApplication, updateApplication, deleteApplication, stats, loading, refresh } =
    useApiJobApplications();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<JobApplication | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleAdd = async (data: any) => {
    try {
      await addApplication(data);
      toast.success('Application added!');
    } catch {
      toast.error('Failed to add application');
    }
  };

  const handleEdit = async (data: any) => {
    if (editingApp) {
      try {
        await updateApplication(editingApp.id, data);
        toast.success('Application updated!');
        setEditingApp(null);
      } catch {
        toast.error('Failed to update application');
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this application?')) {
      try {
        await deleteApplication(id);
        toast.success('Application deleted');
      } catch {
        toast.error('Failed to delete application');
      }
    }
  };

  const openAddForm = () => { setEditingApp(null); setIsFormOpen(true); };
  const openEditForm = (app: JobApplication) => { setEditingApp(app); setIsFormOpen(true); };
  const closeForm = () => { setIsFormOpen(false); setEditingApp(null); };

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold leading-none">JobTrack</h1>
                <p className="text-xs text-muted-foreground">Application Tracker</p>
              </div>
            </Link>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={refresh} title="Refresh">
                <RefreshCw className="h-4 w-4" />
              </Button>
              <Button onClick={openAddForm} className="gap-2">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Add Application</span>
                <span className="sm:hidden">Add</span>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 rounded-full p-0">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={user?.avatar || undefined} alt={user?.name} />
                      <AvatarFallback className="bg-gradient-to-br from-primary to-primary/60 text-primary-foreground text-sm font-semibold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <div className="px-3 py-2">
                    <p className="font-medium text-sm truncate">{user?.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate('/app/profile')} className="gap-2 cursor-pointer">
                    <User className="h-4 w-4" />
                    Profile Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="gap-2 text-red-600 cursor-pointer">
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="dashboard" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="applications" className="gap-2">
              <List className="h-4 w-4" />
              Applications
              {applications.length > 0 && (
                <span className="ml-1 text-xs bg-primary/15 text-primary rounded-full px-1.5 py-0.5 font-medium">
                  {applications.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <StatsDashboard stats={stats} />
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Recent Applications</h2>
                <Button variant="link" onClick={() => setActiveTab('applications')}>View All</Button>
              </div>
              <ApplicationList applications={applications.slice(0, 5)} onEdit={openEditForm} onDelete={handleDelete} loading={loading} />
            </div>
          </TabsContent>

          <TabsContent value="applications">
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">All Applications</h2>
              <ApplicationList applications={applications} onEdit={openEditForm} onDelete={handleDelete} loading={loading} />
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <ApplicationForm isOpen={isFormOpen} onClose={closeForm} onSubmit={editingApp ? handleEdit : handleAdd} initialData={editingApp} />
    </div>
  );
}

// ─── Root App with Router ────────────────────────────────────────────────────
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/auth/callback" element={<AuthCallbackPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        <Route path="/app" element={<ProtectedRoute><AppDashboard /></ProtectedRoute>} />
        <Route path="/app/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster position="bottom-right" />
    </>
  );
}

export default App;
