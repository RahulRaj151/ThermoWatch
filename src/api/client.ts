/**
 * Base API Client for ThermoWatch
 * Configured to seamlessly switch between local mock data (for standalone/demo mode)
 * and FastAPI + PostGIS backend (when VITE_API_BASE_URL is provided).
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const FORCE_DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true' || !API_BASE_URL;

export const isDemoModeActive = (): boolean => {
  return FORCE_DEMO_MODE;
};

export async function apiClient<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  if (FORCE_DEMO_MODE) {
    throw new Error('DEMO_MODE_ACTIVE');
  }

  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(options.headers || {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`API Error [${response.status}]: ${errorBody || response.statusText}`);
  }

  return response.json() as Promise<T>;
}
