import type { IRecordRepository } from '@application/repositories/IRecordRepository';
import type { BaseRecord, CreateRecordInput, UpdateRecordInput, ModuleType } from '@domain/entities/BaseRecord';
import { db } from '@infrastructure/database/db';
import { generateUUID } from '@shared/utils/uuid';
import { getLocalDateString, getLocalTimeString, getTimezone } from '@shared/utils/date';
import {
  deleteRecordFromFirestore,
  pushRecordToFirestore,
} from '@infrastructure/sync/firestoreSync';
import type { Table } from 'dexie';

interface DatabaseWithRecords {
  records: Table<BaseRecord, string>;
}

export class RecordRepository implements IRecordRepository {
  private database: DatabaseWithRecords;

  constructor(database?: DatabaseWithRecords) {
    this.database = database || db;
  }

  async getAll(): Promise<BaseRecord[]> {
    return this.database.records.filter(record => !record.isDeleted).toArray();
  }

  async getById(id: string): Promise<BaseRecord | undefined> {
    return this.database.records.get(id);
  }

  async getByModuleType(moduleType: ModuleType): Promise<BaseRecord[]> {
    return this.database.records
      .where('moduleType')
      .equals(moduleType)
      .and(record => !record.isDeleted)
      .toArray();
  }

  async getByDateRange(startDate: string, endDate: string): Promise<BaseRecord[]> {
    return this.database.records
      .where('localDate')
      .between(startDate, endDate, true, true)
      .and(record => !record.isDeleted)
      .toArray();
  }

  async getByTag(tag: string): Promise<BaseRecord[]> {
    return this.database.records
      .where('tags')
      .equals(tag)
      .and(record => !record.isDeleted)
      .toArray();
  }

  async create(input: CreateRecordInput): Promise<string> {
    const now = new Date();
    const id = generateUUID();
    
    // Extraer campos conocidos para evitar duplicación con ...input
    const { moduleType, recordType, tags, sourceReference, ...rest } = input;
    
    const record: BaseRecord = {
      id,
      createdAt: now,
      updatedAt: now,
      localDate: getLocalDateString(now),
      localTime: getLocalTimeString(now),
      timezone: getTimezone(),
      moduleType,
      recordType,
      tags: tags || [],
      isDeleted: false,
      sourceReference,
      ...rest
    };

    await this.database.records.add(record);
    void pushRecordToFirestore(record).catch((err) => {
      console.error('[Firestore Sync] Error al crear registro:', err);
    });
    return id;
  }

  async update(id: string, updates: UpdateRecordInput): Promise<void> {
    const existing = await this.database.records.get(id);
    if (!existing) {
      throw new Error(`Record with id ${id} not found`);
    }

    await this.database.records.update(id, {
      ...updates,
      updatedAt: new Date()
    });
    const updated = await this.database.records.get(id);
    if (updated) {
      void pushRecordToFirestore(updated).catch((err) => {
        console.error('[Firestore Sync] Error al actualizar registro:', err);
      });
    }
  }

  async softDelete(id: string): Promise<void> {
    await this.update(id, { isDeleted: true });
  }

  async hardDelete(id: string): Promise<void> {
    await this.database.records.delete(id);
    void deleteRecordFromFirestore(id).catch((err) => {
      console.error('[Firestore Sync] Error al eliminar registro:', err);
    });
  }

  async search(query: string): Promise<BaseRecord[]> {
    const lowerQuery = query.toLowerCase();
    const allRecords = await this.getAll();
    
    return allRecords.filter(record => {
      // Buscar en todos los valores del registro
      return Object.values(record).some(value => {
        if (value === null || value === undefined) return false;
        if (typeof value === 'boolean') return false;
        if (value instanceof Date) return false;
        return String(value).toLowerCase().includes(lowerQuery);
      });
    });
  }
}

export const recordRepository = new RecordRepository();