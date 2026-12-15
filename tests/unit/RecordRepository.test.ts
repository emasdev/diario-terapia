import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import Dexie from 'dexie';
import { RecordRepository } from '@infrastructure/repositories/RecordRepository';
import type { CreateRecordInput, ModuleType } from '@domain/entities/BaseRecord';

// Crear base de datos de prueba
const testDb = new Dexie('DiarioTerapiaDB_RepoTest');
let repository: RecordRepository;

describe('RecordRepository', () => {
  beforeAll(async () => {
    testDb.version(1).stores({
      records: 'id, moduleType, recordType, localDate, createdAt, *tags'
    });
    await testDb.open();
    repository = new RecordRepository(testDb);
  });

  afterAll(async () => {
    await testDb.delete();
  });

  describe('create', () => {
    it('should create a new record with generated id', async () => {
      const input: CreateRecordInput = {
        moduleType: 'thoughts' as ModuleType,
        recordType: 'thought',
        tags: ['test', 'tag1']
      };

      const id = await repository.create(input);

      expect(id).toBeDefined();
      expect(typeof id).toBe('string');

      const record = await repository.getById(id);
      expect(record).toBeDefined();
      expect(record?.moduleType).toBe('thoughts');
      expect(record?.recordType).toBe('thought');
      expect(record?.tags).toEqual(['test', 'tag1']);
      expect(record?.isDeleted).toBe(false);
    });

    it('should set createdAt and updatedAt to current time', async () => {
      const beforeCreate = new Date();
      const input: CreateRecordInput = {
        moduleType: 'thoughts' as ModuleType,
        recordType: 'thought'
      };
      const afterCreate = new Date();

      const id = await repository.create(input);
      const record = await repository.getById(id);

      expect(record?.createdAt.getTime()).toBeGreaterThanOrEqual(beforeCreate.getTime());
      expect(record?.createdAt.getTime()).toBeLessThanOrEqual(afterCreate.getTime());
    });

    it('should set localDate and localTime based on timezone', async () => {
      const input: CreateRecordInput = {
        moduleType: 'thoughts' as ModuleType,
        recordType: 'thought'
      };

      const id = await repository.create(input);
      const record = await repository.getById(id);

      expect(record?.localDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(record?.localTime).toMatch(/^\d{2}:\d{2}$/);
      expect(record?.timezone).toBeDefined();
    });
  });

  describe('getAll', () => {
    it('should return all non-deleted records', async () => {
      // Limpiar la tabla
      await testDb.records.clear();
      
      await repository.create({ moduleType: 'thoughts' as ModuleType, recordType: 'thought' });
      await repository.create({ moduleType: 'habits' as ModuleType, recordType: 'habit' });

      const records = await repository.getAll();

      expect(records.length).toBe(2);
    });

    it('should not return deleted records', async () => {
      await testDb.records.clear();
      
      const id = await repository.create({ moduleType: 'thoughts' as ModuleType, recordType: 'thought' });
      await repository.softDelete(id);

      const records = await repository.getAll();

      expect(records.length).toBe(0);
    });
  });

  describe('getById', () => {
    it('should return record by id', async () => {
      await testDb.records.clear();
      
      const id = await repository.create({ moduleType: 'thoughts' as ModuleType, recordType: 'thought' });

      const record = await repository.getById(id);

      expect(record).toBeDefined();
      expect(record?.id).toBe(id);
    });

    it('should return undefined for non-existent id', async () => {
      await testDb.records.clear();
      
      const record = await repository.getById('non-existent-id');

      expect(record).toBeUndefined();
    });
  });

  describe('getByModuleType', () => {
    it('should return records filtered by moduleType', async () => {
      await testDb.records.clear();
      
      await repository.create({ moduleType: 'thoughts' as ModuleType, recordType: 'thought' });
      await repository.create({ moduleType: 'thoughts' as ModuleType, recordType: 'thought' });
      await repository.create({ moduleType: 'habits' as ModuleType, recordType: 'habit' });

      const thoughts = await repository.getByModuleType('thoughts' as ModuleType);
      const habits = await repository.getByModuleType('habits' as ModuleType);

      expect(thoughts.length).toBe(2);
      expect(habits.length).toBe(1);
    });

    it('should not return deleted records', async () => {
      await testDb.records.clear();
      
      const id = await repository.create({ moduleType: 'thoughts' as ModuleType, recordType: 'thought' });
      await repository.softDelete(id);

      const thoughts = await repository.getByModuleType('thoughts' as ModuleType);

      expect(thoughts.length).toBe(0);
    });
  });

  describe('getByDateRange', () => {
    it('should return records within date range', async () => {
      await testDb.records.clear();
      
      const record1 = {
        id: 'test-date-1',
        createdAt: new Date(),
        updatedAt: new Date(),
        localDate: '2024-01-15',
        localTime: '10:00',
        timezone: 'Europe/Madrid',
        moduleType: 'thoughts' as ModuleType,
        recordType: 'thought',
        tags: [],
        isDeleted: false
      };

      const record2 = {
        id: 'test-date-2',
        createdAt: new Date(),
        updatedAt: new Date(),
        localDate: '2024-02-15',
        localTime: '10:00',
        timezone: 'Europe/Madrid',
        moduleType: 'thoughts' as ModuleType,
        recordType: 'thought',
        tags: [],
        isDeleted: false
      };

      await testDb.records.bulkAdd([record1, record2]);

      const records = await repository.getByDateRange('2024-01-01', '2024-01-31');

      expect(records.length).toBe(1);
      expect(records[0].localDate).toBe('2024-01-15');
    });
  });

  describe('update', () => {
    it('should update a record', async () => {
      await testDb.records.clear();
      
      const id = await repository.create({ moduleType: 'thoughts' as ModuleType, recordType: 'thought', tags: ['old'] });

      await repository.update(id, { tags: ['new', 'tag'] });

      const record = await repository.getById(id);
      expect(record?.tags).toEqual(['new', 'tag']);
    });

    it('should update updatedAt timestamp', async () => {
      await testDb.records.clear();
      
      const id = await repository.create({ moduleType: 'thoughts' as ModuleType, recordType: 'thought' });
      
      await new Promise(resolve => setTimeout(resolve, 10));
      await repository.update(id, { tags: ['updated'] });

      const record = await repository.getById(id);
      expect(record?.updatedAt.getTime()).toBeGreaterThan(record!.createdAt.getTime());
    });

    it('should throw error for non-existent record', async () => {
      await testDb.records.clear();
      
      await expect(repository.update('non-existent', { tags: ['test'] })).rejects.toThrow('Record with id non-existent not found');
    });
  });

  describe('softDelete', () => {
    it('should mark record as deleted', async () => {
      await testDb.records.clear();
      
      const id = await repository.create({ moduleType: 'thoughts' as ModuleType, recordType: 'thought' });

      await repository.softDelete(id);

      const record = await repository.getById(id);
      expect(record?.isDeleted).toBe(true);
    });

    it('should not appear in getAll results', async () => {
      await testDb.records.clear();
      
      const id = await repository.create({ moduleType: 'thoughts' as ModuleType, recordType: 'thought' });
      await repository.softDelete(id);

      const records = await repository.getAll();

      expect(records.length).toBe(0);
    });
  });

  describe('hardDelete', () => {
    it('should permanently delete record', async () => {
      await testDb.records.clear();
      
      const id = await repository.create({ moduleType: 'thoughts' as ModuleType, recordType: 'thought' });

      await repository.hardDelete(id);

      const record = await repository.getById(id);
      expect(record).toBeUndefined();
    });
  });

  describe('search', () => {
    it('should find records matching query', async () => {
      await testDb.records.clear();
      
      const record1 = {
        id: 'search-1',
        createdAt: new Date(),
        updatedAt: new Date(),
        localDate: '2024-01-01',
        localTime: '10:00',
        timezone: 'Europe/Madrid',
        moduleType: 'thoughts' as ModuleType,
        recordType: 'thought',
        tags: ['anxiety'],
        isDeleted: false,
        notes: 'Tengo ansiedad por el trabajo'
      };

      const record2 = {
        id: 'search-2',
        createdAt: new Date(),
        updatedAt: new Date(),
        localDate: '2024-01-01',
        localTime: '10:00',
        timezone: 'Europe/Madrid',
        moduleType: 'habits' as ModuleType,
        recordType: 'habit',
        tags: [],
        isDeleted: false,
        notes: 'Hoy hice ejercicio'
      };

      await testDb.records.bulkAdd([record1, record2]);

      const results = await repository.search('ansiedad');

      expect(results.length).toBe(1);
      expect(results[0].notes).toContain('ansiedad');
    });

    it('should be case insensitive', async () => {
      await testDb.records.clear();
      
      const record = {
        id: 'search-3',
        createdAt: new Date(),
        updatedAt: new Date(),
        localDate: '2024-01-01',
        localTime: '10:00',
        timezone: 'Europe/Madrid',
        moduleType: 'thoughts' as ModuleType,
        recordType: 'thought',
        tags: [],
        isDeleted: false,
        notes: 'Prueba de búsqueda'
      };

      await testDb.records.add(record);

      const results = await repository.search('PRUEBA');

      expect(results.length).toBe(1);
    });

    it('should not include deleted records in search', async () => {
      await testDb.records.clear();
      
      const id = await repository.create({ 
        moduleType: 'thoughts' as ModuleType, 
        recordType: 'thought',
        tags: [],
        notes: 'Registro para eliminar'
      });
      await repository.softDelete(id);

      const results = await repository.search('eliminar');

      expect(results.length).toBe(0);
    });
  });
});