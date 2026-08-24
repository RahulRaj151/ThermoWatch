import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Flame,
  MapPin,
  BarChart3,
  Factory,
  BookOpen,
  Compass,
  AlertTriangle
} from 'lucide-react';

interface SidebarNavProps {
  collapsed?: boolean;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({ collapsed = false }) => {
  const navItems = [
    {
      to: '/dashboard',
      label: 'Command Center',
      sublabel: 'Live Operations',
      icon: LayoutDashboard,
      badge: 'LIVE',
      badgeColor: 'bg-emerald-950 text-emerald-400 border-emerald-800'
    },
    {
      to: '/incidents',
      label: 'Incidents & Triage',
      sublabel: 'Anomaly Forensics',
      icon: Flame,
      badge: '21 High',
      badgeColor: 'bg-orange-950 text-orange-400 border-orange-800'
    },
    {
      to: '/map',
      label: 'Geospatial Map',
      sublabel: 'Full GIS Operations',
      icon: MapPin
    },
    {
      to: '/facilities',
      label: 'Industrial Facilities',
      sublabel: 'OSM Registry & Spatials',
      icon: Factory
    },
    {
      to: '/analytics',
      label: 'Regional Analytics',
      sublabel: 'Persistence & Trends',
      icon: BarChart3
    },
    {
      to: '/about',
      label: 'Methodology & Specs',
      sublabel: 'Algorithm & Sensors',
      icon: BookOpen
    },
    {
      to: '/',
      label: 'Overview & Pipeline',
      sublabel: 'System Introduction',
      icon: Compass
    }
  ];

  return (
    <aside
      className={`bg-background-deep border-r border-border-subtle flex flex-col justify-between transition-all duration-200 z-20 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="py-3 px-2 space-y-1">
        <div className="px-3 py-1.5 text-[10px] font-mono tracking-wider text-slate-500 uppercase flex items-center justify-between">
          <span>OPERATIONAL CONSOLE</span>
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
        </div>

        <nav className="space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center px-3 py-2 rounded text-xs transition-colors group ${
                    isActive
                      ? 'bg-sky-950/60 text-sky-300 border border-sky-800/80 font-medium'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-background-surface/80 border border-transparent'
                  }`
                }
              >
                <Icon className="w-4 h-4 mr-3 shrink-0 text-slate-400 group-hover:text-sky-400 transition-colors" />
                {!collapsed && (
                  <div className="flex-1 flex items-center justify-between min-w-0">
                    <div className="truncate">
                      <div className="truncate text-slate-200 text-xs">{item.label}</div>
                      <div className="text-[10px] font-mono text-slate-500 truncate">{item.sublabel}</div>
                    </div>
                    {item.badge && (
                      <span
                        className={`text-[9px] font-mono px-1.5 py-0.2 rounded border ml-2 shrink-0 ${item.badgeColor}`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Mission-Critical Status Summary */}
      {!collapsed && (
        <div className="p-3 border-t border-border-subtle bg-background-surface/40 m-2 rounded">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="text-slate-400 font-mono flex items-center space-x-1">
              <AlertTriangle className="w-3 h-3 text-red-400" />
              <span>ACTIVE ESCALATIONS</span>
            </span>
            <span className="font-mono text-red-400 font-bold">4 CRIT</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-red-500 h-full w-[38%]"></div>
          </div>
          <div className="mt-2 text-[10px] text-slate-500 font-mono flex justify-between">
            <span>NASA FIRMS VIIRS</span>
            <span className="text-emerald-400">LATENCY: 12m</span>
          </div>
        </div>
      )}
    </aside>
  );
};
