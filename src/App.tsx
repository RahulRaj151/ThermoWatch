import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { FilterProvider } from './context/FilterContext';
import { Header } from './components/common/Header';
import { SidebarNav } from './components/common/SidebarNav';

// Pages
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { IncidentsPage } from './pages/IncidentsPage';
import { IncidentDetailPage } from './pages/IncidentDetailPage';
import { FullMapPage } from './pages/FullMapPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { AboutPage } from './pages/AboutPage';

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  if (isLandingPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-slate-100 font-sans">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <SidebarNav collapsed={sidebarCollapsed} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <FilterProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/incidents" element={<IncidentsPage />} />
            <Route path="/incidents/:id" element={<IncidentDetailPage />} />
            <Route path="/map" element={<FullMapPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </FilterProvider>
  );
};

export default App;
