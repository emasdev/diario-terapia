import type { IRecordRepository } from '@application/repositories/IRecordRepository';
import type { BaseRecord, CreateRecordInput, UpdateRecordInput, ModuleType } from '@domain/entities/BaseRecord';
import { db } from '@infrastructure/database/db';
import { generateUUID } from '@shared/utils/uuid';
import { getLocalDateString, getLocalTimeString, getTimezone } from '@shared/utils/date';

export class RecordRepository implements IRecordRepository {
  async getAll(): Promise<BaseRecord[]> {
    return db.records.where('isDeleted').equals(0).toArray();
  }

  async getById(id: string): Promise<BaseRecord | undefined> {
    return db.records.get(id);
  }

  async getByModuleType(moduleType: ModuleType): Promise<BaseRecord[]> {
    return db.records
      .where('moduleType')
      .equals(moduleType)
      .and(record => !record.isDeleted)
      .toArray();
  }

  async getByDateRange(startDate: string, endDate: string): Promise<BaseRecord[]> {
    return db.records
      .where('localDate')
      .between(startDate, endDate, true, true)
      .and(record => !record.isDeleted)
      .toArray();
  }

  async getByTag(tag: string): Promise<BaseRecord[]> {
    return db.records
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

    await db.records.add(record);
    return id;
  }

  async update(id: string, updates: UpdateRecordInput): Promise<void> {
    const existing = await db.records.get(id);
    if (!existing) {
      throw new Error(`Record with id ${id} not found`);
    }

    await db.records.update(id, {
      ...updates,
      updatedAt: new Date()
    });
  }

  async softDelete(id: string): Promise<void> {
    await this.update(id, { isDeleted: true });
  }

  async hardDelete(id: string): Promise<void> {
    await db.records.delete(id);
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