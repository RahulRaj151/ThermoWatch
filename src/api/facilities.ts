import { IndustrialFacility } from './types';
import { MOCK_FACILITIES } from './mockData';
import { apiClient, isDemoModeActive } from './client';

export async function fetchFacilities(search?: string, category?: string): Promise<IndustrialFacility[]> {
  if (isDemoModeActive()) {
    await new Promise((resolve) => setTimeout(resolve, 70));
    let facilities = [...MOCK_FACILITIES];

    if (search) {
      const q = search.toLowerCase();
      facilities = facilities.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.district.toLowerCase().includes(q) ||
          f.state.toLowerCase().includes(q) ||
          f.sector.toLowerCase().includes(q) ||
          f.operator.toLowerCase().includes(q)
      );
    }

    if (category && category !== 'all') {
      facilities = facilities.filter((f) => f.category === category);
    }

    return facilities;
  }

  const queryParams = new URLSearchParams();
  if (search) queryParams.set('q', search);
  if (category) queryParams.set('category', category);

  return apiClient<IndustrialFacility[]>(`/api/v1/facilities?${queryParams.toString()}`);
}

export async function fetchFacilityById(id: string): Promise<IndustrialFacility | null> {
  if (isDemoModeActive()) {
    await new Promise((resolve) => setTimeout(resolve, 50));
    return MOCK_FACILITIES.find((f) => f.id === id) || null;
  }

  try {
    return await apiClient<IndustrialFacility>(`/api/v1/facilities/${id}`);
  } catch {
    return null;
  }
}
