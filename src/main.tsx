import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/portfolio.css';
import { App } from './App';
import { injectSpeedInsights } from '@vercel/speed-insights';

injectSpeedInsights();

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root not found in document.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
