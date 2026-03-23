import type { ReactNode } from 'react';
import { PortfolioContext } from './portfolioContext';
import { usePortfolioStorage } from '../hooks/usePortfolioStorage';

interface PortfolioProviderProps {
  children: ReactNode;
}

export function PortfolioProvider({ children }: PortfolioProviderProps) {
  const { data, updatePortfolio, resetPortfolio } = usePortfolioStorage();

  return (
    <PortfolioContext.Provider value={{ data, updatePortfolio, resetPortfolio }}>
      {children}
    </PortfolioContext.Provider>
  );
}
