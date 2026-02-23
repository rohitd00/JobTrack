export type ApplicationStatus = 
  | 'Applied'
  | 'Phone Screen'
  | 'Interview'
  | 'Technical'
  | 'Final Round'
  | 'Offer'
  | 'Accepted'
  | 'Rejected'
  | 'Withdrawn'
  | 'Ghosted';

export interface JobApplication {
  id: string;
  companyName: string;
  position: string;
  status: ApplicationStatus;
  dateApplied: string;
  location?: string;
  salary?: string;
  jobUrl?: string;
  contactName?: string;
  contactEmail?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationStats {
  total: number;
  byStatus: Record<ApplicationStatus, number>;
  responseRate: number;
  interviewRate: number;
  offerRate: number;
}

export const STATUS_COLORS: Record<ApplicationStatus, string> = {
  'Applied': 'bg-blue-500',
  'Phone Screen': 'bg-yellow-500',
  'Interview': 'bg-purple-500',
  'Technical': 'bg-indigo-500',
  'Final Round': 'bg-pink-500',
  'Offer': 'bg-green-500',
  'Accepted': 'bg-emerald-600',
  'Rejected': 'bg-red-500',
  'Withdrawn': 'bg-gray-500',
  'Ghosted': 'bg-slate-400',
};

export const STATUS_LABELS: ApplicationStatus[] = [
  'Applied',
  'Phone Screen',
  'Interview',
  'Technical',
  'Final Round',
  'Offer',
  'Accepted',
  'Rejected',
  'Withdrawn',
  'Ghosted',
];
