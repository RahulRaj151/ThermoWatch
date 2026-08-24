import {
  ThermalIncident,
  IndustrialFacility,
  SystemKpis,
  RegionalAnalyticsData,
  ClassificationDistribution,
  TimelineTrendPoint
} from './types';

export const MOCK_FACILITIES: IndustrialFacility[] = [
  {
    id: 'FAC-IND-001',
    name: 'Reliance Jamnagar Petrochemical Complex & Refinery',
    osmId: 'node/384910248',
    type: 'Petrochemical Refinery & Cracker',
    category: 'Heavy Industrial',
    state: 'Gujarat',
    district: 'Jamnagar',
    latitude: 22.3824,
    longitude: 69.8315,
    operator: 'Reliance Industries Ltd.',
    sector: 'Oil & Gas Refining',
    monitoredSince: '2023-01-15',
    totalAssociatedAnomalies30d: 48,
    activeAnomaliesCount: 4,
    maxHistoricalFrp: 218.4,
    riskStatus: 'ELEVATED',
    polygonCoordinates: [
      [69.815, 22.365],
      [69.848, 22.365],
      [69.852, 22.398],
      [69.818, 22.398]
    ]
  },
  {
    id: 'FAC-IND-002',
    name: 'NTPC Korba Super Thermal Power Station',
    osmId: 'way/589201948',
    type: 'Thermal Power Plant (Coal 2600MW)',
    category: 'Power Generation',
    state: 'Chhattisgarh',
    district: 'Korba',
    latitude: 22.3812,
    longitude: 82.6841,
    operator: 'NTPC Limited',
    sector: 'Power Generation',
    monitoredSince: '2023-02-10',
    totalAssociatedAnomalies30d: 62,
    activeAnomaliesCount: 6,
    maxHistoricalFrp: 184.2,
    riskStatus: 'CRITICAL_WATCH',
    polygonCoordinates: [
      [82.671, 22.371],
      [82.698, 22.371],
      [82.698, 22.392],
      [82.671, 22.392]
    ]
  },
  {
    id: 'FAC-IND-003',
    name: 'Tata Steel Jamshedpur Integrated Works',
    osmId: 'way/194820193',
    type: 'Integrated Blast Furnace & Steel Mill',
    category: 'Heavy Industrial',
    state: 'Jharkhand',
    district: 'East Singhbhum',
    latitude: 22.7925,
    longitude: 86.2028,
    operator: 'Tata Steel Limited',
    sector: 'Metals & Metallurgy',
    monitoredSince: '2022-11-01',
    totalAssociatedAnomalies30d: 39,
    activeAnomaliesCount: 3,
    maxHistoricalFrp: 165.8,
    riskStatus: 'ELEVATED'
  },
  {
    id: 'FAC-IND-004',
    name: 'JSPL Angul Integrated Steel & Pellet Plant',
    osmId: 'way/902834192',
    type: 'Coal Gasification & Steel Smelter',
    category: 'Heavy Industrial',
    state: 'Odisha',
    district: 'Angul',
    latitude: 20.8415,
    longitude: 85.1482,
    operator: 'Jindal Steel & Power',
    sector: 'Metals & Metallurgy',
    monitoredSince: '2023-03-20',
    totalAssociatedAnomalies30d: 44,
    activeAnomaliesCount: 5,
    maxHistoricalFrp: 195.0,
    riskStatus: 'CRITICAL_WATCH'
  },
  {
    id: 'FAC-IND-005',
    name: 'Adani Hazira Port & Petrochemicals Terminal',
    osmId: 'way/482019349',
    type: 'Petrochemical & LNG Terminal',
    category: 'Chemical',
    state: 'Gujarat',
    district: 'Surat',
    latitude: 21.1082,
    longitude: 72.6451,
    operator: 'Adani Hazira Port Ltd.',
    sector: 'Chemicals & Storage',
    monitoredSince: '2023-04-12',
    totalAssociatedAnomalies30d: 22,
    activeAnomaliesCount: 2,
    maxHistoricalFrp: 112.4,
    riskStatus: 'NOMINAL'
  },
  {
    id: 'FAC-IND-006',
    name: 'RINL Visakhapatnam Steel Plant',
    osmId: 'way/719283019',
    type: 'Coastal Integrated Steel Plant',
    category: 'Heavy Industrial',
    state: 'Andhra Pradesh',
    district: 'Visakhapatnam',
    latitude: 17.6324,
    longitude: 83.1845,
    operator: 'Rashtriya Ispat Nigam Ltd.',
    sector: 'Metals & Metallurgy',
    monitoredSince: '2023-01-08',
    totalAssociatedAnomalies30d: 31,
    activeAnomaliesCount: 3,
    maxHistoricalFrp: 147.6,
    riskStatus: 'NOMINAL'
  },
  {
    id: 'FAC-IND-007',
    name: 'JSW Steel Vijayanagar Works',
    osmId: 'way/302918471',
    type: 'Direct Reduced Iron & Corex Plant',
    category: 'Heavy Industrial',
    state: 'Karnataka',
    district: 'Bellary',
    latitude: 15.1842,
    longitude: 76.6628,
    operator: 'JSW Steel Ltd.',
    sector: 'Metals & Metallurgy',
    monitoredSince: '2023-05-18',
    totalAssociatedAnomalies30d: 37,
    activeAnomaliesCount: 4,
    maxHistoricalFrp: 158.3,
    riskStatus: 'ELEVATED'
  },
  {
    id: 'FAC-IND-008',
    name: 'IOCL Paradip Refinery Complex',
    osmId: 'way/682910482',
    type: 'Crude Distillation & Fluidized Cracker',
    category: 'Heavy Industrial',
    state: 'Odisha',
    district: 'Jagatsinghpur',
    latitude: 20.2731,
    longitude: 86.6419,
    operator: 'Indian Oil Corporation Ltd.',
    sector: 'Oil & Gas Refining',
    monitoredSince: '2023-02-28',
    totalAssociatedAnomalies30d: 29,
    activeAnomaliesCount: 3,
    maxHistoricalFrp: 176.9,
    riskStatus: 'ELEVATED'
  },
  {
    id: 'FAC-IND-009',
    name: 'Haldia Petrochemicals Complex',
    osmId: 'way/819203918',
    type: 'Naphtha Cracker & Polymer Plant',
    category: 'Chemical',
    state: 'West Bengal',
    district: 'Purba Medinipur',
    latitude: 22.0642,
    longitude: 88.0841,
    operator: 'Haldia Petrochemicals Ltd.',
    sector: 'Chemicals & Polymers',
    monitoredSince: '2023-03-01',
    totalAssociatedAnomalies30d: 19,
    activeAnomaliesCount: 2,
    maxHistoricalFrp: 98.4,
    riskStatus: 'NOMINAL'
  },
  {
    id: 'FAC-IND-010',
    name: 'Singrauli Thermal Power Station',
    osmId: 'way/501928374',
    type: 'Super Thermal Coal Power (2000MW)',
    category: 'Power Generation',
    state: 'Madhya Pradesh',
    district: 'Singrauli',
    latitude: 24.1028,
    longitude: 82.6841,
    operator: 'NTPC Limited',
    sector: 'Power Generation',
    monitoredSince: '2023-01-20',
    totalAssociatedAnomalies30d: 53,
    activeAnomaliesCount: 5,
    maxHistoricalFrp: 189.5,
    riskStatus: 'CRITICAL_WATCH'
  }
];

