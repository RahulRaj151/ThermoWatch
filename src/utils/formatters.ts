export { formatCoordinates } from './geo';

/**
 * Formats Fire Radiative Power with appropriate units and precision
 */
export function formatFRP(frp: number): string {
  if (frp >= 1000) {
    return `${(frp / 1000).toFixed(2)} GW`;
  }
  return `${frp.toFixed(1)} MW`;
}

/**
 * Formats Kelvin temperature and Celsius equivalent
 */
export function formatTemperature(kelvin: number, showCelsius = true): string {
  const celsius = kelvin - 273.15;
  if (showCelsius) {
    return `${kelvin.toFixed(1)} K (${celsius >= 0 ? '+' : ''}${celsius.toFixed(1)} °C)`;
  }
  return `${kelvin.toFixed(1)} K`;
}

/**
 * Formats timestamp to technical ISO UTC format (e.g. 2026-08-24 18:42:10 UTC)
 */
export function formatUtcDateTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
  } catch {
    return isoString;
  }
}

/**
 * Formats date to concise UTC date (e.g. 24 Aug 2026)
 */
export function formatUtcDate(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC'
    });
  } catch {
    return isoString;
  }
}

/**
 * Formats relative time (e.g., "12 mins ago", "3.2 hours ago")
 */
export function formatTimeAgo(isoString: string): string {
  try {
    const past = new Date(isoString).getTime();
    const now = Date.now();
    const diffSec = Math.max(0, Math.floor((now - past) / 1000));

    if (diffSec < 60) return `${diffSec}s ago`;
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    if (diffSec < 86400) return `${(diffSec / 3600).toFixed(1)}h ago`;
    return `${Math.floor(diffSec / 86400)}d ago`;
  } catch {
    return isoString;
  }
}

/**
 * Returns color classes for priority levels
 */
export function getPriorityColorClasses(level: string): {
  badge: string;
  dot: string;
  border: string;
  text: string;
  bg: string;
} {
  switch (level?.toUpperCase()) {
    case 'CRITICAL':
      return {
        badge: 'bg-red-950/70 text-red-400 border border-red-800/80',
        dot: 'bg-red-500',
        border: 'border-red-600',
        text: 'text-red-400',
        bg: 'bg-red-500/10'
      };
    case 'HIGH':
      return {
        badge: 'bg-orange-950/70 text-orange-400 border border-orange-800/80',
        dot: 'bg-orange-500',
        border: 'border-orange-600',
        text: 'text-orange-400',
        bg: 'bg-orange-500/10'
      };
    case 'MEDIUM':
      return {
        badge: 'bg-amber-950/70 text-amber-300 border border-amber-800/80',
        dot: 'bg-amber-400',
        border: 'border-amber-500',
        text: 'text-amber-300',
        bg: 'bg-amber-500/10'
      };
    case 'LOW':
    default:
      return {
        badge: 'bg-emerald-950/70 text-emerald-300 border border-emerald-800/80',
        dot: 'bg-emerald-400',
        border: 'border-emerald-500',
        text: 'text-emerald-300',
        bg: 'bg-emerald-500/10'
      };
  }
}

/**
 * Returns color classes for classification types
 */
export function getClassificationColor(classification: string): string {
  switch (classification) {
    case 'Industrial Fire':
      return '#EF4444'; // Red
    case 'Industrial Thermal Source':
      return '#F97316'; // Orange
    case 'Persistent Thermal Source':
      return '#38BDF8'; // Cyan
    case 'Agricultural / Biomass':
      return '#10B981'; // Green
    case 'Uncertain / Gas Flare':
    default:
      return '#A855F7'; // Purple
  }
}
