import Dexie, { type Table } from 'dexie';
import type { BaseRecord } from '@domain/entities/BaseRecord';

export class DiarioTerapiaDB extends Dexie {
  records!: Table<BaseRecord, string>;

  constructor() {
    super('DiarioTerapiaDB');
    
    // Version 1: Schema inicial
    this.version(1).stores({
      records: 'id, moduleType, recordType, localDate, createdAt, *tags'
    });
  }
}

export const db = new DiarioTerapiaDB();

// Función de inicialización
export const initializeDatabase = async (): Promise<void> => {
  try {
    await db.open();
    console.log('IndexedDB initialized successfully');
  } catch (error) {
    console.error('Failed to initialize IndexedDB:', error);
    throw error;
  }
};

// Función para cerrar la base de datos
export const closeDatabase = (): void => {
  db.close();
};

// Función para eliminar la base de datos (para testing/reset)
export const deleteDatabase = async (): Promise<void> => {
  await db.delete();
  await db.open();
};