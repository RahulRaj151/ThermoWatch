import {
  SystemKpis,
  RegionalAnalyticsData,
  ClassificationDistribution,
  TimelineTrendPoint
} from './types';
import {
  MOCK_KPIS,
  MOCK_REGIONAL_ANALYTICS,
  MOCK_CLASSIFICATION_DISTRIBUTION,
  MOCK_TIMELINE_TRENDS
} from './mockData';
import { apiClient, isDemoModeActive } from './client';

export async function fetchSystemKpis(): Promise<SystemKpis> {
  if (isDemoModeActive()) {
    await new Promise((resolve) => setTimeout(resolve, 50));
    return MOCK_KPIS;
  }
  return apiClient<SystemKpis>('/api/v1/analytics/kpis');
}

export async function fetchRegionalAnalytics(): Promise<RegionalAnalyticsData[]> {
  if (isDemoModeActive()) {
    await new Promise((resolve) => setTimeout(resolve, 60));
    return MOCK_REGIONAL_ANALYTICS;
  }
  return apiClient<RegionalAnalyticsData[]>('/api/v1/analytics/regions');
}

export async function fetchClassificationDistribution(): Promise<ClassificationDistribution[]> {
  if (isDemoModeActive()) {
    await new Promise((resolve) => setTimeout(resolve, 50));
    return MOCK_CLASSIFICATION_DISTRIBUTION;
  }
  return apiClient<ClassificationDistribution[]>('/api/v1/analytics/classifications');
}

export async function fetchTimelineTrends(): Promise<TimelineTrendPoint[]> {
  if (isDemoModeActive()) {
    await new Promise((resolve) => setTimeout(resolve, 50));
    return MOCK_TIMELINE_TRENDS;
  }
  return apiClient<TimelineTrendPoint[]>('/api/v1/analytics/timeline');
}
