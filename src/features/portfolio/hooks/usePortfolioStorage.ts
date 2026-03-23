import { useCallback, useEffect, useState } from 'react';
import type { PortfolioData } from '../../../shared/types/portfolio';
import { STORAGE_KEY, defaultPortfolioData } from '../constants/defaultPortfolio';

function readStoredPortfolio(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return defaultPortfolioData;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') {
      return defaultPortfolioData;
    }
    const partial = parsed as Partial<PortfolioData>;
    return {
      ...defaultPortfolioData,
      ...partial,
      links: Array.isArray(partial.links) ? partial.links : defaultPortfolioData.links,
      skills: Array.isArray(partial.skills) ? partial.skills : defaultPortfolioData.skills,
      projects: Array.isArray(partial.projects) ? partial.projects : defaultPortfolioData.projects,
    };
  } catch {
    return defaultPortfolioData;
  }
}

export function usePortfolioStorage() {
  const [data, setData] = useState<PortfolioData>(() => readStoredPortfolio());

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setData(readStoredPortfolio());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const updatePortfolio = useCallback((next: PortfolioData) => {
    setData(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore quota / private mode */
    }
  }, []);

  const resetPortfolio = useCallback(() => {
    updatePortfolio(defaultPortfolioData);
  }, [updatePortfolio]);

  return { data, updatePortfolio, resetPortfolio };
}
