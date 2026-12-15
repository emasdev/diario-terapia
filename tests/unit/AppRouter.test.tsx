import { describe, it, expect } from 'vitest';
import { routes } from '@presentation/navigation/routes';

describe('AppRouter', () => {
  it('routes are defined correctly', () => {
    expect(routes.home).toBe('/');
    expect(routes.thoughts).toBe('/thoughts');
    expect(routes.schemas).toBe('/schemas');
    expect(routes.socialAnxiety).toBe('/social-anxiety');
    expect(routes.habits).toBe('/habits');
    expect(routes.behavioralActivation).toBe('/behavioral-activation');
    expect(routes.history).toBe('/history');
    expect(routes.patterns).toBe('/patterns');
    expect(routes.reports).toBe('/reports');
    expect(routes.settings).toBe('/settings');
    expect(routes.notFound).toBe('/404');
  });

  it('route functions work correctly', () => {
    expect(routes.thoughtsDetail('123')).toBe('/thoughts/123');
    expect(routes.habitsDetail('456')).toBe('/habits/456');
  });

  it('has consistent route structure', () => {
    const baseRoutes = [
      routes.thoughts,
      routes.schemas,
      routes.socialAnxiety,
      routes.habits,
      routes.behavioralActivation,
      routes.history,
      routes.patterns,
      routes.reports,
      routes.settings,
    ];

    // Verificar que todas las rutas base comienzan con /
    baseRoutes.forEach(route => {
      expect(route).toMatch(/^\//);
    });
  });
});