import React, { createContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const ApplicationContext = createContext();

export function ApplicationProvider({ children }) {
  const [applications, setApplications] = useLocalStorage('smart-job-tracker-apps', []);

  const addApplication = useCallback((appData) => {
    const newApp = {
      ...appData,
      id: crypto.randomUUID(),
      bookmarked: false,
    };
    setApplications(prev => [newApp, ...prev]);
  }, [setApplications]);

  const updateApplication = useCallback((id, updatedData) => {
    setApplications(prev => prev.map(app => (app.id === id ? { ...app, ...updatedData } : app)));
  }, [setApplications]);

  const deleteApplication = useCallback((id) => {
    setApplications(prev => prev.filter(app => app.id !== id));
  }, [setApplications]);

  const toggleBookmark = useCallback((id) => {
    setApplications(prev => prev.map(app => (app.id === id ? { ...app, bookmarked: !app.bookmarked } : app)));
  }, [setApplications]);

  return (
    <ApplicationContext.Provider value={{
      applications,
      addApplication,
      updateApplication,
      deleteApplication,
      toggleBookmark
    }}>
      {children}
    </ApplicationContext.Provider>
  );
}
