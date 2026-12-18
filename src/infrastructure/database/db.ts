import Dexie, { type Table } from 'dexie';
import type { BaseRecord } from '@domain/entities/BaseRecord';
import { createAppError, ErrorCode } from '@shared/utils/error';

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
    const appError = createAppError(
      ErrorCode.STORAGE_OPEN_FAILED,
      'Failed to initialize IndexedDB',
      { error }
    );
    console.error('Failed to initialize IndexedDB:', appError);
    throw appError;
  }
};

// Función para cerrar la base de datos
export const closeDatabase = (): void => {
  db.close();
};

// Función para eliminar la base de datos (para testing/reset)
export const deleteDatabase = async (): Promise<void> => {
  try {
    await db.delete();
    await db.open();
  } catch {
    // Si falla, intentar abrir de todos modos
    try {
      await db.open();
    } catch {
      // Ignorar errores al abrir
    }
  }
};

// Crear base de datos de testing con nombre único
export const createTestDatabase = (): DiarioTerapiaDB => {
  const testDb = new DiarioTerapiaDB();
  // Override del nombre para testing
  Object.defineProperty(testDb, 'name', { value: `DiarioTerapiaDB_Test_${Date.now()}`, writable: true });
  return testDb;
};
