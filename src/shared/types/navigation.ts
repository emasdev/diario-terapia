import type { ModuleType } from '@domain/entities/BaseRecord';

export type StaticRouteKey =
  | 'home'
  | 'thoughts'
  | 'thoughtsNew'
  | 'schemas'
  | 'schemasNew'
  | 'socialAnxiety'
  | 'socialAnxietyNew'
  | 'habits'
  | 'habitsNew'
  | 'behavioralActivation'
  | 'behavioralActivationNew'
  | 'history'
  | 'patterns'
  | 'reports'
  | 'settings'
  | 'notFound';

export interface NavItem {
  id: ModuleType | 'home' | 'patterns' | 'reports';
  label: string;
  path: string;
  icon: string;
}

export interface RouteParams {
  id?: string;
}
