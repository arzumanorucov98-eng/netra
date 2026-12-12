import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCompanyInfo } from '../firebase/api';
import { getSnapshot } from '../firebase/snapshot';
// Fallback local data if Firebase isn't ready
import { companyInfo as localCompanyInfo } from '../data/content';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  // Prerender olunmuş səhifədə Firestore məlumatı artıq var: ilk render onunla olur
  const [companyInfo, setCompanyInfo] = useState(() => ({ ...localCompanyInfo, ...(getSnapshot('companyInfo') || {}) }));

  useEffect(() => {
    getCompanyInfo().then(data => {
      // Firestore-da olmayan sahələr (məs. ünvan) koddakı dəyərlərlə qalır
      if (data) setCompanyInfo({ ...localCompanyInfo, ...data });
    }).catch(err => console.error("Error fetching company info:", err));
  }, []);

  return (
    <DataContext.Provider value={{ companyInfo }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