export const MOCK_INCIDENTS: ThermalIncident[] = [
  {
    id: 'TW-18427',
    latitude: 22.3854,
    longitude: 69.8362,
    state: 'Gujarat',
    district: 'Jamnagar',
    regionName: 'Jamnagar Refining Corridor',
    firstDetected: '2026-08-18T03:14:22Z',
    lastDetected: '2026-08-24T20:45:10Z',
    timestamp: '2026-08-24T20:45:10Z',
    satellite: 'SNPP-VIIRS',
    instrument: 'VIIRS',
    confidence: 96,
    frp: 142.4,
    peakFrp: 168.2,
    meanFrp: 124.7,
    brightnessTemp4: 368.8,
    brightnessTemp11: 294.6,
    scanAngle: 18.4,
    trackAngle: 12.1,
    classification: 'Industrial Thermal Source',
    aiConfidence: 94.8,
    priorityLevel: 'HIGH',
    priorityScore: 84,
    priorityBreakdown: {
      overallScore: 84,
      intensityScore: 86,
      persistenceScore: 92,
      proximityScore: 95,
      recurrenceScore: 82,
      historicalRiskScore: 65
    },
    persistenceDays: 7,
    totalObservations90d: 34,
    recurrenceFrequency: 'Daily continuous (Flare Stack / Processing)',
    nearestFacility: {
      facilityId: 'FAC-IND-001',
      name: 'Reliance Jamnagar Petrochemical Complex',
      osmId: 'node/384910248',
      type: 'Petrochemical Refinery & Cracker',
      category: 'Heavy Industrial',
      distanceKm: 0.58,
      azimuthDeg: 142,
      correlationStrength: 'VERY HIGH',
      activeEmissionsPermit: true,
      registeredStackCount: 14
    },
    secondaryFacilities: [
      {
        facilityId: 'FAC-IND-001-B',
        name: 'Motikhavdi Tank Farm & Storage Terminal',
        osmId: 'way/92817264',
        type: 'Crude Oil Storage Terminal',
        category: 'Chemical',
        distanceKm: 1.45,
        azimuthDeg: 280,
        correlationStrength: 'MEDIUM',
        activeEmissionsPermit: true,
        registeredStackCount: 2
      }
    ],
    aiExplanations: [
      'Temporal signature exhibits 7 consecutive days of continuous elevated thermal radiation.',
      'Spatial coordinate sits within 580m radius of licensed elevated flare stack infrastructure (OSM tag: man_made=flare).',
      'Band I4/I5 temperature differential (ΔT = 74.2 K) is consistent with intense localized hydrocarbon combustion.',
      'No perimeter spread or spatial drift observed across successive satellite overpasses (MODIS & VIIRS concordance).',
      'Historical thermal baseline confirms seasonal operation matching turnaround schedule.'
    ],
    factorAttributions: [
      {
        factor: 'Spatial Proximity to Heavy Industrial Asset',
        weight: 0.95,
        impact: 'positive',
        description: '580m from designated refinery cracking zone',
        evidenceValue: '0.58 km (OSM match)'
      },
      {
        factor: 'Multi-Day Temporal Persistence',
        weight: 0.92,
        impact: 'positive',
        description: 'Active across 7 consecutive daily satellite overpasses',
        evidenceValue: '7 days continuous'
      },
      {
        factor: 'Thermal Radiative Power (FRP) Magnitude',
        weight: 0.86,
        impact: 'positive',
        description: 'Peak FRP 168.2 MW exceeds standard agricultural threshold (>30 MW)',
        evidenceValue: '142.4 MW current'
      },
      {
        factor: 'Sub-pixel Radiance Ratio (I4/I5)',
        weight: 0.88,
        impact: 'positive',
        description: 'High brightness temperature (368.8K) with stable background (294.6K)',
        evidenceValue: 'ΔT = 74.2 K'
      },
      {
        factor: 'Spatial Expansion Rate (Perimeter Drift)',
        weight: 0.94,
        impact: 'neutral',
        description: 'Zero directional spread velocity; coordinates strictly stationary',
        evidenceValue: '0.00 m/hr drift'
      }
    ],
    temporalHistory: [
      { date: '2026-08-18', time: '03:14', frp: 98.4, brightnessTemp4: 345.2, brightnessTemp11: 292.1, satellite: 'SNPP-VIIRS', confidence: 88 },
      { date: '2026-08-19', time: '18:22', frp: 115.0, brightnessTemp4: 352.4, brightnessTemp11: 293.4, satellite: 'NOAA-20-VIIRS', confidence: 92 },
      { date: '2026-08-20', time: '02:48', frp: 132.8, brightnessTemp4: 360.1, brightnessTemp11: 294.0, satellite: 'SNPP-VIIRS', confidence: 94 },
      { date: '2026-08-21', time: '19:10', frp: 168.2, brightnessTemp4: 374.5, brightnessTemp11: 295.2, satellite: 'Aqua-MODIS', confidence: 96 },
      { date: '2026-08-22', time: '03:30', frp: 144.6, brightnessTemp4: 365.3, brightnessTemp11: 293.8, satellite: 'SNPP-VIIRS', confidence: 95 },
      { date: '2026-08-23', time: '18:55', frp: 138.1, brightnessTemp4: 362.0, brightnessTemp11: 294.1, satellite: 'NOAA-20-VIIRS', confidence: 95 },
      { date: '2026-08-24', time: '20:45', frp: 142.4, brightnessTemp4: 368.8, brightnessTemp11: 294.6, satellite: 'SNPP-VIIRS', confidence: 96 }
    ],
    satelliteContext: {
      cloudCoverPercent: 4.2,
      solarZenithAngle: 114.5,
      sensorScanAngle: 18.4
    },
    operationalStatus: 'ACTIVE_MONITORING',
    analystNotes: 'High-volume elevated flare combustion identified during catalytic cracker regeneration cycle.'
  },
  {
    id: 'TW-18431',
    latitude: 22.3845,
    longitude: 82.6892,
    state: 'Chhattisgarh',
    district: 'Korba',
    regionName: 'Korba Industrial Basin',
    firstDetected: '2026-08-24T18:10:00Z',
    lastDetected: '2026-08-24T21:15:30Z',
    timestamp: '2026-08-24T21:15:30Z',
    satellite: 'NOAA-20-VIIRS',
    instrument: 'VIIRS',
    confidence: 99,
    frp: 284.6,
    peakFrp: 312.0,
    meanFrp: 265.4,
    brightnessTemp4: 392.4,
    brightnessTemp11: 296.8,
    scanAngle: 12.0,
    trackAngle: 8.5,
    classification: 'Industrial Fire',
    aiConfidence: 96.2,
    priorityLevel: 'CRITICAL',
    priorityScore: 95,
    priorityBreakdown: {
      overallScore: 95,
      intensityScore: 98,
      persistenceScore: 84,
      proximityScore: 97,
      recurrenceScore: 90,
      historicalRiskScore: 96
    },
    persistenceDays: 1,
    totalObservations90d: 4,
    recurrenceFrequency: 'Sudden high-energy pulse',
    nearestFacility: {
      facilityId: 'FAC-IND-002',
      name: 'NTPC Korba Super Thermal Power Station',
      osmId: 'way/589201948',
      type: 'Thermal Power Plant (Coal 2600MW)',
      category: 'Power Generation',
      distanceKm: 0.32,
      azimuthDeg: 215,
      correlationStrength: 'VERY HIGH',
      activeEmissionsPermit: true,
      registeredStackCount: 8
    },
    secondaryFacilities: [
      {
        facilityId: 'FAC-IND-002-C',
        name: 'Korba Coal Stockyard & Conveyor Section 4',
        osmId: 'way/182736412',
        type: 'Bulk Coal Storage',
        category: 'Heavy Industrial',
        distanceKm: 0.48,
        azimuthDeg: 190,
        correlationStrength: 'VERY HIGH',
        activeEmissionsPermit: true,
        registeredStackCount: 0
      }
    ],
    aiExplanations: [
      'Extremely high radiative output (FRP 284.6 MW, peak 312 MW) indicating uncontrolled combustion in open storage yard.',
      'Location coincides precisely with bulk coal stockyard boundary 320m from main generating unit.',
      'Sharp delta in Band I4 (392.4 K) is characteristic of massive subsurface/surface open coal spontaneous combustion.',
      'Fast ramp rate: FRP escalated from 0 MW baseline to 284+ MW within single satellite overpass cycle.',
      'CRITICAL priority triggered due to proximity to primary 400kV transmission switchyard.'
    ],
    factorAttributions: [
      {
        factor: 'Extreme Thermal Radiative Energy (FRP)',
        weight: 0.98,
        impact: 'positive',
        description: 'FRP of 284.6 MW is in top 1% of industrial thermal events',
        evidenceValue: '284.6 MW'
      },
      {
        factor: 'Proximity to Critical Energy Infrastructure',
        weight: 0.97,
        impact: 'positive',
        description: '320m from NTPC main turbines and conveyor network',
        evidenceValue: '0.32 km'
      },
      {
        factor: 'Sudden Temporal Energy Ramp Rate',
        weight: 0.96,
        impact: 'positive',
        description: 'No prior background signature over preceding 14 days',
        evidenceValue: '+284.6 MW pulse'
      },
      {
        factor: 'Extreme Brightness Temperature',
        weight: 0.94,
        impact: 'positive',
        description: 'Band I4 at 392.4 Kelvin indicates open flame flame front',
        evidenceValue: '392.4 K'
      }
    ],
    temporalHistory: [
      { date: '2026-08-24', time: '18:10', frp: 145.0, brightnessTemp4: 362.1, brightnessTemp11: 295.0, satellite: 'SNPP-VIIRS', confidence: 95 },
      { date: '2026-08-24', time: '21:15', frp: 284.6, brightnessTemp4: 392.4, brightnessTemp11: 296.8, satellite: 'NOAA-20-VIIRS', confidence: 99 }
    ],
    satelliteContext: {
      cloudCoverPercent: 0.0,
      solarZenithAngle: 122.0,
      sensorScanAngle: 12.0
    },
    operationalStatus: 'FLAGGED_ESCALATION',
    analystNotes: 'Immediate escalation dispatched to state disaster management and plant safety superintendents.'
  },
  {
    id: 'TW-18419',
    latitude: 20.8442,
    longitude: 85.1528,
    state: 'Odisha',
    district: 'Angul',
    regionName: 'Angul Steel & Gasification Belt',
    firstDetected: '2026-08-10T04:20:10Z',
    lastDetected: '2026-08-24T19:30:15Z',
    timestamp: '2026-08-24T19:30:15Z',
    satellite: 'Aqua-MODIS',
    instrument: 'MODIS',
    confidence: 94,
    frp: 118.5,
    peakFrp: 135.0,
    meanFrp: 108.2,
    brightnessTemp4: 358.2,
    brightnessTemp11: 295.1,
    scanAngle: 22.4,
    trackAngle: 14.0,
    classification: 'Persistent Thermal Source',
    aiConfidence: 93.4,
    priorityLevel: 'HIGH',
    priorityScore: 79,
    priorityBreakdown: {
      overallScore: 79,
      intensityScore: 78,
      persistenceScore: 96,
      proximityScore: 94,
      recurrenceScore: 95,
      historicalRiskScore: 60
    },
    persistenceDays: 15,
    totalObservations90d: 78,
    recurrenceFrequency: 'Continuous 24/7 operating baseline',
    nearestFacility: {
      facilityId: 'FAC-IND-004',
      name: 'JSPL Angul Integrated Steel & Pellet Plant',
      osmId: 'way/902834192',
      type: 'Coal Gasification & Steel Smelter',
      category: 'Heavy Industrial',
      distanceKm: 0.42,
      azimuthDeg: 85,
      correlationStrength: 'VERY HIGH',
      activeEmissionsPermit: true,
      registeredStackCount: 12
    },
    secondaryFacilities: [],
    aiExplanations: [
      'Ultra-persistent thermal signature verified continuously over 15 consecutive monitoring days.',
      'Spatially coupled to JSPL coal gasifier syn-gas flare and blast furnace tapping floor.',
      'Consistent diurnal and nocturnal thermal profile confirms steady-state industrial manufacturing process.',
      'No off-site vegetation damage or thermal perimeter migration.'
    ],
    factorAttributions: [
      {
        factor: 'Long-Duration Persistence Score',
        weight: 0.96,
        impact: 'positive',
        description: 'Active over 15 consecutive days with 78 detections in 90 days',
        evidenceValue: '15 days / 78 detections'
      },
      {
        factor: 'Spatial Alignment with Gasification Works',
        weight: 0.94,
        impact: 'positive',
        description: 'Within 420m of syn-gas exhaust complex',
        evidenceValue: '0.42 km'
      },
      {
        factor: 'Stable Power Output Variance',
        weight: 0.82,
        impact: 'positive',
        description: 'Coefficient of variation in FRP < 15% across observations',
        evidenceValue: 'σ/μ = 0.12'
      }
    ],
    temporalHistory: [
      { date: '2026-08-18', time: '04:10', frp: 104.2, brightnessTemp4: 351.2, brightnessTemp11: 294.0, satellite: 'Terra-MODIS', confidence: 91 },
      { date: '2026-08-19', time: '19:40', frp: 110.5, brightnessTemp4: 354.0, brightnessTemp11: 294.5, satellite: 'SNPP-VIIRS', confidence: 93 },
      { date: '2026-08-20', time: '03:55', frp: 112.0, brightnessTemp4: 356.1, brightnessTemp11: 295.0, satellite: 'Aqua-MODIS', confidence: 94 },
      { date: '2026-08-21', time: '18:50', frp: 125.4, brightnessTemp4: 360.5, brightnessTemp11: 295.8, satellite: 'NOAA-20-VIIRS', confidence: 95 },
      { date: '2026-08-22', time: '04:05', frp: 108.0, brightnessTemp4: 353.4, brightnessTemp11: 294.2, satellite: 'Terra-MODIS', confidence: 92 },
      { date: '2026-08-23', time: '19:15', frp: 114.2, brightnessTemp4: 355.8, brightnessTemp11: 294.9, satellite: 'SNPP-VIIRS', confidence: 94 },
      { date: '2026-08-24', time: '19:30', frp: 118.5, brightnessTemp4: 358.2, brightnessTemp11: 295.1, satellite: 'Aqua-MODIS', confidence: 94 }
    ],
    satelliteContext: {
      cloudCoverPercent: 8.0,
      solarZenithAngle: 118.0,
      sensorScanAngle: 22.4
    },
    operationalStatus: 'VERIFIED_INDUSTRIAL',
    analystNotes: 'Verified continuous syn-gas flare baseline. Routine environmental compliance monitoring active.'
  },
  {
    id: 'TW-18408',
    latitude: 22.7961,
    longitude: 86.2085,
    state: 'Jharkhand',
    district: 'East Singhbhum',
    regionName: 'Jamshedpur Metallurgy Zone',
    firstDetected: '2026-08-14T02:30:00Z',
    lastDetected: '2026-08-24T18:40:20Z',
    timestamp: '2026-08-24T18:40:20Z',
    satellite: 'SNPP-VIIRS',
    instrument: 'VIIRS',
    confidence: 97,
    frp: 135.2,
    peakFrp: 152.0,
    meanFrp: 128.4,
    brightnessTemp4: 364.5,
    brightnessTemp11: 296.0,
    scanAngle: 14.8,
    trackAngle: 10.2,
    classification: 'Industrial Thermal Source',
    aiConfidence: 95.1,
    priorityLevel: 'HIGH',
    priorityScore: 81,
    priorityBreakdown: {
      overallScore: 81,
      intensityScore: 82,
      persistenceScore: 90,
      proximityScore: 96,
      recurrenceScore: 88,
      historicalRiskScore: 68
    },
    persistenceDays: 11,
    totalObservations90d: 58,
    recurrenceFrequency: 'Continuous industrial tapping cycle',
    nearestFacility: {
      facilityId: 'FAC-IND-003',
      name: 'Tata Steel Jamshedpur Integrated Works',
      osmId: 'way/194820193',
      type: 'Integrated Blast Furnace & Steel Mill',
      category: 'Heavy Industrial',
      distanceKm: 0.65,
      azimuthDeg: 310,
      correlationStrength: 'VERY HIGH',
      activeEmissionsPermit: true,
      registeredStackCount: 16
    },
    secondaryFacilities: [],
    aiExplanations: [
      'Spatial point co-located with blast furnace slag pit and hot metal ladle transfer building.',
      'Active for 11 consecutive days with cyclical intensity spikes correlating with furnace tapping periods.',
      'No vegetation indices anomaly in surrounding 3km buffer.',
      'Compliant with historical Tata Steel industrial heat signature profile.'
    ],
    factorAttributions: [
      {
        factor: 'Proximity to Blast Furnace Unit',
        weight: 0.96,
        impact: 'positive',
        description: '650m from blast furnace G & H complex',
        evidenceValue: '0.65 km'
      },
      {
        factor: 'Observation Persistence',
        weight: 0.90,
        impact: 'positive',
        description: '11 consecutive days observed',
        evidenceValue: '11 days'
      }
    ],
    temporalHistory: [
      { date: '2026-08-19', time: '02:30', frp: 122.0, brightnessTemp4: 358.0, brightnessTemp11: 295.2, satellite: 'SNPP-VIIRS', confidence: 93 },
      { date: '2026-08-20', time: '18:15', frp: 140.4, brightnessTemp4: 367.2, brightnessTemp11: 296.1, satellite: 'NOAA-20-VIIRS', confidence: 96 },
      { date: '2026-08-21', time: '03:10', frp: 129.8, brightnessTemp4: 361.0, brightnessTemp11: 295.4, satellite: 'SNPP-VIIRS', confidence: 95 },
      { date: '2026-08-22', time: '19:00', frp: 152.0, brightnessTemp4: 372.4, brightnessTemp11: 296.8, satellite: 'Aqua-MODIS', confidence: 97 },
      { date: '2026-08-23', time: '02:50', frp: 131.0, brightnessTemp4: 363.1, brightnessTemp11: 295.8, satellite: 'SNPP-VIIRS', confidence: 94 },
      { date: '2026-08-24', time: '18:40', frp: 135.2, brightnessTemp4: 364.5, brightnessTemp11: 296.0, satellite: 'SNPP-VIIRS', confidence: 97 }
    ],
    satelliteContext: {
      cloudCoverPercent: 2.1,
      solarZenithAngle: 110.2,
      sensorScanAngle: 14.8
    },
    operationalStatus: 'ACTIVE_MONITORING'
  },
  {
    id: 'TW-18442',
    latitude: 24.1082,
    longitude: 82.6894,
    state: 'Madhya Pradesh',
    district: 'Singrauli',
    regionName: 'Singrauli Coal & Power Hub',
    firstDetected: '2026-08-24T19:50:00Z',
    lastDetected: '2026-08-24T21:40:00Z',
    timestamp: '2026-08-24T21:40:00Z',
    satellite: 'SNPP-VIIRS',
    instrument: 'VIIRS',
    confidence: 98,
    frp: 215.3,
    peakFrp: 228.0,
    meanFrp: 201.5,
    brightnessTemp4: 382.1,
    brightnessTemp11: 297.2,
    scanAngle: 15.2,
    trackAngle: 11.0,
    classification: 'Industrial Fire',
    aiConfidence: 94.0,
    priorityLevel: 'CRITICAL',
    priorityScore: 92,
    priorityBreakdown: {
      overallScore: 92,
      intensityScore: 94,
      persistenceScore: 78,
      proximityScore: 96,
      recurrenceScore: 85,
      historicalRiskScore: 92
    },
    persistenceDays: 1,
    totalObservations90d: 3,
    recurrenceFrequency: 'Acute abnormal thermal event',
    nearestFacility: {
      facilityId: 'FAC-IND-010',
      name: 'Singrauli Thermal Power Station',
      osmId: 'way/501928374',
      type: 'Super Thermal Coal Power (2000MW)',
      category: 'Power Generation',
      distanceKm: 0.72,
      azimuthDeg: 165,
      correlationStrength: 'VERY HIGH',
      activeEmissionsPermit: true,
      registeredStackCount: 6
    },
    secondaryFacilities: [],
    aiExplanations: [
      'Elevated thermal intensity (FRP 215.3 MW) in proximity to coal conveyor transfer tower.',
      'Acute onset detected during evening overpass without prior multi-day baseline.',
      'Significant thermal difference between core anomaly and surrounding ash dyke buffer.',
      'Classified as potential industrial fire requiring rapid ground verification.'
    ],
    factorAttributions: [
      {
        factor: 'Abrupt Radiative Power Spike',
        weight: 0.94,
        impact: 'positive',
        description: '215.3 MW from zero prior baseline',
        evidenceValue: '215.3 MW'
      },
      {
        factor: 'Proximity to Coal Conveyor System',
        weight: 0.96,
        impact: 'positive',
        description: '720m from Singrauli coal handling unit',
        evidenceValue: '0.72 km'
      }
    ],
    temporalHistory: [
      { date: '2026-08-24', time: '19:50', frp: 188.0, brightnessTemp4: 374.0, brightnessTemp11: 296.5, satellite: 'Aqua-MODIS', confidence: 95 },
      { date: '2026-08-24', time: '21:40', frp: 215.3, brightnessTemp4: 382.1, brightnessTemp11: 297.2, satellite: 'SNPP-VIIRS', confidence: 98 }
    ],
    satelliteContext: {
      cloudCoverPercent: 5.0,
      solarZenithAngle: 119.5,
      sensorScanAngle: 15.2
    },
    operationalStatus: 'INVESTIGATION_OPEN',
    analystNotes: 'Emergency sensor dispatched. Verification underway with district disaster management.'
  },
  {
    id: 'TW-18395',
    latitude: 20.2785,
    longitude: 86.6482,
    state: 'Odisha',
    district: 'Jagatsinghpur',
    regionName: 'Paradip Coastal Refinery Hub',
    firstDetected: '2026-08-16T01:15:00Z',
    lastDetected: '2026-08-24T17:20:00Z',
    timestamp: '2026-08-24T17:20:00Z',
    satellite: 'NOAA-20-VIIRS',
    instrument: 'VIIRS',
    confidence: 93,
    frp: 88.6,
    peakFrp: 104.2,
    meanFrp: 82.1,
    brightnessTemp4: 349.8,
    brightnessTemp11: 295.4,
    scanAngle: 19.5,
    trackAngle: 13.2,
    classification: 'Industrial Thermal Source',
    aiConfidence: 91.5,
    priorityLevel: 'MEDIUM',
    priorityScore: 68,
    priorityBreakdown: {
      overallScore: 68,
      intensityScore: 64,
      persistenceScore: 86,
      proximityScore: 92,
      recurrenceScore: 76,
      historicalRiskScore: 50
    },
    persistenceDays: 9,
    totalObservations90d: 42,
    recurrenceFrequency: 'Daily continuous process flare',
    nearestFacility: {
      facilityId: 'FAC-IND-008',
      name: 'IOCL Paradip Refinery Complex',
      osmId: 'way/682910482',
      type: 'Crude Distillation & Fluidized Cracker',
      category: 'Heavy Industrial',
      distanceKm: 0.85,
      azimuthDeg: 220,
      correlationStrength: 'HIGH',
      activeEmissionsPermit: true,
      registeredStackCount: 10
    },
    secondaryFacilities: [],
    aiExplanations: [
      'Stable thermal source located 850m from fluid catalytic cracking unit.',
      'Sustained over 9 observation days with moderate FRP fluctuating between 70-105 MW.',
      'Thermal radius confined to refinery fence line with zero risk of wildland spread.'
    ],
    factorAttributions: [
      {
        factor: 'Proximity to Refinery FCCU',
        weight: 0.92,
        impact: 'positive',
        description: '850m from refinery flare network',
        evidenceValue: '0.85 km'
      },
      {
        factor: 'Persistence across 9 Days',
        weight: 0.86,
        impact: 'positive',
        description: 'Consistent daily detections',
        evidenceValue: '9 days'
      }
    ],
    temporalHistory: [
      { date: '2026-08-20', time: '01:20', frp: 78.4, brightnessTemp4: 344.2, brightnessTemp11: 294.8, satellite: 'SNPP-VIIRS', confidence: 90 },
      { date: '2026-08-21', time: '17:35', frp: 86.1, brightnessTemp4: 348.0, brightnessTemp11: 295.2, satellite: 'NOAA-20-VIIRS', confidence: 92 },
      { date: '2026-08-22', time: '01:45', frp: 82.0, brightnessTemp4: 346.5, brightnessTemp11: 295.0, satellite: 'Terra-MODIS', confidence: 91 },
      { date: '2026-08-23', time: '18:10', frp: 104.2, brightnessTemp4: 356.4, brightnessTemp11: 295.8, satellite: 'SNPP-VIIRS', confidence: 94 },
      { date: '2026-08-24', time: '17:20', frp: 88.6, brightnessTemp4: 349.8, brightnessTemp11: 295.4, satellite: 'NOAA-20-VIIRS', confidence: 93 }
    ],
    satelliteContext: {
      cloudCoverPercent: 12.0,
      solarZenithAngle: 105.0,
      sensorScanAngle: 19.5
    },
    operationalStatus: 'ACTIVE_MONITORING'
  },
  {
    id: 'TW-18384',
    latitude: 15.1894,
    longitude: 76.6698,
    state: 'Karnataka',
    district: 'Bellary',
    regionName: 'Vijayanagar Industrial Complex',
    firstDetected: '2026-08-17T02:00:00Z',
    lastDetected: '2026-08-24T18:05:00Z',
    timestamp: '2026-08-24T18:05:00Z',
    satellite: 'SNPP-VIIRS',
    instrument: 'VIIRS',
    confidence: 95,
    frp: 126.8,
    peakFrp: 145.2,
    meanFrp: 118.0,
    brightnessTemp4: 361.4,
    brightnessTemp11: 295.8,
    scanAngle: 16.2,
    trackAngle: 11.5,
    classification: 'Industrial Thermal Source',
    aiConfidence: 93.8,
    priorityLevel: 'HIGH',
    priorityScore: 78,
    priorityBreakdown: {
      overallScore: 78,
      intensityScore: 79,
      persistenceScore: 88,
      proximityScore: 94,
      recurrenceScore: 82,
      historicalRiskScore: 62
    },
    persistenceDays: 8,
    totalObservations90d: 46,
    recurrenceFrequency: 'Continuous Corex process thermal emissions',
    nearestFacility: {
      facilityId: 'FAC-IND-007',
      name: 'JSW Steel Vijayanagar Works',
      osmId: 'way/302918471',
      type: 'Direct Reduced Iron & Corex Plant',
      category: 'Heavy Industrial',
      distanceKm: 0.78,
      azimuthDeg: 45,
      correlationStrength: 'VERY HIGH',
      activeEmissionsPermit: true,
      registeredStackCount: 14
    },
    secondaryFacilities: [],
    aiExplanations: [
      'Direct spatial match with Corex smelter reduction stack zone.',
      'Active for 8 consecutive days with steady thermal radiation output.',
      'No vegetation degradation detected in immediate perimeter.'
    ],
    factorAttributions: [
      {
        factor: 'Spatial Proximity to Corex Smelter',
        weight: 0.94,
        impact: 'positive',
        description: '780m from smelter furnace core',
        evidenceValue: '0.78 km'
      },
      {
        factor: '8-Day Consecutive Persistence',
        weight: 0.88,
        impact: 'positive',
        description: 'Confirmed operational cycle',
        evidenceValue: '8 days'
      }
    ],
    temporalHistory: [
      { date: '2026-08-20', time: '02:10', frp: 112.5, brightnessTemp4: 356.2, brightnessTemp11: 295.0, satellite: 'SNPP-VIIRS', confidence: 92 },
      { date: '2026-08-21', time: '18:20', frp: 120.0, brightnessTemp4: 359.0, brightnessTemp11: 295.4, satellite: 'NOAA-20-VIIRS', confidence: 93 },
      { date: '2026-08-22', time: '02:40', frp: 118.4, brightnessTemp4: 357.8, brightnessTemp11: 295.2, satellite: 'Aqua-MODIS', confidence: 93 },
      { date: '2026-08-23', time: '19:00', frp: 145.2, brightnessTemp4: 369.0, brightnessTemp11: 296.2, satellite: 'SNPP-VIIRS', confidence: 96 },
      { date: '2026-08-24', time: '18:05', frp: 126.8, brightnessTemp4: 361.4, brightnessTemp11: 295.8, satellite: 'SNPP-VIIRS', confidence: 95 }
    ],
    satelliteContext: {
      cloudCoverPercent: 1.0,
      solarZenithAngle: 112.0,
      sensorScanAngle: 16.2
    },
    operationalStatus: 'ACTIVE_MONITORING'
  },
  {
    id: 'TW-18371',
    latitude: 21.1124,
    longitude: 72.6512,
    state: 'Gujarat',
    district: 'Surat',
    regionName: 'Hazira Heavy Industrial Corridor',
    firstDetected: '2026-08-21T03:00:00Z',
    lastDetected: '2026-08-24T18:50:00Z',
    timestamp: '2026-08-24T18:50:00Z',
    satellite: 'NOAA-20-VIIRS',
    instrument: 'VIIRS',
    confidence: 91,
    frp: 64.2,
    peakFrp: 78.5,
    meanFrp: 61.0,
    brightnessTemp4: 341.2,
    brightnessTemp11: 294.6,
    scanAngle: 17.0,
    trackAngle: 11.8,
    classification: 'Uncertain / Gas Flare',
    aiConfidence: 86.5,
    priorityLevel: 'MEDIUM',
    priorityScore: 59,
    priorityBreakdown: {
      overallScore: 59,
      intensityScore: 52,
      persistenceScore: 74,
      proximityScore: 88,
      recurrenceScore: 68,
      historicalRiskScore: 42
    },
    persistenceDays: 4,
    totalObservations90d: 18,
    recurrenceFrequency: 'Intermittent process flare',
    nearestFacility: {
      facilityId: 'FAC-IND-005',
      name: 'Adani Hazira Port & Petrochemicals Terminal',
      osmId: 'way/482019349',
      type: 'Petrochemical & LNG Terminal',
      category: 'Chemical',
      distanceKm: 0.92,
      azimuthDeg: 60,
      correlationStrength: 'HIGH',
      activeEmissionsPermit: true,
      registeredStackCount: 4
    },
    secondaryFacilities: [],
    aiExplanations: [
      'Intermittent flare activity detected 920m from LNG regasification boil-off vent.',
      'Lower FRP range (60-78 MW) consistent with pressure relief valve venting.',
      'Low priority due to established perimeter barrier and coastal marine buffer.'
    ],
    factorAttributions: [
      {
        factor: 'Proximity to LNG Terminal',
        weight: 0.88,
        impact: 'positive',
        description: '920m from port terminal boundary',
        evidenceValue: '0.92 km'
      },
      {
        factor: 'Intermittent Flare Signature',
        weight: 0.82,
        impact: 'neutral',
        description: 'Observed on 4 of last 7 days',
        evidenceValue: '4 days active'
      }
    ],
    temporalHistory: [
      { date: '2026-08-21', time: '03:00', frp: 54.0, brightnessTemp4: 336.5, brightnessTemp11: 294.0, satellite: 'SNPP-VIIRS', confidence: 87 },
      { date: '2026-08-22', time: '18:40', frp: 78.5, brightnessTemp4: 346.8, brightnessTemp11: 295.0, satellite: 'NOAA-20-VIIRS', confidence: 92 },
      { date: '2026-08-23', time: '03:15', frp: 48.0, brightnessTemp4: 332.0, brightnessTemp11: 293.8, satellite: 'Terra-MODIS', confidence: 85 },
      { date: '2026-08-24', time: '18:50', frp: 64.2, brightnessTemp4: 341.2, brightnessTemp11: 294.6, satellite: 'NOAA-20-VIIRS', confidence: 91 }
    ],
    satelliteContext: {
      cloudCoverPercent: 15.0,
      solarZenithAngle: 115.0,
      sensorScanAngle: 17.0
    },
    operationalStatus: 'ACTIVE_MONITORING'
  },
  {
    id: 'TW-18362',
    latitude: 30.8241,
    longitude: 75.8412,
    state: 'Punjab',
    district: 'Ludhiana',
    regionName: 'Ludhiana Agricultural Belt',
    firstDetected: '2026-08-24T08:30:00Z',
    lastDetected: '2026-08-24T08:30:00Z',
    timestamp: '2026-08-24T08:30:00Z',
    satellite: 'Aqua-MODIS',
    instrument: 'MODIS',
    confidence: 76,
    frp: 28.4,
    peakFrp: 28.4,
    meanFrp: 28.4,
    brightnessTemp4: 318.5,
    brightnessTemp11: 298.2,
    scanAngle: 28.1,
    trackAngle: 18.2,
    classification: 'Agricultural / Biomass',
    aiConfidence: 92.1,
    priorityLevel: 'LOW',
    priorityScore: 24,
    priorityBreakdown: {
      overallScore: 24,
      intensityScore: 22,
      persistenceScore: 10,
      proximityScore: 8,
      recurrenceScore: 35,
      historicalRiskScore: 15
    },
    persistenceDays: 1,
    totalObservations90d: 1,
    recurrenceFrequency: 'Single transient open-field burn',
    nearestFacility: {
      facilityId: 'FAC-AGR-NONE',
      name: 'No registered industrial facility within 5km radius',
      osmId: 'none',
      type: 'Agricultural Landuse Zone',
      category: 'Manufacturing',
      distanceKm: 8.45,
      azimuthDeg: 0,
      correlationStrength: 'LOW',
      activeEmissionsPermit: false,
      registeredStackCount: 0
    },
    secondaryFacilities: [],
    aiExplanations: [
      'Located 8.45km from any industrial polygon; strictly situated within cultivated farmland.',
      'Low thermal output (FRP 28.4 MW) and modest brightness temperature (318.5 K) characteristic of open straw burning.',
      'Single daytime detection with zero temporal persistence or historical recurrence.',
      'Classified as non-industrial agricultural biomass combustion.'
    ],
    factorAttributions: [
      {
        factor: 'Farmland Landcover Classification',
        weight: 0.95,
        impact: 'negative',
        description: 'OSM landuse=farmland match',
        evidenceValue: '8.45 km from industry'
      },
      {
        factor: 'Low Thermal Power Magnitude',
        weight: 0.90,
        impact: 'negative',
        description: 'FRP 28.4 MW below industrial thermal threshold',
        evidenceValue: '28.4 MW'
      },
      {
        factor: 'Transient Single-Pass Event',
        weight: 0.92,
        impact: 'negative',
        description: 'No prior or subsequent detection',
        evidenceValue: '1 day only'
      }
    ],
    temporalHistory: [
      { date: '2026-08-24', time: '08:30', frp: 28.4, brightnessTemp4: 318.5, brightnessTemp11: 298.2, satellite: 'Aqua-MODIS', confidence: 76 }
    ],
    satelliteContext: {
      cloudCoverPercent: 0.0,
      solarZenithAngle: 32.0,
      sensorScanAngle: 28.1
    },
    operationalStatus: 'RESOLVED',
    analystNotes: 'Classified and routed to State Agricultural Residue Monitoring cell.'
  },
  {
    id: 'TW-18355',
    latitude: 17.6385,
    longitude: 83.1902,
    state: 'Andhra Pradesh',
    district: 'Visakhapatnam',
    regionName: 'Visakhapatnam Coastal Steel Hub',
    firstDetected: '2026-08-15T02:40:00Z',
    lastDetected: '2026-08-24T18:25:00Z',
    timestamp: '2026-08-24T18:25:00Z',
    satellite: 'SNPP-VIIRS',
    instrument: 'VIIRS',
    confidence: 94,
    frp: 114.6,
    peakFrp: 132.8,
    meanFrp: 106.5,
    brightnessTemp4: 356.4,
    brightnessTemp11: 295.6,
    scanAngle: 13.5,
    trackAngle: 9.8,
    classification: 'Industrial Thermal Source',
    aiConfidence: 94.2,
    priorityLevel: 'HIGH',
    priorityScore: 77,
    priorityBreakdown: {
      overallScore: 77,
      intensityScore: 76,
      persistenceScore: 89,
      proximityScore: 95,
      recurrenceScore: 84,
      historicalRiskScore: 58
    },
    persistenceDays: 10,
    totalObservations90d: 52,
    recurrenceFrequency: 'Daily continuous blast furnace tapping',
    nearestFacility: {
      facilityId: 'FAC-IND-006',
      name: 'RINL Visakhapatnam Steel Plant',
      osmId: 'way/719283019',
      type: 'Coastal Integrated Steel Plant',
      category: 'Heavy Industrial',
      distanceKm: 0.62,
      azimuthDeg: 120,
      correlationStrength: 'VERY HIGH',
      activeEmissionsPermit: true,
      registeredStackCount: 12
    },
    secondaryFacilities: [],
    aiExplanations: [
      'Thermal anomaly aligns within 620m of Coke Oven Battery 4 and Sinter Plant.',
      'Active continuously over 10 days with consistent nocturnal thermal radiance.',
      'Historical compliance profile shows matching process emissions.'
    ],
    factorAttributions: [
      {
        factor: 'Proximity to Steel Plant Coke Oven',
        weight: 0.95,
        impact: 'positive',
        description: '620m from coke oven batteries',
        evidenceValue: '0.62 km'
      },
      {
        factor: 'Multi-Day Temporal Recurrence',
        weight: 0.89,
        impact: 'positive',
        description: '10 consecutive days observed',
        evidenceValue: '10 days'
      }
    ],
    temporalHistory: [
      { date: '2026-08-20', time: '02:40', frp: 98.0, brightnessTemp4: 348.0, brightnessTemp11: 295.0, satellite: 'SNPP-VIIRS', confidence: 91 },
      { date: '2026-08-21', time: '18:10', frp: 108.5, brightnessTemp4: 352.4, brightnessTemp11: 295.2, satellite: 'NOAA-20-VIIRS', confidence: 93 },
      { date: '2026-08-22', time: '03:00', frp: 110.0, brightnessTemp4: 354.0, brightnessTemp11: 295.3, satellite: 'Aqua-MODIS', confidence: 92 },
      { date: '2026-08-23', time: '18:50', frp: 132.8, brightnessTemp4: 364.5, brightnessTemp11: 296.0, satellite: 'SNPP-VIIRS', confidence: 96 },
      { date: '2026-08-24', time: '18:25', frp: 114.6, brightnessTemp4: 356.4, brightnessTemp11: 295.6, satellite: 'SNPP-VIIRS', confidence: 94 }
    ],
    satelliteContext: {
      cloudCoverPercent: 6.0,
      solarZenithAngle: 108.0,
      sensorScanAngle: 13.5
    },
    operationalStatus: 'ACTIVE_MONITORING'
  },
  {
    id: 'TW-18349',
    latitude: 22.0682,
    longitude: 88.0895,
    state: 'West Bengal',
    district: 'Purba Medinipur',
    regionName: 'Haldia Industrial Complex',
    firstDetected: '2026-08-19T03:10:00Z',
    lastDetected: '2026-08-24T18:15:00Z',
    timestamp: '2026-08-24T18:15:00Z',
    satellite: 'SNPP-VIIRS',
    instrument: 'VIIRS',
    confidence: 92,
    frp: 74.2,
    peakFrp: 86.0,
    meanFrp: 68.5,
    brightnessTemp4: 345.0,
    brightnessTemp11: 295.0,
    scanAngle: 16.0,
    trackAngle: 11.2,
    classification: 'Industrial Thermal Source',
    aiConfidence: 91.0,
    priorityLevel: 'MEDIUM',
    priorityScore: 64,
    priorityBreakdown: {
      overallScore: 64,
      intensityScore: 58,
      persistenceScore: 82,
      proximityScore: 90,
      recurrenceScore: 72,
      historicalRiskScore: 48
    },
    persistenceDays: 6,
    totalObservations90d: 28,
    recurrenceFrequency: 'Continuous chemical cracker flare',
    nearestFacility: {
      facilityId: 'FAC-IND-009',
      name: 'Haldia Petrochemicals Complex',
      osmId: 'way/819203918',
      type: 'Naphtha Cracker & Polymer Plant',
      category: 'Chemical',
      distanceKm: 0.74,
      azimuthDeg: 140,
      correlationStrength: 'HIGH',
      activeEmissionsPermit: true,
      registeredStackCount: 6
    },
    secondaryFacilities: [],
    aiExplanations: [
      'Co-located 740m from Haldia naphtha cracker ground flare stack.',
      'Active over 6 consecutive days within licensed plant perimeter.',
      'Stable baseline thermal radiance.'
    ],
    factorAttributions: [
      {
        factor: 'Proximity to Naphtha Cracker',
        weight: 0.90,
        impact: 'positive',
        description: '740m from flare system',
        evidenceValue: '0.74 km'
      },
      {
        factor: '6-Day Observation Persistence',
        weight: 0.82,
        impact: 'positive',
        description: 'Active continuously',
        evidenceValue: '6 days'
      }
    ],
    temporalHistory: [
      { date: '2026-08-20', time: '03:10', frp: 62.0, brightnessTemp4: 338.0, brightnessTemp11: 294.2, satellite: 'SNPP-VIIRS', confidence: 89 },
      { date: '2026-08-21', time: '18:30', frp: 71.5, brightnessTemp4: 342.0, brightnessTemp11: 294.8, satellite: 'NOAA-20-VIIRS', confidence: 91 },
      { date: '2026-08-22', time: '03:25', frp: 86.0, brightnessTemp4: 350.2, brightnessTemp11: 295.4, satellite: 'Terra-MODIS', confidence: 93 },
      { date: '2026-08-23', time: '18:40', frp: 68.0, brightnessTemp4: 341.5, brightnessTemp11: 294.6, satellite: 'SNPP-VIIRS', confidence: 90 },
      { date: '2026-08-24', time: '18:15', frp: 74.2, brightnessTemp4: 345.0, brightnessTemp11: 295.0, satellite: 'SNPP-VIIRS', confidence: 92 }
    ],
    satelliteContext: {
      cloudCoverPercent: 10.0,
      solarZenithAngle: 110.0,
      sensorScanAngle: 16.0
    },
    operationalStatus: 'ACTIVE_MONITORING'
  }
];

