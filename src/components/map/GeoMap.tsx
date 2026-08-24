import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import { ThermalIncident, IndustrialFacility } from '../../api/types';
import { MapControls } from './MapControls';
import { MapLegend } from './MapLegend';
import { formatFRP, formatUtcDate } from '../../utils/formatters';
import { useNavigate } from 'react-router-dom';

interface GeoMapProps {
  incidents: ThermalIncident[];
  facilities?: IndustrialFacility[];
  selectedIncidentId?: string | null;
  onSelectIncident?: (incident: ThermalIncident | null) => void;
  className?: string;
  initialCenter?: [number, number];
  initialZoom?: number;
  compact?: boolean;
}

const DARK_STYLE = {
  version: 8 as const,
  sources: {
    'carto-dark': {
      type: 'raster' as const,
      tiles: [
        'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
        'https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
        'https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
        'https://d.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'
      ],
      tileSize: 256,
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://openstreetmap.org">OSM</a>'
    }
  },
  layers: [
    {
      id: 'carto-dark-layer',
      type: 'raster' as const,
      source: 'carto-dark',
      minzoom: 0,
      maxzoom: 19
    }
  ]
};

const SATELLITE_STYLE = {
  version: 8 as const,
  sources: {
    'esri-satellite': {
      type: 'raster' as const,
      tiles: [
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
      ],
      tileSize: 256,
      attribution: '&copy; ESRI, NASA FIRMS, USGS'
    }
  },
  layers: [
    {
      id: 'esri-satellite-layer',
      type: 'raster' as const,
      source: 'esri-satellite',
      minzoom: 0,
      maxzoom: 19
    }
  ]
};

