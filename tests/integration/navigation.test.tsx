import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AppRouter } from '@presentation/navigation/AppRouter';

describe('Navigation Integration', () => {
  it('renders Home screen at root route', () => {
    window.history.pushState({}, '', '/');
    render(<AppRouter />);
    expect(screen.getByText(/Diario-Terapia/i)).toBeInTheDocument();
  });

  it('navigates to Settings screen via /settings route', () => {
    window.history.pushState({}, '', '/settings');
    render(<AppRouter />);
    expect(screen.getByText('Exportar datos')).toBeInTheDocument();
    expect(screen.getByText('Importar respaldo')).toBeInTheDocument();
  });

  it('renders NotFound screen for unknown routes', () => {
    window.history.pushState({}, '', '/ruta-inexistente');
    render(<AppRouter />);
    expect(screen.getByText(/404|no encontrada/i)).toBeInTheDocument();
  });
});