export const MOCK_KPIS: SystemKpis = {
  activeThermalEvents: 1284,
  activeThermalEventsDelta: +38,
  persistentSources: 143,
  persistentSourcesDelta: +4,
  industrialAssociated: 87,
  industrialAssociatedDelta: +9,
  highPriorityCount: 21,
  highPriorityDelta: +3,
  criticalPriorityCount: 4,
  facilitiesMonitored: 8421,
  totalFRPOutputMW: 24890.5,
  lastDataSyncUtc: '2026-08-24 21:45:00 UTC',
  isLiveFeed: true,
  firmsSensorStatus: {
    snppViirs: 'OPERATIONAL',
    noaa20Viirs: 'OPERATIONAL',
    aquaModis: 'OPERATIONAL',
    terraModis: 'OPERATIONAL'
  }
};

export const MOCK_REGIONAL_ANALYTICS: RegionalAnalyticsData[] = [
  { region: 'Korba Industrial Basin', state: 'Chhattisgarh', activeAnomalies: 184, persistentCount: 28, industrialCount: 22, meanFRP: 142.6, maxFRP: 312.0, dominantSector: 'Power & Coal' },
  { region: 'Jamnagar Refining Belt', state: 'Gujarat', activeAnomalies: 142, persistentCount: 24, industrialCount: 19, meanFRP: 128.4, maxFRP: 218.4, dominantSector: 'Petrochemicals' },
  { region: 'Angul-Talcher Corridor', state: 'Odisha', activeAnomalies: 128, persistentCount: 19, industrialCount: 14, meanFRP: 118.2, maxFRP: 195.0, dominantSector: 'Steel & Power' },
  { region: 'Jamshedpur Metallurgy Zone', state: 'Jharkhand', activeAnomalies: 96, persistentCount: 16, industrialCount: 12, meanFRP: 112.5, maxFRP: 165.8, dominantSector: 'Metals & Mining' },
  { region: 'Singrauli Energy Hub', state: 'Madhya Pradesh', activeAnomalies: 115, persistentCount: 18, industrialCount: 13, meanFRP: 134.8, maxFRP: 228.0, dominantSector: 'Power Generation' },
  { region: 'Vijayanagar Steel District', state: 'Karnataka', activeAnomalies: 74, persistentCount: 11, industrialCount: 8, meanFRP: 104.2, maxFRP: 158.3, dominantSector: 'Steel & Ore' },
  { region: 'Hazira Heavy Industrial Zone', state: 'Gujarat', activeAnomalies: 62, persistentCount: 9, industrialCount: 7, meanFRP: 86.4, maxFRP: 112.4, dominantSector: 'Chemicals & LNG' },
  { region: 'Paradip Port & Refining Area', state: 'Odisha', activeAnomalies: 58, persistentCount: 8, industrialCount: 6, meanFRP: 92.1, maxFRP: 176.9, dominantSector: 'Refining & Port' }
];

