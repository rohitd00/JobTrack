export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

/** Origin of the API (empty when API_URL is same-origin, e.g. `/api`). */
export const BACKEND_URL = API_URL.replace(/\/api$/, '');
