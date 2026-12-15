export interface BaseRecord {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  localDate: string;
  localTime: string;
  timezone: string;
  moduleType: ModuleType;
  recordType: string;
  tags: string[];
  isDeleted: boolean;
  sourceReference?: string;
  [key: string]: unknown;
}

export type ModuleType = 
  | 'thoughts'
  | 'schemas'
  | 'social-anxiety'
  | 'habits'
  | 'behavioral-activation'
  | 'history'
  | 'settings';

export const MODULE_TYPES: ModuleType[] = [
  'thoughts',
  'schemas',
  'social-anxiety',
  'habits',
  'behavioral-activation',
  'history',
  'settings'
];

export const getModuleLabel = (moduleType: ModuleType): string => {
  const labels: Record<ModuleType, string> = {
    'thoughts': 'Registro de pensamientos',
    'schemas': 'Terapia de esquemas',
    'social-anxiety': 'Ansiedad social',
    'habits': 'Hábitos',
    'behavioral-activation': 'Activación conductual',
    'history': 'Historial',
    'settings': 'Configuración'
  };
  return labels[moduleType];
};

export interface CreateRecordInput {
  moduleType: ModuleType;
  recordType: string;
  tags?: string[];
  sourceReference?: string;
  [key: string]: unknown;
}

export interface UpdateRecordInput {
  tags?: string[];
  isDeleted?: boolean;
  [key: string]: unknown;
}