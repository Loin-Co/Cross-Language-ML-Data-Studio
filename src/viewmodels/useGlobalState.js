import React, { createContext, useContext, useState } from 'react';

/**
 * Global State Context
 * Manages shared state between Python and R panels if needed
 */
const GlobalStateContext = createContext(null);

/**
 * Global State Provider Component
 */
export const GlobalStateProvider = ({ children }) => {
  const [comparisonMode, setComparisonMode] = useState(false);
  const [syncedFile, setSyncedFile] = useState(null);

  const value = {
    comparisonMode,
    setComparisonMode,
    syncedFile,
    setSyncedFile,
  };

  return (
    <GlobalStateContext.Provider value={value}>
      {children}
    </GlobalStateContext.Provider>
  );
};

/**
 * Hook to access global state
 */
export const useGlobalState = () => {
  const context = useContext(GlobalStateContext);
  if (!context) {
    throw new Error('useGlobalState must be used within GlobalStateProvider');
  }
  return context;
};
