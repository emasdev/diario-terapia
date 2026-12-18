import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppRouter } from '@presentation/navigation/AppRouter';
import { ErrorBoundary } from '@presentation/components/error/ErrorBoundary';
import { ToastContainer } from '@presentation/components/error/Toast';
import { offlineIndicator } from '@shared/utils/error/offlineIndicator';
import '@presentation/styles/globals.css';
import { initializeDatabase } from '@infrastructure/database/db';

// Inicializar indicador de conectividad
offlineIndicator.subscribe((isOffline) => {
  if (isOffline) {
    console.warn('App is now offline. Some features may be limited.');
  } else {
    console.log('App is back online.');
  }
});

// Inicializar IndexedDB
initializeDatabase().catch((error) => {
  console.error('Failed to initialize database:', error);
  // No detener la aplicación, solo loguear el error
  // La aplicación continuará funcionando pero sin persistencia de datos
});

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <ErrorBoundary>
      <AppRouter />
      <ToastContainer />
    </ErrorBoundary>
  </StrictMode>
);