export const MOCK_CLASSIFICATION_DISTRIBUTION: ClassificationDistribution[] = [
  { name: 'Industrial Thermal Source', count: 542, percentage: 42.2, avgConfidence: 93.4, color: '#F97316' },
  { name: 'Persistent Thermal Source', count: 320, percentage: 24.9, avgConfidence: 91.8, color: '#38BDF8' },
  { name: 'Agricultural / Biomass', count: 268, percentage: 20.9, avgConfidence: 89.2, color: '#10B981' },
  { name: 'Industrial Fire', count: 88, percentage: 6.9, avgConfidence: 95.6, color: '#EF4444' },
  { name: 'Uncertain / Gas Flare', count: 66, percentage: 5.1, avgConfidence: 84.1, color: '#A855F7' }
];

export const MOCK_TIMELINE_TRENDS: TimelineTrendPoint[] = [
  { date: '18 Aug', totalAnomalies: 1120, industrialCount: 72, persistentCount: 132, highPriorityCount: 16, totalFRP: 21400 },
  { date: '19 Aug', totalAnomalies: 1185, industrialCount: 75, persistentCount: 135, highPriorityCount: 17, totalFRP: 22100 },
  { date: '20 Aug', totalAnomalies: 1210, industrialCount: 79, persistentCount: 138, highPriorityCount: 18, totalFRP: 22800 },
  { date: '21 Aug', totalAnomalies: 1260, industrialCount: 82, persistentCount: 140, highPriorityCount: 19, totalFRP: 23900 },
  { date: '22 Aug', totalAnomalies: 1245, industrialCount: 81, persistentCount: 139, highPriorityCount: 19, totalFRP: 23600 },
  { date: '23 Aug', totalAnomalies: 1270, industrialCount: 84, persistentCount: 141, highPriorityCount: 20, totalFRP: 24200 },
  { date: '24 Aug', totalAnomalies: 1284, industrialCount: 87, persistentCount: 143, highPriorityCount: 21, totalFRP: 24890 }
];
