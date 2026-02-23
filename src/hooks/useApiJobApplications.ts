import { useState, useEffect, useCallback } from 'react';
import type { JobApplication, ApplicationStats, ApplicationStatus } from '@/types/jobApplication';
import { useAuth } from '@/contexts/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export function useApiJobApplications() {
  const { token, logout } = useAuth();
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [stats, setStats] = useState<ApplicationStats>({
    total: 0,
    byStatus: {} as Record<ApplicationStatus, number>,
    responseRate: 0,
    interviewRate: 0,
    offerRate: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const authHeaders = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };

  const handleResponse = async (res: Response) => {
    if (res.status === 401) {
      logout();
      throw new Error('Session expired. Please log in again.');
    }
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || `Request failed: ${res.status}`);
    }
    return res.json();
  };

  const fetchApplications = useCallback(async () => {
    if (!token) return;
    try {
      setLoading(true);
      const data = await fetch(`${API_URL}/applications`, { headers: authHeaders }).then(handleResponse);
      setApplications(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const fetchStats = useCallback(async () => {
    if (!token) return;
    try {
      const data = await fetch(`${API_URL}/applications/stats/summary`, { headers: authHeaders }).then(handleResponse);
      setStats(data);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchApplications();
      fetchStats();
    }
  }, [fetchApplications, fetchStats, token]);

  const addApplication = useCallback(async (application: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newApp = await fetch(`${API_URL}/applications`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify(application),
    }).then(handleResponse);
    setApplications((prev) => [newApp, ...prev]);
    await fetchStats();
    return newApp;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, fetchStats]);

  const updateApplication = useCallback(async (id: string, updates: Partial<JobApplication>) => {
    const updatedApp = await fetch(`${API_URL}/applications/${id}`, {
      method: 'PUT',
      headers: authHeaders,
      body: JSON.stringify(updates),
    }).then(handleResponse);
    setApplications((prev) => prev.map((app) => (app.id === id ? updatedApp : app)));
    await fetchStats();
    return updatedApp;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, fetchStats]);

  const deleteApplication = useCallback(async (id: string) => {
    await fetch(`${API_URL}/applications/${id}`, {
      method: 'DELETE',
      headers: authHeaders,
    }).then(handleResponse);
    setApplications((prev) => prev.filter((app) => app.id !== id));
    await fetchStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, fetchStats]);

  const getApplicationById = useCallback((id: string) => {
    return applications.find((app) => app.id === id);
  }, [applications]);

  return {
    applications,
    stats,
    loading,
    error,
    addApplication,
    updateApplication,
    deleteApplication,
    getApplicationById,
    refresh: fetchApplications,
  };
}
