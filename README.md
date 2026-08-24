# 🛰️ ThermoWatch — Satellite AI Industrial Thermal Intelligence

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![MapLibre GL](https://img.shields.io/badge/MapLibre_GL-4.7-4264FB?logo=maplibre&logoColor=white)](https://maplibre.org/)

**ThermoWatch** is an AI-powered geospatial intelligence platform designed for real-time detection, thermal classification, priority scoring, and facility attribution of industrial thermal anomalies worldwide. Powered by satellite radiometer data (**NASA FIRMS — VIIRS & MODIS**), OpenStreetMap industrial facility datasets, and intelligent telemetry scoring, ThermoWatch enables environmental monitors, industrial safety officers, and emergency response teams to distinguish heavy industrial heat footprints from wild biomass fires.

---

## ✨ Key Features

- 🛰️ **Multi-Satellite Thermal Ingestion**: Monitors thermal anomalies detected by Suomi NPP-VIIRS, NOAA-20 VIIRS, NOAA-21 VIIRS, Aqua-MODIS, and Terra-MODIS satellite instruments.
- 🧠 **AI Thermal Classification & Priority Scoring**: Automatically classifies thermal events into *Industrial Fire*, *Industrial Thermal Source*, *Persistent Thermal Source*, *Agricultural / Biomass*, or *Gas Flare*, assigning an AI Priority Score (0–100) based on FRP (Fire Radiative Power), persistence, proximity, and historical risk.
- 🏭 **Industrial Facility Spatial Correlation**: Maps nearby heavy industrial assets (steel smelters, petrochemical refineries, power plants, cement kilns) to correlate thermal emissions with permitted stack operations.
- 🗺️ **Interactive Geospatial Dashboard (MapLibre GL)**: Feature-packed GIS map with heatmap clusters, satellite imagery overlays, dynamic layer toggles, facility overlays, and spatial vector measurements.
- 📊 **Telemetry & Temporal Persistence Analysis**: Interactive time-series analytics (brightness temperature vs. FRP), multi-factor AI attribution breakdown cards, optical satellite imagery comparison, and risk matrices.
- 🔍 **Granular Filtering & Incident Management**: Comprehensive filtering by region, date range (24h to 30d), classification, priority level, FRP intensity, satellite platform, and proximity status.
- 🏢 **Facility Watchlist Index**: Track registered industrial facilities, historical anomaly counts, 30-day FRP maximums, and operational risk states.

---

## 🛠️ Tech Stack & Architecture

- **Frontend Framework**: [React 18](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/) & [PostCSS](https://postcss.org/)
- **Mapping & GIS**: [MapLibre GL JS](https://maplibre.org/)
- **Data Visualization**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Routing**: [React Router DOM v6](https://reactrouter.com/)

---

## 📁 Project Directory Structure

```
thermowatch/
├── public/                 # Static assets & icons
├── src/
│   ├── api/                # API client layer & data models
│   │   ├── analytics.ts    # Analytics data processors & metrics generators
│   │   ├── client.ts       # Centralized API fetch layer & state handlers
│   │   ├── facilities.ts   # Facility query & filter services
│   │   ├── incidents.ts    # Incident query & filter services
│   │   ├── mockData.ts     # Rich realistic mock datasets for incidents & facilities
│   │   └── types.ts        # TypeScript interface definitions (ThermalIncident, etc.)
│   ├── components/         # Reusable React UI components
│   │   ├── common/         # Layout & navigational components
│   │   │   ├── FilterBar.tsx       # Dynamic search & telemetry filter controls
│   │   │   ├── Header.tsx          # App navbar, live indicator & system status
│   │   │   ├── KpiMetric.tsx       # Metric display card with trend indicators
│   │   │   ├── SidebarNav.tsx      # Collapsible navigation drawer
│   │   │   └── StatusBadge.tsx     # Color-coded status & priority tags
│   │   ├── map/            # Geospatial & MapLibre components
│   │   │   ├── GeoMap.tsx          # Core MapLibre canvas with layers & clusters
│   │   │   ├── IncidentPopup.tsx   # Interactive map popup card for anomalies
│   │   │   ├── MapControls.tsx     # Layer toggles, zoom & spatial tools
│   │   │   └── MapLegend.tsx       # Classification & FRP map legend key
│   │   ├── table/          # Data tabular views
│   │   │   └── IncidentsTable.tsx  # Sortable & paginated incident registry table
│   │   └── telemetry/      # Telemetry & AI analysis components
│   │       ├── AiExplanation.tsx       # AI factor attribution & rationale breakdown
│   │       ├── PersistenceChart.tsx    # FRP & Brightness Temperature temporal timeline
│   │       ├── PriorityScoreCard.tsx   # AI priority breakdown spider/gauge display
│   │       └── SatelliteOverlay.tsx    # High-resolution satellite imagery comparison
│   ├── context/            # Global React Context providers
│   │   └── FilterContext.tsx # Centralized global filter state provider
│   ├── pages/              # Application views & router pages
│   │   ├── LandingPage.tsx         # Hero section & platform capabilities overview
│   │   ├── DashboardPage.tsx       # Operational dashboard with KPIs, map & feed
│   │   ├── IncidentsPage.tsx       # Dedicated incident table & filter view
│   │   ├── IncidentDetailPage.tsx   # Deep-dive telemetry, AI breakdown & facility mapping
│   │   ├── FullMapPage.tsx         # Full-screen GIS workspace
│   │   ├── AnalyticsPage.tsx       # Executive regional analytics & trend insights
│   │   ├── FacilitiesPage.tsx      # Industrial facility watchlist & monitored assets
│   │   └── AboutPage.tsx           # Satellite sensors, AI methodology & docs
│   ├── utils/              # Helper functions & formatting utilities
│   │   ├── formatters.ts   # FRP, date, coordinates & score formatting helpers
│   │   └── geo.ts          # Haversine distance, azimuth & bounding box calculations
│   ├── App.tsx             # Root router configuration & application layout
│   ├── main.tsx            # React application entrypoint
│   └── index.css           # Global Tailwind CSS imports & theme styling
├── index.html              # Entry HTML template
├── package.json            # Dependencies & build scripts
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.js      # Tailwind CSS custom theme & colors
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite build configuration
```

---

## ⚙️ How It Works

```
 🛰️ NASA FIRMS (VIIRS/MODIS) ──┐
                              ├─► [ AI Scoring Engine ] ──► [ Facility Correlation ] ──► 🖥️ ThermoWatch Dashboard
 🏭 OpenStreetMap Facilities ──┘      (FRP + Persistence)        (Proximity Vector)
```

1. **Satellite Observation Ingestion**:
   Raw radiometer telemetry data (MW Fire Radiative Power, Band 21/I4 brightness temperature, Band 31/I5 background temperature, scan angles, confidence values) is received from satellite instruments.

2. **AI Classification & Priority Calculation**:
   The engine computes a multi-dimensional **Priority Score (0–100)**:
   $$\text{Priority Score} = w_1 \cdot \text{Intensity} + w_2 \cdot \text{Persistence} + w_3 \cdot \text{Proximity} + w_4 \cdot \text{Recurrence} + w_5 \cdot \text{Historical Risk}$$
   - **Intensity**: FRP magnitude and thermal radiance above background baselines.
   - **Persistence**: Recurrence over 7, 30, and 90-day observation windows.
   - **Proximity**: Spatial distance to registered industrial footprints.

3. **Spatial Distance & Facility Attribution**:
   Using Haversine and Azimuth geo-spatial algorithms, incidents are evaluated against known OpenStreetMap industrial coordinates. Distance vectors (in kilometers) and correlation scores determine whether an anomaly is stack-emitted heat or an uncontained flare.

4. **Incident Lifecycle Management**:
   Incidents transition through operational statuses: `ACTIVE_MONITORING` ➔ `INVESTIGATION_OPEN` ➔ `VERIFIED_INDUSTRIAL` / `FLAGGED_ESCALATION` ➔ `RESOLVED`.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18.0.0 or higher recommended)
- **npm** (v9.0.0 or higher)

### Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/RahulRaj151/ThermoWatch.git
   cd ThermoWatch
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

5. **Build for Production**:
   ```bash
   npm run build
   ```
   The production bundle will be generated in the `dist` directory.

---

## 👤 Author

Developed by **[Rahul Raj](https://github.com/RahulRaj151)**.
