import { createContext, useContext } from 'react';
import type { PortfolioData } from '../../../shared/types/portfolio';

export interface PortfolioContextValue {
  data: PortfolioData;
  updatePortfolio: (next: PortfolioData) => void;
  resetPortfolio: () => void;
}

export const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return ctx;
}
