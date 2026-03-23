import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@mantine/core/styles.css';
import './index.css';
import { App } from './app/App';
import { AppProviders } from './app/providers';
import { PortfolioProvider } from './features/portfolio/context/PortfolioProvider';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <BrowserRouter>
        <PortfolioProvider>
          <App />
        </PortfolioProvider>
      </BrowserRouter>
    </AppProviders>
  </StrictMode>,
);
