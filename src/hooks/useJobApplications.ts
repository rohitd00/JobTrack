import { useMemo, useCallback } from 'react';
import type { JobApplication, ApplicationStatus, ApplicationStats } from '@/types/jobApplication';
import { useLocalStorage } from './useLocalStorage';

const STORAGE_KEY = 'job-applications';

export function useJobApplications() {
  const [applications, setApplications] = useLocalStorage<JobApplication[]>(STORAGE_KEY, []);

  const addApplication = useCallback((application: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newApplication: JobApplication = {
      ...application,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    setApplications((prev) => [newApplication, ...prev]);
    return newApplication;
  }, [setApplications]);

  const updateApplication = useCallback((id: string, updates: Partial<JobApplication>) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id
          ? { ...app, ...updates, updatedAt: new Date().toISOString() }
          : app
      )
    );
  }, [setApplications]);

  const deleteApplication = useCallback((id: string) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  }, [setApplications]);

  const getApplicationById = useCallback((id: string) => {
    return applications.find((app) => app.id === id);
  }, [applications]);

  const stats: ApplicationStats = useMemo(() => {
    const total = applications.length;
    const byStatus = applications.reduce((acc, app) => {
      acc[app.status] = (acc[app.status] || 0) + 1;
      return acc;
    }, {} as Record<ApplicationStatus, number>);

    const responded = applications.filter(
      (app) => app.status !== 'Applied'
    ).length;
    
    const interviewed = applications.filter(
      (app) => ['Interview', 'Technical', 'Final Round', 'Offer', 'Accepted'].includes(app.status)
    ).length;
    
    const offers = applications.filter(
      (app) => ['Offer', 'Accepted'].includes(app.status)
    ).length;

    return {
      total,
      byStatus,
      responseRate: total > 0 ? Math.round((responded / total) * 100) : 0,
      interviewRate: total > 0 ? Math.round((interviewed / total) * 100) : 0,
      offerRate: total > 0 ? Math.round((offers / total) * 100) : 0,
    };
  }, [applications]);

  return {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    getApplicationById,
    stats,
  };
}
