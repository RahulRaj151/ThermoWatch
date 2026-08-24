export type ThermalClassification =
  | 'Industrial Fire'
  | 'Industrial Thermal Source'
  | 'Persistent Thermal Source'
  | 'Agricultural / Biomass'
  | 'Uncertain / Gas Flare';

export type PriorityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type SatelliteInstrument = 'VIIRS' | 'MODIS';
export type SatellitePlatform = 'SNPP-VIIRS' | 'NOAA-20-VIIRS' | 'NOAA-21-VIIRS' | 'Aqua-MODIS' | 'Terra-MODIS';

export interface TemporalObservation {
  date: string; // YYYY-MM-DD
  time: string; // HH:mm UTC
  frp: number; // Fire Radiative Power (MW)
  brightnessTemp4: number; // Band 21/I4 Brightness Temp (Kelvin)
  brightnessTemp11: number; // Band 31/I5 Background Temp (Kelvin)
  satellite: SatellitePlatform;
  confidence: number;
}

export interface NearbyFacilityCorrelation {
  facilityId: string;
  name: string;
  osmId: string;
  type: string; // 'Steel Smelter' | 'Petrochemical Refinery' | 'Thermal Power Plant' | 'Cement Kiln' | etc.
  category: 'Heavy Industrial' | 'Power Generation' | 'Chemical' | 'Manufacturing' | 'Mining';
  distanceKm: number;
  azimuthDeg: number;
  correlationStrength: 'VERY HIGH' | 'HIGH' | 'MEDIUM' | 'LOW';
  activeEmissionsPermit: boolean;
  registeredStackCount: number;
}

export interface AiFactorAttribution {
  factor: string;
  weight: number; // 0 to 1
  impact: 'positive' | 'negative' | 'neutral';
  description: string;
  evidenceValue: string;
}

export interface PriorityScoreBreakdown {
  overallScore: number; // 0 to 100
  intensityScore: number; // 0 to 100
  persistenceScore: number; // 0 to 100
  proximityScore: number; // 0 to 100
  recurrenceScore: number; // 0 to 100
  historicalRiskScore: number; // 0 to 100
}

export interface SatelliteContextData {
  opticalImageUrl?: string;
  thermalOverlayUrl?: string;
  osmFootprintCoordinates?: [number, number][];
  band31Radiance?: number;
  cloudCoverPercent: number;
  solarZenithAngle: number;
  sensorScanAngle: number;
}

export interface ThermalIncident {
  id: string; // e.g. "TW-18427"
  latitude: number;
  longitude: number;
  state: string;
  district: string;
  regionName: string;
  firstDetected: string; // ISO 8601 UTC
  lastDetected: string; // ISO 8601 UTC
  timestamp: string; // Latest detection ISO UTC
  satellite: SatellitePlatform;
  instrument: SatelliteInstrument;
  confidence: number; // 0 to 100%
  frp: number; // Latest / Peak FRP (MW)
  peakFrp: number;
  meanFrp: number;
  brightnessTemp4: number; // Kelvin (e.g. 368.4 K)
  brightnessTemp11: number; // Kelvin (e.g. 294.2 K)
  scanAngle: number; // deg
  trackAngle: number; // deg
  classification: ThermalClassification;
  aiConfidence: number; // 0.0 - 100.0%
  priorityLevel: PriorityLevel;
  priorityScore: number; // 0 - 100
  priorityBreakdown: PriorityScoreBreakdown;
  persistenceDays: number;
  totalObservations90d: number;
  recurrenceFrequency: string; // e.g. "Daily recurrent", "Intermittent", "Single-event pulse"
  nearestFacility: NearbyFacilityCorrelation;
  secondaryFacilities: NearbyFacilityCorrelation[];
  aiExplanations: string[];
  factorAttributions: AiFactorAttribution[];
  temporalHistory: TemporalObservation[];
  satelliteContext: SatelliteContextData;
  operationalStatus: 'ACTIVE_MONITORING' | 'INVESTIGATION_OPEN' | 'VERIFIED_INDUSTRIAL' | 'FLAGGED_ESCALATION' | 'RESOLVED';
  analystNotes?: string;
}

export interface IndustrialFacility {
  id: string;
  name: string;
  osmId: string;
  type: string;
  category: string;
  state: string;
  district: string;
  latitude: number;
  longitude: number;
  operator: string;
  sector: string;
  monitoredSince: string;
  totalAssociatedAnomalies30d: number;
  activeAnomaliesCount: number;
  maxHistoricalFrp: number;
  riskStatus: 'CRITICAL_WATCH' | 'ELEVATED' | 'NOMINAL' | 'INACTIVE';
  polygonCoordinates?: [number, number][];
}

export interface SystemKpis {
  activeThermalEvents: number;
  activeThermalEventsDelta: number;
  persistentSources: number;
  persistentSourcesDelta: number;
  industrialAssociated: number;
  industrialAssociatedDelta: number;
  highPriorityCount: number;
  highPriorityDelta: number;
  criticalPriorityCount: number;
  facilitiesMonitored: number;
  totalFRPOutputMW: number;
  lastDataSyncUtc: string;
  isLiveFeed: boolean;
  firmsSensorStatus: {
    snppViirs: 'OPERATIONAL' | 'DEGRADED';
    noaa20Viirs: 'OPERATIONAL' | 'DEGRADED';
    aquaModis: 'OPERATIONAL' | 'DEGRADED';
    terraModis: 'OPERATIONAL' | 'DEGRADED';
  };
}

export interface FilterState {
  searchQuery: string;
  region: string;
  dateRange: '24h' | '48h' | '7d' | '30d' | 'all';
  classification: string;
  priority: string;
  minFRP: number;
  minPersistence: number;
  satellite: string;
  facilityProximityOnly: boolean;
}

export interface RegionalAnalyticsData {
  region: string;
  state: string;
  activeAnomalies: number;
  persistentCount: number;
  industrialCount: number;
  meanFRP: number;
  maxFRP: number;
  dominantSector: string;
}

export interface ClassificationDistribution {
  name: ThermalClassification;
  count: number;
  percentage: number;
  avgConfidence: number;
  color: string;
}

export interface TimelineTrendPoint {
  date: string;
  totalAnomalies: number;
  industrialCount: number;
  persistentCount: number;
  highPriorityCount: number;
  totalFRP: number;
}
