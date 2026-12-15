import type { BaseRecord, CreateRecordInput, UpdateRecordInput, ModuleType } from '@domain/entities/BaseRecord';

export interface IRecordRepository {
  getAll(): Promise<BaseRecord[]>;
  getById(id: string): Promise<BaseRecord | undefined>;
  getByModuleType(moduleType: ModuleType): Promise<BaseRecord[]>;
  getByDateRange(startDate: string, endDate: string): Promise<BaseRecord[]>;
  getByTag(tag: string): Promise<BaseRecord[]>;
  create(input: CreateRecordInput): Promise<string>;
  update(id: string, updates: UpdateRecordInput): Promise<void>;
  softDelete(id: string): Promise<void>;
  hardDelete(id: string): Promise<void>;
  search(query: string): Promise<BaseRecord[]>;
}