import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppRouter } from '@presentation/navigation/AppRouter';
import '@presentation/styles/globals.css';
import { initializeDatabase } from '@infrastructure/database/db';

// Inicializar IndexedDB
initializeDatabase().catch((error) => {
  console.error('Failed to initialize database:', error);
});

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <AppRouter />
  </StrictMode>
);