import { ThermalIncident, FilterState } from './types';
import { MOCK_INCIDENTS } from './mockData';
import { apiClient, isDemoModeActive } from './client';

export async function fetchThermalIncidents(filters?: Partial<FilterState>): Promise<ThermalIncident[]> {
  if (isDemoModeActive()) {
    // Simulate realistic async network roundtrip
    await new Promise((resolve) => setTimeout(resolve, 80));

    let results = [...MOCK_INCIDENTS];

    if (filters) {
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        results = results.filter(
          (inc) =>
            inc.id.toLowerCase().includes(q) ||
            inc.state.toLowerCase().includes(q) ||
            inc.district.toLowerCase().includes(q) ||
            inc.regionName.toLowerCase().includes(q) ||
            inc.nearestFacility.name.toLowerCase().includes(q) ||
            inc.classification.toLowerCase().includes(q)
        );
      }

      if (filters.region && filters.region !== 'all') {
        results = results.filter(
          (inc) =>
            inc.state.toLowerCase() === filters.region?.toLowerCase() ||
            inc.regionName.toLowerCase().includes(filters.region?.toLowerCase() || '')
        );
      }

      if (filters.classification && filters.classification !== 'all') {
        results = results.filter((inc) => inc.classification === filters.classification);
      }

      if (filters.priority && filters.priority !== 'all') {
        results = results.filter((inc) => inc.priorityLevel === filters.priority);
      }

      if (filters.minFRP && filters.minFRP > 0) {
        results = results.filter((inc) => inc.frp >= (filters.minFRP || 0));
      }

      if (filters.minPersistence && filters.minPersistence > 0) {
        results = results.filter((inc) => inc.persistenceDays >= (filters.minPersistence || 0));
      }

      if (filters.satellite && filters.satellite !== 'all') {
        results = results.filter((inc) => inc.satellite === filters.satellite);
      }

      if (filters.facilityProximityOnly) {
        results = results.filter((inc) => inc.nearestFacility.distanceKm <= 2.0);
      }
    }

    return results;
  }

  const queryParams = new URLSearchParams();
  if (filters?.searchQuery) queryParams.set('q', filters.searchQuery);
  if (filters?.region) queryParams.set('region', filters.region);
  if (filters?.classification) queryParams.set('classification', filters.classification);
  if (filters?.priority) queryParams.set('priority', filters.priority);
  if (filters?.minFRP) queryParams.set('min_frp', filters.minFRP.toString());

  return apiClient<ThermalIncident[]>(`/api/v1/incidents?${queryParams.toString()}`);
}

export async function fetchIncidentById(id: string): Promise<ThermalIncident | null> {
  if (isDemoModeActive()) {
    await new Promise((resolve) => setTimeout(resolve, 60));
    const incident = MOCK_INCIDENTS.find((item) => item.id.toUpperCase() === id.toUpperCase());
    return incident || null;
  }

  try {
    return await apiClient<ThermalIncident>(`/api/v1/incidents/${id}`);
  } catch {
    return null;
  }
}
