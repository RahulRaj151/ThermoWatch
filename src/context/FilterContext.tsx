import React, { createContext, useContext, useState } from 'react';
import { FilterState } from '../api/types';

interface FilterContextType {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetFilters: () => void;
  isLiveFeed: boolean;
  toggleLiveFeed: () => void;
}

const defaultFilters: FilterState = {
  searchQuery: '',
  region: 'all',
  dateRange: '7d',
  classification: 'all',
  priority: 'all',
  minFRP: 0,
  minPersistence: 0,
  satellite: 'all',
  facilityProximityOnly: false,
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [isLiveFeed, setIsLiveFeed] = useState<boolean>(true);

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  const toggleLiveFeed = () => {
    setIsLiveFeed((prev) => !prev);
  };

  return (
    <FilterContext.Provider
      value={{
        filters,
        setFilters,
        updateFilter,
        resetFilters,
        isLiveFeed,
        toggleLiveFeed,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export const useFilters = (): FilterContextType => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
};