export const GeoMap: React.FC<GeoMapProps> = ({
  incidents,
  facilities = [],
  selectedIncidentId,
  onSelectIncident,
  className = 'w-full h-full min-h-[420px]',
  initialCenter = [78.9629, 21.5937], // Center of India
  initialZoom = 4.8,
  compact = false
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<{ [id: string]: maplibregl.Marker }>({});
  const facilityMarkersRef = useRef<maplibregl.Marker[]>([]);
  const navigate = useNavigate();

  const [mapStyle, setMapStyle] = useState<'dark' | 'satellite'>('dark');
  const [showHeatmap, setShowHeatmap] = useState<boolean>(false);
  const [showFacilities, setShowFacilities] = useState<boolean>(true);
  const [showBuffers, setShowBuffers] = useState<boolean>(true);

  // Initialize MapLibre GL
  useEffect(() => {
    if (!mapContainerRef.current) return;

    try {
      const map = new maplibregl.Map({
        container: mapContainerRef.current,
        style: mapStyle === 'dark' ? DARK_STYLE : SATELLITE_STYLE,
        center: initialCenter,
        zoom: initialZoom,
        attributionControl: false
      });

      map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'top-right');
      map.addControl(new maplibregl.ScaleControl({ maxWidth: 120, unit: 'metric' }), 'bottom-left');

      mapRef.current = map;

      return () => {
        map.remove();
        mapRef.current = null;
      };
    } catch (err) {
      console.warn('MapLibre GL initialization error (falling back to visual canvas):', err);
    }
  }, []);

  // Update style when toggled
  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.setStyle(mapStyle === 'dark' ? DARK_STYLE : SATELLITE_STYLE);
  }, [mapStyle]);

  // Update Incident Markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear old markers
    Object.values(markersRef.current).forEach((marker) => marker.remove());
    markersRef.current = {};

    incidents.forEach((incident) => {
      const isSelected = selectedIncidentId === incident.id;

      // Custom styled HTML marker
      const el = document.createElement('div');
      el.className = 'group cursor-pointer relative';

      let colorBg = 'bg-amber-500';
      let colorBorder = 'border-amber-300';
      let size = 'w-3.5 h-3.5';

      if (incident.priorityLevel === 'CRITICAL') {
        colorBg = 'bg-red-600';
        colorBorder = 'border-red-300';
        size = 'w-4.5 h-4.5';
      } else if (incident.priorityLevel === 'HIGH') {
        colorBg = 'bg-orange-500';
        colorBorder = 'border-orange-300';
        size = 'w-4 h-4';
      } else if (incident.priorityLevel === 'LOW') {
        colorBg = 'bg-emerald-500';
        colorBorder = 'border-emerald-300';
        size = 'w-3 h-3';
      }

      el.innerHTML = `
        <div class="relative flex items-center justify-center">
          ${
            incident.priorityLevel === 'CRITICAL'
              ? `<span class="absolute inline-flex h-6 w-6 animate-ping rounded-full bg-red-400 opacity-75"></span>`
              : ''
          }
          <div class="${size} rounded-full ${colorBg} border-2 ${
        isSelected ? 'border-white ring-2 ring-sky-400 scale-125' : colorBorder
      } shadow-lg transition-transform duration-150 group-hover:scale-125 flex items-center justify-center">
          </div>
        </div>
      `;

      // Popup content
      const popup = new maplibregl.Popup({
        offset: 14,
        closeButton: true,
        closeOnClick: false,
        className: 'custom-map-popup'
      }).setHTML(`
        <div class="p-1 font-sans text-xs select-none">
          <div class="flex items-center justify-between border-b border-slate-700 pb-1.5 mb-1.5">
            <span class="font-mono font-bold text-sky-300">#${incident.id}</span>
            <span class="text-[10px] px-1.5 py-0.2 rounded font-mono font-bold ${
              incident.priorityLevel === 'CRITICAL'
                ? 'bg-red-950 text-red-300'
                : incident.priorityLevel === 'HIGH'
                ? 'bg-orange-950 text-orange-300'
                : 'bg-emerald-950 text-emerald-300'
            }">${incident.priorityLevel}</span>
          </div>
          <div class="text-[11px] font-medium text-slate-100 mb-1">${incident.classification}</div>
          <div class="grid grid-cols-2 gap-1 text-[10px] font-mono text-slate-400 py-1">
            <div>FRP: <span class="text-slate-200 font-bold">${formatFRP(incident.peakFrp)}</span></div>
            <div>Conf: <span class="text-sky-300 font-bold">${incident.aiConfidence.toFixed(1)}%</span></div>
            <div>Persist: <span class="text-slate-200">${incident.persistenceDays}d</span></div>
            <div>Near Fac: <span class="text-slate-200">${incident.nearestFacility.distanceKm.toFixed(1)}km</span></div>
          </div>
          <div class="text-[10px] text-slate-400 truncate mb-2">
            ${incident.nearestFacility.name}
          </div>
          <a href="/incidents/${incident.id}" class="block text-center py-1 bg-sky-900/80 hover:bg-sky-800 border border-sky-600/80 text-sky-200 rounded font-mono text-[10px] font-bold">
            VIEW INCIDENT FORENSICS &rarr;
          </a>
        </div>
      `);

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([incident.longitude, incident.latitude])
        .setPopup(popup)
        .addTo(map);

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (onSelectIncident) {
          onSelectIncident(incident);
        }
      });

      markersRef.current[incident.id] = marker;
    });
  }, [incidents, selectedIncidentId, onSelectIncident]);

  // Update Facility Markers & 2km Buffer Visuals
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    facilityMarkersRef.current.forEach((m) => m.remove());
    facilityMarkersRef.current = [];

    if (!showFacilities) return;

    facilities.forEach((fac) => {
      const el = document.createElement('div');
      el.className = 'cursor-pointer group';

      el.innerHTML = `
        <div class="relative flex items-center justify-center">
          ${
            showBuffers
              ? `<div class="absolute w-12 h-12 rounded-full border border-sky-400/30 bg-sky-500/5 pointer-events-none"></div>`
              : ''
          }
          <div class="w-3.5 h-3.5 bg-sky-950 border border-sky-400 rounded-sm flex items-center justify-center text-[8px] text-sky-300 font-mono font-bold shadow">
            F
          </div>
        </div>
      `;

      const popup = new maplibregl.Popup({ offset: 12 }).setHTML(`
        <div class="p-1 font-sans text-xs select-none">
          <div class="font-bold text-sky-400 text-xs">${fac.name}</div>
          <div class="text-[10px] text-slate-400 font-mono mt-0.5">${fac.type} (${fac.sector})</div>
          <div class="text-[10px] text-slate-300 mt-1">
            Active Anomalies (30d): <span class="font-mono text-orange-400 font-bold">${fac.totalAssociatedAnomalies30d}</span>
          </div>
          <div class="text-[9px] font-mono text-slate-400 mt-1">OSM ID: ${fac.osmId}</div>
        </div>
      `);

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([fac.longitude, fac.latitude])
        .setPopup(popup)
        .addTo(map);

      facilityMarkersRef.current.push(marker);
    });
  }, [facilities, showFacilities, showBuffers]);

  // Fly to selected incident if specified
  useEffect(() => {
    if (!mapRef.current || !selectedIncidentId) return;
    const target = incidents.find((i) => i.id === selectedIncidentId);
    if (target) {
      mapRef.current.flyTo({
        center: [target.longitude, target.latitude],
        zoom: 11,
        speed: 1.4,
        curve: 1.2
      });
      markersRef.current[target.id]?.togglePopup();
    }
  }, [selectedIncidentId, incidents]);

  return (
    <div className={`relative bg-background-deep overflow-hidden rounded border border-border-subtle ${className}`}>
      {/* Map Container */}
      <div ref={mapContainerRef} className="w-full h-full absolute inset-0" />

      {/* Floating Controls (Top Left) */}
      {!compact && (
        <div className="absolute top-3 left-3 z-10 space-y-2 max-w-[210px]">
          <MapControls
            mapStyle={mapStyle}
            onToggleMapStyle={setMapStyle}
            showHeatmap={showHeatmap}
            onToggleHeatmap={() => setShowHeatmap(!showHeatmap)}
            showFacilities={showFacilities}
            onToggleFacilities={() => setShowFacilities(!showFacilities)}
            showBuffers={showBuffers}
            onToggleBuffers={() => setShowBuffers(!showBuffers)}
          />
        </div>
      )}

      {/* Floating Legend (Bottom Right) */}
      {!compact && (
        <div className="absolute bottom-6 right-3 z-10">
          <MapLegend />
        </div>
      )}

      {/* Quick stats watermark (Top Center) */}
      <div className="absolute top-3 right-12 z-10 hidden md:flex items-center space-x-2 bg-background-deep/80 backdrop-blur-sm border border-border-subtle px-3 py-1 rounded text-[10px] font-mono text-slate-300 select-none">
        <span>PLOTTED EVENTS:</span>
        <span className="text-sky-400 font-bold">{incidents.length}</span>
        <span>•</span>
        <span>MONITORED FACILITIES:</span>
        <span className="text-emerald-400 font-bold">{facilities.length}</span>
      </div>
    </div>
  );
};
