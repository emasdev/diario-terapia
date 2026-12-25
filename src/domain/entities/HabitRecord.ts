import type { BaseRecord } from './BaseRecord';

export type HabitDirection = 'build' | 'break';

export type HabitDayStatus = 'completed' | 'missed';

export interface HabitRecord extends BaseRecord {
  moduleType: 'habits';
  recordType: 'habit';
  title: string;
  direction: HabitDirection;
  cue?: string;
  notes?: string;
  logs: Record<string, HabitDayStatus>;
}

export const HABIT_DIRECTION_LABELS: Record<HabitDirection, string> = {
  build: 'Conducta a incorporar',
  break: 'Conducta a reducir',
};

export const HABIT_DIRECTION_SECTION_TITLES: Record<HabitDirection, string> = {
  build: 'Conductas a incorporar',
  break: 'Conductas a reducir',
};

export const HABIT_DIRECTION_SUBTITLES: Record<HabitDirection, string> = {
  build: 'Adquisición conductual: hábitos que deseas construir y fortalecer.',
  break: 'Extinción conductual: hábitos que deseas disminuir o dejar.',
};

export const getHabitStatusLabel = (
  direction: HabitDirection,
  status: HabitDayStatus
): string => {
  if (direction === 'build') {
    return status === 'completed' ? 'Cumplido' : 'No cumplido';
  }
  return status === 'completed' ? 'Evitado' : 'Ocurrió';
};
