import type { BaseRecord } from './BaseRecord';

export type ThoughtRecordStatus = 'draft' | 'completed';

export interface AutomaticThought {
  id: string;
  content: string;
  belief: number; // 0-100
}

export interface EmotionEntry {
  id: string;
  name: string;
  intensity: number; // 0-100
}

export interface ThoughtRealityContrast {
  expectedOutcome: string;
  actualOutcome: string;
  matchesFacts: string;
  exaggeratedOrWrong: string;
  ignoredEvidence: string;
  balancedAlternative: string;
}

export interface ThoughtLearning {
  takeaway: string;
  aboutMyself: string;
  nextTimeAction: string;
}

export interface ThoughtRecord extends BaseRecord {
  moduleType: 'thoughts';
  recordType: 'tcc-entry';
  status: ThoughtRecordStatus;
  situation: string;
  thoughts: AutomaticThought[];
  emotions: EmotionEntry[];
  actualOutcome: string;
  contrast: ThoughtRealityContrast;
  learning: ThoughtLearning;
}

export const COMMON_EMOTIONS: string[] = [
  'Ansiedad',
  'Miedo',
  'Tristeza',
  'Enojo',
  'Frustración',
  'Vergüenza',
  'Culpa',
  'Inseguridad',
  'Alivio',
  'Calma',
  'Alegría',
  'Esperanza',
];

export const createEmptyThoughtContrast = (): ThoughtRealityContrast => ({
  expectedOutcome: '',
  actualOutcome: '',
  matchesFacts: '',
  exaggeratedOrWrong: '',
  ignoredEvidence: '',
  balancedAlternative: '',
});

export const createEmptyThoughtLearning = (): ThoughtLearning => ({
  takeaway: '',
  aboutMyself: '',
  nextTimeAction: '',
});

export const isThoughtRecord = (record: BaseRecord): record is ThoughtRecord => {
  return record.moduleType === 'thoughts' && record.recordType === 'tcc-entry';
};
