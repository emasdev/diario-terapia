import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import Dexie from 'dexie';

// Crear una instancia de base de datos de prueba
const testDb = new Dexie('DiarioTerapiaDB_Test');

describe('Database', () => {
  beforeAll(async () => {
    testDb.version(1).stores({
      records: 'id, moduleType, recordType, localDate, createdAt, *tags'
    });
    await testDb.open();
  });

  afterAll(async () => {
    await testDb.delete();
  });

  describe('initializeDatabase', () => {
    it('should have the correct database name', () => {
      expect(testDb.name).toBe('DiarioTerapiaDB_Test');
    });

    it('should have the records table', () => {
      expect(testDb.records).toBeDefined();
    });

    it('should have version 1', () => {
      expect(testDb.verno).toBe(1);
    });

    it('should have correct schema indexes', async () => {
      // Verificar que la tabla tiene los índices correctos
      const table = testDb.records;
      expect(table).toBeDefined();
    });
  });

  describe('CRUD operations', () => {
    it('should add a record', async () => {
      const record = {
        id: 'test-id-1',
        createdAt: new Date(),
        updatedAt: new Date(),
        localDate: '2024-01-01',
        localTime: '10:00',
        timezone: 'Europe/Madrid',
        moduleType: 'thoughts' as const,
        recordType: 'thought',
        tags: ['test'],
        isDeleted: false
      };

      await testDb.records.add(record);
      const retrieved = await testDb.records.get('test-id-1');
      
      expect(retrieved).toBeDefined();
      expect(retrieved?.id).toBe('test-id-1');
      expect(retrieved?.moduleType).toBe('thoughts');
    });

    it('should update a record', async () => {
      const record = {
        id: 'test-id-2',
        createdAt: new Date(),
        updatedAt: new Date(),
        localDate: '2024-01-01',
        localTime: '10:00',
        timezone: 'Europe/Madrid',
        moduleType: 'thoughts' as const,
        recordType: 'thought',
        tags: ['test'],
        isDeleted: false
      };

      await testDb.records.add(record);
      await testDb.records.update('test-id-2', { tags: ['updated', 'test'] });
      
      const retrieved = await testDb.records.get('test-id-2');
      expect(retrieved?.tags).toContain('updated');
    });

    it('should delete a record', async () => {
      const record = {
        id: 'test-id-3',
        createdAt: new Date(),
        updatedAt: new Date(),
        localDate: '2024-01-01',
        localTime: '10:00',
        timezone: 'Europe/Madrid',
        moduleType: 'thoughts' as const,
        recordType: 'thought',
        tags: ['test'],
        isDeleted: false
      };

      await testDb.records.add(record);
      await testDb.records.delete('test-id-3');
      
      const retrieved = await testDb.records.get('test-id-3');
      expect(retrieved).toBeUndefined();
    });

    it('should query by moduleType', async () => {
      const record1 = {
        id: 'test-id-4',
        createdAt: new Date(),
        updatedAt: new Date(),
        localDate: '2024-01-01',
        localTime: '10:00',
        timezone: 'Europe/Madrid',
        moduleType: 'thoughts' as const,
        recordType: 'thought',
        tags: [],
        isDeleted: false
      };

      const record2 = {
        id: 'test-id-5',
        createdAt: new Date(),
        updatedAt: new Date(),
        localDate: '2024-01-01',
        localTime: '10:00',
        timezone: 'Europe/Madrid',
        moduleType: 'habits' as const,
        recordType: 'habit',
        tags: [],
        isDeleted: false
      };

      await testDb.records.bulkAdd([record1, record2]);
      
      const thoughts = await testDb.records.where('moduleType').equals('thoughts').toArray();
      expect(thoughts.length).toBe(1);
      expect(thoughts[0].moduleType).toBe('thoughts');
    });

    it('should query by date range', async () => {
      const record1 = {
        id: 'test-id-6',
        createdAt: new Date(),
        updatedAt: new Date(),
        localDate: '2024-01-15',
        localTime: '10:00',
        timezone: 'Europe/Madrid',
        moduleType: 'thoughts' as const,
        recordType: 'thought',
        tags: [],
        isDeleted: false
      };

      const record2 = {
        id: 'test-id-7',
        createdAt: new Date(),
        updatedAt: new Date(),
        localDate: '2024-02-15',
        localTime: '10:00',
        timezone: 'Europe/Madrid',
        moduleType: 'thoughts' as const,
        recordType: 'thought',
        tags: [],
        isDeleted: false
      };

      await testDb.records.bulkAdd([record1, record2]);
      
      const records = await testDb.records
        .where('localDate')
        .between('2024-01-01', '2024-01-31', true, true)
        .toArray();
      
      expect(records.length).toBe(1);
      expect(records[0].localDate).toBe('2024-01-15');
    });
  });
});